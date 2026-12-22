import test from 'node:test'
import assert from 'node:assert/strict'
import {DatabaseSync} from 'node:sqlite'
import {readFileSync} from 'node:fs'
import {handle} from '../src/worker.mjs'
import {authorized} from '../src/access.mjs'
import {validImage} from '../src/images.mjs'
const ADMIN='https://admin-preview.fracxa.com', PUB='https://api-preview.fracxa.com'
const key=await crypto.subtle.generateKey({name:'RSASSA-PKCS1-v1_5',modulusLength:2048,publicExponent:new Uint8Array([1,0,1]),hash:'SHA-256'},true,['sign','verify'])
const jwk={...await crypto.subtle.exportKey('jwk',key.publicKey),kid:'test',alg:'RS256'}
const keys=async()=>Response.json({keys:[jwk]})
const cfg={ENVIRONMENT:'preview',ACCESS_ISSUER:'https://unit-test.cloudflareaccess.com',ACCESS_AUD:'dummy-audience',ADMIN_EMAIL:'admin@example.test'}
const b64=v=>Buffer.from(v).toString('base64url')
async function jwt(overrides={},header={alg:'RS256',kid:'test'}){
  const token=b64(JSON.stringify(header))+'.'+b64(JSON.stringify({iss:cfg.ACCESS_ISSUER,aud:[cfg.ACCESS_AUD],email:cfg.ADMIN_EMAIL,exp:Math.floor(Date.now()/1000)+600,...overrides}))
  return token+'.'+b64(await crypto.subtle.sign('RSASSA-PKCS1-v1_5',key.privateKey,new TextEncoder().encode(token)))
}
const token=await jwt()
function dbFixture(){
  const sql=new DatabaseSync(':memory:');sql.exec('PRAGMA foreign_keys=ON')
  for(const p of ['0001_portfolio.sql','0002_media_guards.sql'])sql.exec(readFileSync(new URL('../migrations/'+p,import.meta.url),'utf8'))
  class Statement{
    constructor(query,args=[]){this.query=query;this.args=args}
    bind(...args){return new Statement(this.query,args)}
    async first(){return sql.prepare(this.query).get(...this.args)||null}
    async all(){return {results:sql.prepare(this.query).all(...this.args)}}
    async run(){return {meta:{changes:Number(sql.prepare(this.query).run(...this.args).changes)}}}
  }
  const db={prepare:q=>new Statement(q),async batch(stmts){sql.exec('BEGIN');try{const r=[];for(const s of stmts)r.push(await s.run());sql.exec('COMMIT');return r}catch(e){sql.exec('ROLLBACK');throw e}}}
  return {sql,db}
}
const webp=Buffer.from('UklGRjQAAABXRUJQVlA4ICgAAACQAQCdASoIAAgAAUAmJYgCdLoAA5gA/vcNb9qYJIyl/8b4gvakwAAA','base64')
function fixture(t,extra={}){
  const {sql,db}=dbFixture();t.after(()=>sql.close())
  const store=new Map();const bucket={
    async put(k,v){store.set(k,new Uint8Array(v))},
    async get(k){return store.has(k)?{body:store.get(k)}:null},
    async head(k){return store.has(k)?{size:store.get(k).length}:null},
    async delete(ks){for(const k of ks)store.delete(k)}
  }
  const env={...cfg,DB:db,MEDIA:bucket,...extra}
  async function req(path,{method='GET',body,host=ADMIN,auth=token,origin=ADMIN,action='1',headers={}}={}){
    const h=new Headers(headers)
    if(auth)h.set('Cf-Access-Jwt-Assertion',auth)
    if(origin)h.set('Origin',origin)
    if(action)h.set('X-FRACXA-Action',action)
    if(body!==undefined&&!(body instanceof FormData)){h.set('Content-Type','application/json');body=JSON.stringify(body)}
    return handle(new Request(host+path,{method,headers:h,body}),env,keys)
  }
  async function call(path,options={},status=200){const r=await req(path,options);const result=await r.json();assert.equal(r.status,status,JSON.stringify(result));return result}
  const post=(path,body,status=200)=>call(path,{method:'POST',body},status)
  const put=(path,body,status=200)=>call(path,{method:'PUT',body},status)
  function form(c={general:false,projectIds:[]},value=webp){
    const f=new FormData();f.set('name','Imagen sintética');f.set('classification',JSON.stringify(c))
    for(const v of ['original','display','thumbnail'])f.set(v,new Blob([value],{type:'image/webp'}),v+'.webp')
    return f
  }
  const create=()=>post('/api/admin/projects',{},201)
  const add=(c)=>post('/api/admin/media',form(c),201)
  const save=(p,project)=>put('/api/admin/projects/'+p.id,{expectedRevision:p.draftRevision,project})
  const state=(p)=>({expectedRevision:p.draftRevision,expectedPublishedRevision:p.publishedRevision})
  return {req,call,post,put,create,add,save,state,form,env,store,sql,bucket}
}
test('fail closed: alternative host, missing, expired, foreign claims, tampered signature and CSRF',async t=>{
  const f=fixture(t)
  assert.equal((await f.req('/api/admin/projects',{host:'https://other.workers.dev'})).status,404)
  assert.equal((await f.req('/api/admin/projects',{host:'https://www.fracxa.com'})).status,404)
  for(const auth of [null,await jwt({email:'other@example.test'}),await jwt({exp:0}),await jwt({aud:['wrong']}),await jwt({iss:'https://other.cloudflareaccess.com'}),await jwt({nbf:9999999999}),token.slice(0,-8)+'AAAAAAAA'])assert.equal((await f.req('/api/admin/projects',{auth})).status,403)
  assert.equal((await f.req('/api/admin/projects',{method:'POST',body:{},origin:'https://prueba.fracxa.com'})).status,403)
  assert.equal((await f.req('/api/admin/projects',{method:'POST',body:{},action:null})).status,403)
  assert.equal((await f.req('/api/admin/projects',{host:PUB})).status,404)
  assert.equal((await f.req('/api/public/projects',{host:PUB,method:'POST',body:{}})).status,405)
  const r=await f.req('/api/public/projects',{host:PUB,origin:'https://prueba.fracxa.com',auth:null})
  assert.equal(r.status,200);assert.equal(r.headers.get('Access-Control-Allow-Origin'),'https://prueba.fracxa.com')
  assert.equal(r.headers.get('Cache-Control'),'no-store')
})
test('projects, classification, protected original, publication checklist, snapshot and history',async t=>{
  const f=fixture(t), p=await f.create(), other=await f.create()
  assert.equal(p.editorial,'Borrador')
  const m=await f.add({general:true,projectIds:[p.id,other.id]})
  const hidden=await f.add({general:false,projectIds:[p.id]})
  const list=await f.call('/api/admin/media?folder='+p.id)
  assert.equal(list.items.length,2)
  assert.equal((await f.call('/api/admin/media?folder=general')).items.length,1)
  await f.put('/api/admin/media/'+hidden.id+'/classification',{general:false,projectIds:[]})
  assert.equal((await f.call('/api/admin/media?folder=unassigned')).items.length,1)
  assert.equal((await f.req('/api/public/media/'+m.id+'/display',{host:PUB})).status,404)
  await f.post('/api/admin/projects/'+p.id+'/publish',f.state(p),422)
  const draft={...p.draft,title:'Proyecto sintético',cover:m.id,photos:[{id:m.id,alt:'Imagen de prueba',caption:'',approved:true},{id:hidden.id,alt:'',caption:'Privada',approved:false}],stages:[{id:'s1',title:'Etapa',description:'',photo:hidden.id}],before:m.id,after:hidden.id,featured:true}
  const saved=await f.save(p,draft)
  await f.put('/api/admin/projects/'+p.id,{expectedRevision:p.draftRevision,project:draft},409)
  assert.equal((await f.call('/api/public/projects',{host:PUB})).items.length,0)
  const published=await f.post('/api/admin/projects/'+p.id+'/publish',f.state(saved))
  const pub=await f.call('/api/public/projects/'+p.id,{host:PUB})
  assert.equal(pub.project.title,draft.title);assert.deepEqual(pub.project.photos.map(x=>x.id),[m.id]);assert.equal(pub.project.after,'');assert.equal(pub.project.stages[0].photo,'')
  const pubMedia=await f.req('/api/public/media/'+m.id+'/display',{host:PUB})
  assert.equal(pubMedia.status,200);assert.deepEqual(Buffer.from(await pubMedia.arrayBuffer()),webp)
  assert.equal((await f.req('/api/public/media/'+m.id+'/original',{host:PUB})).status,404)
  assert.equal((await f.req('/api/public/media/'+hidden.id+'/thumbnail',{host:PUB})).status,404)
  const original=await f.req('/api/admin/media/'+m.id+'/original');assert.equal(original.status,200);assert.equal(original.headers.get('Content-Disposition'),'attachment')
  const newer=await f.save(published,{...draft,title:'Nuevo borrador'})
  assert.equal((await f.call('/api/public/projects/'+p.id,{host:PUB})).project.title,'Proyecto sintético')
  await f.post('/api/admin/projects/'+p.id+'/withdraw',f.state(published),409)
  const archivedFirst=await f.post('/api/admin/projects/'+p.id+'/archive',f.state(newer),409);assert.ok(archivedFirst.error)
  const withdrawn=await f.post('/api/admin/projects/'+p.id+'/withdraw',f.state(newer))
  assert.equal((await f.req('/api/public/projects/'+p.id,{host:PUB})).status,404)
  assert.equal((await f.req('/api/public/media/'+m.id+'/display',{host:PUB})).status,404)
  assert.equal((await f.call('/api/admin/projects/'+p.id+'/history')).items.length,3)
  await f.call('/api/admin/media/'+m.id,{method:'DELETE',body:{confirm:true}},409)
  const archived=await f.post('/api/admin/projects/'+p.id+'/archive',f.state(withdrawn));assert.equal(archived.editorial,'Archivado')
  assert.ok((await f.call('/api/admin/media')).items.every(x=>x.referenced))
})
test('unused media deletion, quota, structural validation, taxonomy',async t=>{
  const f=fixture(t,{MEDIA_LIMIT_BYTES:webp.length*3})
  await f.post('/api/admin/media',f.form(undefined,Buffer.from('not an image')),422)
  const m=await f.add()
  const usage=await f.call('/api/admin/media/usage');assert.equal(usage.occupied,webp.length*3)
  await f.post('/api/admin/media',f.form(),413)
  await f.call('/api/admin/media/'+m.id,{method:'DELETE',body:{confirm:false}},400)
  assert.equal(f.store.size,3)
  await f.call('/api/admin/media/'+m.id,{method:'DELETE',body:{confirm:true}})
  assert.equal(f.store.size,0);assert.equal((await f.call('/api/admin/media/usage')).occupied,0)
  await f.add()
  const taxonomy=await f.post('/api/admin/taxonomy',{kind:'service',label:'Impermeabilización'},201)
  assert.ok(taxonomy.service.includes('Impermeabilización'))
  const edited=await f.post('/api/admin/taxonomy',{kind:'service',label:'impermeabilización'},201)
  assert.equal(edited.service.filter(x=>x.toLowerCase()==='impermeabilización').length,1)
})
test('partial storage failure cleans or retains quota reservation, never serves pending data',async t=>{
  const f=fixture(t);const original=f.bucket.put
  f.bucket.put=async(k,v)=>{if(k.endsWith('/display'))throw Error('simulated');return original(k,v)}
  await f.post('/api/admin/media',f.form(),503);assert.equal(f.store.size,0);assert.equal((await f.call('/api/admin/media/usage')).occupied,0)
  f.bucket.delete=async()=>{throw Error('simulated cleanup error')}
  await f.post('/api/admin/media',f.form(),503)
  assert.equal((await f.call('/api/admin/media/usage')).occupied,webp.length*3)
  assert.equal((await f.call('/api/admin/media')).items.length,0)
  const asset=f.sql.prepare('SELECT id FROM media_assets').get()
  assert.equal((await f.req('/api/admin/media/'+asset.id+'/original')).status,404)
})
test('deletion lock refuses new references, partial deletion retry and WebP metadata rejection',async t=>{
  const f=fixture(t), p=await f.create(), m=await f.add()
  const remove=f.bucket.delete;f.bucket.delete=async()=>{throw Error('simulated')}
  await f.call('/api/admin/media/'+m.id,{method:'DELETE',body:{confirm:true}},503)
  assert.equal((await f.call('/api/admin/media')).items[0].state,'deleting')
  await f.put('/api/admin/projects/'+p.id,{expectedRevision:p.draftRevision,project:{...p.draft,photos:[{id:m.id,alt:'a',caption:'',approved:true}],cover:m.id}},409)
  assert.throws(()=>f.sql.prepare('INSERT INTO version_photos VALUES(?,?,?,?,?,?)').run(p.draftRevision,m.id,0,'a','',1),/media_not_ready/)
  f.bucket.delete=remove;await f.call('/api/admin/media/'+m.id,{method:'DELETE',body:{confirm:true}})
  assert.equal(f.store.size,0)
  const ext=Buffer.concat([webp,Buffer.from('EXIF'),Buffer.from([2,0,0,0,1,2])]);ext.writeUInt32LE(ext.length-8,4)
  assert.equal(validImage(ext,'image/webp','display'),false)
})
test('static assets and synthetic public-view API require Access on administrative host',async t=>{
  let served=0
  const f=fixture(t,{ASSETS:{async fetch(request){served++;return new Response(new URL(request.url).pathname,{headers:{'Content-Type':'text/html'}})}}})
  for(const path of ['/','/assets/portfolio.js','/api/public/projects']){
    assert.equal((await f.req(path,{auth:null})).status,403)
    assert.equal((await f.req(path,{host:'https://alternate.workers.dev'})).status,404)
  }
  assert.equal(served,0)
  const html=await f.req('/');assert.equal(html.status,200);assert.equal(await html.text(),'/portfolio/index.html')
  assert.match(html.headers.get('Content-Security-Policy'),/script-src 'self'/)
  assert.equal(await (await f.req('/assets/portfolio.js')).text(),'/assets/portfolio.js')
  assert.equal((await f.req('/portfolio/index.html')).status,404)
  assert.equal((await f.req('/',{host:PUB})).status,404)
  assert.deepEqual((await f.call('/api/public/projects')).items,[])
  assert.equal((await f.req('/api/public/projects',{method:'POST',body:{}})).status,405)
})
test('lookup for gallery and project folder includes active linked photographs but preserves manual classification',async t=>{
 const f=fixture(t),p=await f.create(),m=await f.add()
 assert.equal((await f.call('/api/admin/media?folder='+p.id)).items.length,0)
 const p2=await f.save(p,{...p.draft,photos:[{id:m.id,alt:'Foto de ensayo',caption:'',approved:true}],cover:m.id})
 const list=await f.call('/api/admin/media?folder='+p.id)
 assert.equal(list.items.length,1)
 assert.deepEqual(list.items[0].projectIds,[])
 assert.deepEqual(list.items[0].linkedProjectIds,[p.id])
 assert.equal((await f.call('/api/admin/media?folder=unassigned')).items.length,0)
 assert.equal((await f.call('/api/admin/media/lookup?ids='+m.id)).items[0].id,m.id)
 const p3=await f.save(p2,{...p2.draft,photos:[],cover:''})
 assert.equal(p3.draft.photos.length,0)
 assert.equal((await f.call('/api/admin/media?folder=unassigned')).items[0].referenced,true)
})

