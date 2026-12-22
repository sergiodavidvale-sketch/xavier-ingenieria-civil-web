import {authorized} from './access.mjs'
import {ApiError,reject,readJSON} from './validation.mjs'
import {listProjects,detail,createProject,saveDraft,history,historicVersion,transition,taxonomy} from './projects.mjs'
import {listMedia,lookupMedia,upload,usage,classify,removeMedia,serveMedia} from './media.mjs'

const hosts={preview:{admin:'admin-preview.fracxa.com',public:'api-preview.fracxa.com',frontend:'https://prueba.fracxa.com'},production:{admin:'admin.fracxa.com',public:'api.fracxa.com',frontend:'https://www.fracxa.com'}}
const json=(value,status=200)=>Response.json(value,{status})
const securityHeaders=(response,publicOnly,request,asset=false,frontend)=>{
  const headers=new Headers(response.headers)
  headers.set('Cache-Control','no-store')
  headers.set('X-Robots-Tag','noindex, nofollow')
  headers.set('X-Content-Type-Options','nosniff')
  headers.set('Content-Security-Policy',asset?"default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'":"default-src 'none'; frame-ancestors 'none'; sandbox")
  headers.set('Referrer-Policy','no-referrer')
  if(publicOnly)headers.set('Vary','Origin')
  if(publicOnly&&request.headers.get('Origin')===frontend){
    headers.set('Access-Control-Allow-Origin',frontend)
  }
  return new Response(request.method==='HEAD'?null:response.body,{status:response.status,headers})
}
async function publicRoute(env,url,method,parts){
  if(!['GET','HEAD'].includes(method))reject(405,'Método no permitido')
  if(parts[0]==='projects'&&parts.length===1)return json(await listProjects(env.DB,url,true))
  if(parts[0]==='projects'&&parts.length===2)return json(await detail(env.DB,parts[1],true))
  if(parts[0]==='media'&&parts.length===3)return serveMedia(env,parts[1],parts[2],true)
  reject(404,'Recurso no encontrado')
}
async function adminRoute(env,request,url,parts){
  const method=request.method,read=method==='GET'||method==='HEAD'
  if(parts[0]==='projects'){
    if(parts.length===1){
      if(read)return json(await listProjects(env.DB,url,false))
      if(method==='POST')return json(await createProject(env.DB,await readJSON(request)),201)
    }
    if(parts.length===2){
      if(read)return json(await detail(env.DB,parts[1],false))
      if(method==='PUT')return json(await saveDraft(env.DB,parts[1],await readJSON(request)))
    }
    if(parts[2]==='history'&&parts.length===3&&read)return json(await history(env.DB,parts[1],url))
    if(parts[2]==='history'&&parts.length===4&&read)return json(await historicVersion(env.DB,parts[1],parts[3]))
    if(parts.length===3&&method==='POST'&&['publish','withdraw','archive'].includes(parts[2]))return json(await transition(env.DB,parts[1],parts[2],await readJSON(request)))
  }
  if(parts[0]==='taxonomy'&&parts.length===1){
    if(read)return json(await taxonomy(env.DB))
    if(method==='POST')return json(await taxonomy(env.DB,await readJSON(request)),201)
  }
  if(parts[0]==='media'){
    if(parts.length===1){
      if(read)return json(await listMedia(env.DB,url))
      if(method==='POST')return json(await upload(env,request),201)
    }
    if(parts.length===2&&parts[1]==='lookup'&&read)return json(await lookupMedia(env.DB,url))
    if(parts.length===2&&parts[1]==='usage'&&read)return json(await usage(env))
    if(parts.length===2&&method==='DELETE')return json(await removeMedia(env,parts[1],await readJSON(request)))
    if(parts.length===3&&parts[2]==='classification'&&method==='PUT')return json(await classify(env,parts[1],await readJSON(request)))
    if(parts.length===3&&read)return serveMedia(env,parts[1],parts[2],false)
  }
  reject(404,'Recurso no encontrado')
}
export async function handle(request,env,fetchKeys=fetch){
  const url=new URL(request.url)
  const configuration=env.ENVIRONMENT==='preview'?hosts.preview:env.ENVIRONMENT==='production'?hosts.production:null
  const publicOnly=configuration?.public===url.hostname
  let response,asset=false
  try{
    // Only the exact public API host bypasses Access; all other hosts fail closed.
    if(!configuration||url.protocol!=='https:'||url.port||(!publicOnly&&url.hostname!==configuration.admin))reject(404,'Recurso no encontrado')
    if(!env.DB||!env.MEDIA||(env.ENVIRONMENT==='production'&&!env.IMAGES))reject(503,'Servicio no configurado')
    if(publicOnly){
      if(!url.pathname.startsWith('/api/public/'))reject(404,'Recurso no encontrado')
      response=await publicRoute(env,url,request.method,url.pathname.slice(12).split('/'))
    }else{
      let authCode='AUTH_DENIED'
      if(!await authorized(request,env,fetchKeys,undefined,code=>{authCode=code}))reject(403,'Acceso no autorizado ('+authCode+')')
      if(!['GET','HEAD'].includes(request.method)){
        if(request.headers.get('Origin')!=='https://'+configuration.admin||request.headers.get('X-FRACXA-Action')!=='1')reject(403,'Origen no autorizado')
      }
      if(url.pathname.startsWith('/api/admin/'))response=await adminRoute(env,request,url,url.pathname.slice(11).split('/'))
      else if(url.pathname.startsWith('/api/public/'))response=await publicRoute(env,url,request.method,url.pathname.slice(12).split('/'))
      else if(['GET','HEAD'].includes(request.method)&&env.ASSETS&&(url.pathname==='/'||/^\/assets\/[A-Za-z0-9_.-]+$/.test(url.pathname))){
        asset=true
        const path=url.pathname==='/'?'/portfolio/index.html':url.pathname
        response=await env.ASSETS.fetch(new Request(new URL(path,url.origin),{method:request.method}))
      }else reject(404,'Recurso no encontrado')
    }
  }catch(e){
    response=json({error:e instanceof ApiError?e.message:'Servicio no disponible. Intenta nuevamente.'},e instanceof ApiError?e.status:503)
  }
  return securityHeaders(response,publicOnly,request,asset,configuration?.frontend)
}
export default {fetch(request,env){return handle(request,env)}}
