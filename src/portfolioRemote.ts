import { cleanWebpDerivative } from './webpDerivative'
import { emptyProject, type Catalogs, type MediaId, type Project, type RecordDemo } from './projectDemo'
import type { MediaFilter } from './mediaCatalog'
import type { MediaItem } from './projectMedia'
export type RemoteRecord=RecordDemo & {draftRevision:string;publishedRevision:string|null}
export type RemoteMedia=MediaItem & {general:boolean;projectIds:string[];linkedProjectIds:string[];referenced:boolean;state:'ready'|'deleting';display:string}
export type Page<T>={page:number;hasMore:boolean;items:T[]}
type ServerMedia=Omit<RemoteMedia,'src'|'local'> & {thumbnail:string;display:string}
type Summary={id:string;draftRevision:string;publishedRevision:string|null;editorial:RecordDemo['editorial'];title:string;featured:boolean;order:number;cover?:MediaId}
export type HistoryEntry={id:string;title:string;created_at:string}
const prefix='/api/admin'
export async function remoteRequest<T>(path:string,method='GET',body?:unknown):Promise<T>{
  const headers:Record<string,string>={}
  if(method!=='GET'){headers['X-FRACXA-Action']='1';if(!(body instanceof FormData))headers['Content-Type']='application/json'}
  const response=await fetch(path,{method,headers,credentials:'same-origin',cache:'no-store',body:body instanceof FormData?body:body===undefined?undefined:JSON.stringify(body)})
  if(response.redirected||!response.headers.get('content-type')?.includes('application/json'))throw new Error('No hay sesión válida o el servicio no responde. Abre de nuevo el panel e inicia sesión; no se guardó nada localmente.')
  const result=await response.json()
  if(!response.ok)throw new Error(result.error||'No se pudo completar la operación.')
  return result as T
}
export const errorMessage=(e:unknown)=>e instanceof Error?e.message:'No se pudo completar la operación.'
const row=(r:Omit<RemoteRecord,'history'>):RemoteRecord=>({...r,history:[]})
export async function listRemoteProjects():Promise<RemoteRecord[]>{
  const result:RemoteRecord[]=[]
  for(let page=1;page<=50;page++){
    const r=await remoteRequest<Page<Summary>>(prefix+'/projects?page='+page)
    result.push(...r.items.map(s=>row({...s,draft:{...emptyProject(),title:s.title,featured:s.featured,order:s.order,cover:s.cover||''},published:s.publishedRevision?emptyProject():null})))
    if(!r.hasMore)return result
  }
  throw new Error('El número de proyectos supera el límite del selector. Solicita una búsqueda paginada.')
}
export const loadRemoteProject=async(id:string)=>row(await remoteRequest<Omit<RemoteRecord,'history'>>(prefix+'/projects/'+encodeURIComponent(id)))
export const newRemoteProject=async()=>row(await remoteRequest<Omit<RemoteRecord,'history'>>(prefix+'/projects','POST',{}))
export const saveRemoteProject=async(r:RemoteRecord,project:Project)=>row(await remoteRequest<Omit<RemoteRecord,'history'>>(prefix+'/projects/'+r.id,'PUT',{expectedRevision:r.draftRevision,project}))
export const changeRemotePublication=async(r:RemoteRecord,action:'publish'|'withdraw'|'archive')=>row(await remoteRequest<Omit<RemoteRecord,'history'>>(prefix+'/projects/'+r.id+'/'+action,'POST',{expectedRevision:r.draftRevision,expectedPublishedRevision:r.publishedRevision}))
export const remoteCatalogs=()=>remoteRequest<Catalogs>(prefix+'/taxonomy')
export const addRemoteCatalog=(kind:keyof Catalogs,label:string)=>remoteRequest<Catalogs>(prefix+'/taxonomy','POST',{kind,label})
export const remoteHistory=(id:string,page=1)=>remoteRequest<Page<HistoryEntry>>(prefix+'/projects/'+id+'/history?page='+page)
export const restoreRemote=(id:string,version:string)=>remoteRequest<{project:Project}>(prefix+'/projects/'+id+'/history/'+version)
const asset=(x:ServerMedia):RemoteMedia=>({...x,src:x.thumbnail,local:true})
export async function listRemoteMedia(folder:MediaFilter,query:string,page:number):Promise<Page<RemoteMedia>>{
  const r=await remoteRequest<Page<ServerMedia>>(prefix+'/media?'+new URLSearchParams({folder:folder.startsWith('project:')?folder.slice(8):folder,search:query,page:String(page)}))
  return {...r,items:r.items.map(asset)}
}
export async function lookupRemoteMedia(ids:MediaId[]):Promise<RemoteMedia[]>{
  if(!ids.length)return []
  const result=await remoteRequest<{items:ServerMedia[]}>(prefix+'/media/lookup?'+new URLSearchParams({ids:[...new Set(ids)].join(',')}))
  return result.items.map(asset)
}
export const remoteUsage=()=>remoteRequest<{occupied:number;limit:number}>(prefix+'/media/usage')
export function destinationClass(folder:MediaFilter){return {general:folder==='general',projectIds:folder.startsWith('project:')?[folder.slice(8)]:[]}}
export async function classifyRemote(item:RemoteMedia,folder:MediaFilter,replace:boolean){
  const next=destinationClass(folder)
  return remoteRequest(prefix+'/media/'+item.id+'/classification','PUT',replace?next:{general:item.general||next.general,projectIds:[...new Set([...item.projectIds,...next.projectIds])]})
}
export const deleteRemote=(id:MediaId)=>remoteRequest(prefix+'/media/'+id,'DELETE',{confirm:true})
async function webp(bitmap:ImageBitmap,size:number,max:number):Promise<Blob>{
  const canvas=document.createElement('canvas')
  const ctx=canvas.getContext('2d')
  if(!ctx)throw new Error('No se pudo preparar la fotografía.')
  for(const ratio of [1,.8,.6,.4]){
    const scale=Math.min(1,size*ratio/Math.max(bitmap.width,bitmap.height))
    canvas.width=Math.max(1,Math.round(bitmap.width*scale));canvas.height=Math.max(1,Math.round(bitmap.height*scale))
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
    for(const quality of [.82,.65,.45,.28]){
      const blob=await new Promise<Blob|null>(resolve=>canvas.toBlob(resolve,'image/webp',quality))
      if(blob?.type==='image/webp'){
        const clean=new Blob([cleanWebpDerivative(new Uint8Array(await blob.arrayBuffer()))],{type:'image/webp'})
        if(clean.size<=max){const decoded=await createImageBitmap(clean);decoded.close();return clean}
      }
    }
  }
  throw new Error('El navegador no pudo generar una imagen WebP dentro del límite.')
}
export async function uploadRemote(file:File,folder:MediaFilter){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10000000||!file.size)throw new Error('Selecciona JPG, PNG o WebP de hasta 10 MB.')
  if(location.hostname==='admin.fracxa.com'){
    const form=new FormData();form.set('name',file.name.slice(0,180)||'Fotografía');form.set('classification',JSON.stringify(destinationClass(folder)));form.set('original',file)
    return remoteRequest<{id:MediaId;name:string}>(prefix+'/media','POST',form)
  }
  const bitmap=await createImageBitmap(file)
  try{
    if(bitmap.width*bitmap.height>40_000_000)throw new Error('La imagen supera el límite de dimensiones de ensayo.')
    const display=await webp(bitmap,1920,500000),thumb=await webp(bitmap,480,100000)
    const form=new FormData();form.set('name',file.name.slice(0,180)||'Fotografía de ensayo');form.set('classification',JSON.stringify(destinationClass(folder)));form.set('original',file);form.set('display',display,'display.webp');form.set('thumbnail',thumb,'thumbnail.webp')
    return remoteRequest<{id:MediaId;name:string}>(prefix+'/media','POST',form)
  }finally{bitmap.close()}
}
export type RemoteBootstrap={rows:RemoteRecord[];initial:RemoteRecord|null;catalogs:Catalogs;media:RemoteMedia[]}
export async function bootstrapRemote(resumeId:string|null):Promise<RemoteBootstrap>{
  const [rows,catalogs]=await Promise.all([listRemoteProjects(),remoteCatalogs()])
  const chosen=rows.find(x=>x.id===resumeId)||rows[0]
  const initial=chosen?await loadRemoteProject(chosen.id):null
  const media=initial?await lookupRemoteMedia(initial.draft.photos.map(x=>x.id)):[]
  return {rows:rows.map(x=>x.id===initial?.id?initial:x),initial,catalogs,media}
}
export const remoteProjectHref=(id:string,preview=false)=>'/?'+new URLSearchParams({vista:preview?'borrador':'publicado',proyecto:id})