test('browser application cookie accepts only a signed valid token; header wins; diagnostics are categorical',async t=>{
  const f=fixture(t), path='/api/admin/projects'
  assert.equal((await f.req(path,{auth:null,headers:{Cookie:'theme=dark; CF_Authorization='+token}})).status,200)
  for(const value of [await jwt({email:'other@example.test'}),await jwt({aud:['other']}),await jwt({exp:0}),token.slice(0,-8)+'AAAAAAAA']){
    const r=await f.req(path,{auth:null,headers:{Cookie:'CF_Authorization='+value}})
    assert.equal(r.status,403)
    assert.match((await r.json()).error,/^Acceso no autorizado \(AUTH_[A-Z_]+\)$/)
  }
  assert.equal((await f.req(path,{auth:'invalid',headers:{Cookie:'CF_Authorization='+token}})).status,403)
  assert.equal((await f.req(path,{auth:null,headers:{Cookie:'CF_Authorization='+token+'; CF_Authorization='+token}})).status,403)
  const missing=await f.req(path,{auth:null})
  assert.equal((await missing.json()).error,'Acceso no autorizado (AUTH_MISSING)')
})

test('Access JWKS uses compatible manual redirect and fails closed on any redirect',async()=>{
  const env={...cfg,ACCESS_ISSUER:'https://redirect-test.cloudflareaccess.com'}
  const assertion=await jwt({iss:env.ACCESS_ISSUER})
  const request=new Request(ADMIN,{headers:{'Cf-Access-Jwt-Assertion':assertion}})
  let code
  const redirect=async(url,options)=>{
    assert.equal(url,env.ACCESS_ISSUER+'/cdn-cgi/access/certs')
    assert.equal(options.redirect,'manual')
    return new Response(null,{status:302,headers:{Location:'https://other.example.test/keys'}})
  }
  assert.equal(await authorized(request,env,redirect,undefined,c=>{code=c}),false)
  assert.equal(code,'AUTH_KEYS_HTTP')
  assert.equal(await authorized(request,env,async(url,opts)=>{assert.equal(opts.redirect,'manual');return Response.json({keys:[jwk]})}),true)
})


test('production: exact protected host, server-generated derivatives, no writes on decoder failure',async t=>{
  const host='https://admin.fracxa.com'
  let fail=false,calls=0
  const binding={
    async info(){return {width:8,height:8}},
    input(stream){return {transform(options){assert.equal(options.fit,'scale-down');return {async output(options){
      calls++;assert.equal(options.format,'image/webp');assert.deepEqual(Buffer.from(await new Response(stream).arrayBuffer()),webp)
      if(fail)throw Error('decoder rejected')
      return {response:()=>new Response(webp,{headers:{'content-type':'image/webp'}})}
    }}}}}
  }
  const f=fixture(t,{ENVIRONMENT:'production',IMAGES:binding})
  const options={host,origin:host}
  const api={host:'https://api.fracxa.com',origin:'https://www.fracxa.com',auth:null}
  const listing=await f.req('/api/public/projects',api)
  assert.equal(listing.status,200)
  assert.equal(listing.headers.get('access-control-allow-origin'),'https://www.fracxa.com')
  assert.equal((await f.req('/api/public/projects',{...api,origin:'https://prueba.fracxa.com'})).headers.get('access-control-allow-origin'),null)
  for(const path of ['/','/assets/portfolio.js','/api/admin/projects'])assert.equal((await f.req(path,api)).status,404)
  assert.equal((await f.req('/api/public/projects',{...api,method:'POST',body:{}})).status,405)
  for(const h of [ADMIN,PUB,'https://unexpected.workers.dev'])assert.equal((await f.req('/api/public/projects',{host:h})).status,404)
  assert.equal((await f.req('/api/admin/projects',{...options,auth:null})).status,403)
  assert.equal((await f.req('/api/admin/projects',{...options,method:'POST',body:{},origin:ADMIN})).status,403)
  const form=f.form();form.delete('display');form.delete('thumbnail')
  fail=true;await f.call('/api/admin/media',{...options,method:'POST',body:form},422)
  assert.equal(f.store.size,0);assert.equal((await f.call('/api/admin/media/usage',options)).occupied,0)
  fail=false;calls=0
  const accepted=f.form();accepted.set('display',new Blob(['untrusted'],{type:'image/webp'}),'display.webp')
  const m=await f.call('/api/admin/media',{...options,method:'POST',body:accepted},201)
  assert.equal(calls,2);assert.equal(f.store.size,3)
  assert.deepEqual(Buffer.from(f.store.get('portfolio/'+m.id+'/display')),webp)
  assert.equal((await f.req('/api/public/projects',{...options,auth:null})).status,403)
  assert.equal((await f.req('/api/public/media/'+m.id+'/original',api)).status,404)
  assert.equal((await f.req('/api/public/media/'+m.id+'/display',api)).status,404)
  delete f.env.IMAGES
  assert.equal((await f.req('/api/admin/projects',options)).status,503)
})
