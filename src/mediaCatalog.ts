import type { MediaId, Project, RecordDemo } from './projectDemo'

export type MediaClassification={projects:string[];general:boolean}
export type MediaCatalog=Record<string,MediaClassification>
export type MediaFilter='all'|'general'|'unassigned'|`project:${string}`
export type MediaResource={id:MediaId;name:string;local:boolean}
export const catalogKey='fracxa-preview-media-catalog-v1'
export const pageSize=8
export const projectFilter=(id:string):MediaFilter=>`project:${id}`
export function readMediaCatalog():MediaCatalog{
  try{
    const stored=JSON.parse(localStorage.getItem(catalogKey)||'{}')
    if(!stored||typeof stored!=='object'||Array.isArray(stored))return {}
    return Object.fromEntries(Object.entries(stored).filter(([,v])=>v&&typeof v==='object'&&Array.isArray((v as MediaClassification).projects)&&typeof (v as MediaClassification).general==='boolean').map(([id,v])=>[id,{projects:[...new Set((v as MediaClassification).projects.filter(x=>typeof x==='string'))],general:(v as MediaClassification).general}]))
  }catch{return {}}
}
export function writeMediaCatalog(catalog:MediaCatalog):boolean{
  try{localStorage.setItem(catalogKey,JSON.stringify(catalog));return true}catch{return false}
}
export function projectUsesMedia(p:Project,id:MediaId):boolean{
  return p.photos.some(x=>x.id===id)||p.cover===id||p.before===id||p.after===id||p.stages.some(x=>x.photo===id)
}
export function referencesToMedia(rows:RecordDemo[],id:MediaId){
  return rows.flatMap(r=>{
    const draft=projectUsesMedia(r.draft,id)
    const published=!!r.published&&projectUsesMedia(r.published,id)
    const history=r.history.some(p=>projectUsesMedia(p,id))
    return draft||published||history?[{id:r.id,title:r.draft.title||'Proyecto sin nombre',draft,published,history}]:[]
  })
}
export function mediaClassification(item:MediaResource,catalog:MediaCatalog,rows:RecordDemo[]):MediaClassification{
  const stored=catalog[item.id]||{projects:[],general:!item.local}
  const current=referencesToMedia(rows,item.id).filter(r=>r.draft||r.published).map(r=>r.id)
  const known=new Set(rows.map(r=>r.id))
  return {projects:[...new Set([...stored.projects.filter(id=>known.has(id)),...current])],general:stored.general}
}
export function classifyMedia(catalog:MediaCatalog,items:MediaResource[],destination:MediaFilter,replace:boolean):MediaCatalog{
  if(destination==='all')return catalog
  const next={...catalog}
  for(const item of items){
    const previous=catalog[item.id]||{projects:[],general:!item.local}
    const base=replace||destination==='unassigned'?{projects:[],general:false}:previous
    next[item.id]={projects:destination.startsWith('project:')?[...new Set([...base.projects,destination.slice(8)])]:base.projects,general:destination==='general'||base.general}
  }
  return next
}
export function filterMedia<T extends MediaResource>(items:T[],catalog:MediaCatalog,rows:RecordDemo[],filter:MediaFilter,query:string):T[]{
  const normalized=query.trim().toLocaleLowerCase('es')
  return items.filter(item=>{
    const c=mediaClassification(item,catalog,rows)
    const matches=filter==='all'||(filter==='general'&&c.general)||(filter==='unassigned'&&!c.general&&!c.projects.length)||(filter.startsWith('project:')&&c.projects.includes(filter.slice(8)))
    return matches&&item.name.toLocaleLowerCase('es').includes(normalized)
  })
}
export function mediaPage<T>(items:T[],page:number){
  const pages=Math.max(1,Math.ceil(items.length/pageSize))
  const index=Math.max(0,Math.min(page,pages-1))
  return {items:items.slice(index*pageSize,(index+1)*pageSize),index,pages,total:items.length}
}
// Classification alone is not use. Every saved snapshot, including history, is protected.
export function mediaDeletionPlan<T extends MediaResource>(items:T[],rows:RecordDemo[],ids:MediaId[]){
  const selected=new Set(ids)
  const candidates=items.filter(item=>selected.has(item.id))
  return {removable:candidates.filter(item=>item.local&&!referencesToMedia(rows,item.id).length),protected:candidates.filter(item=>!item.local||referencesToMedia(rows,item.id).length)}
}

export function deleteMediaRecords<T extends MediaResource>(items:T[],rows:RecordDemo[]|null,ids:MediaId[],save:(remaining:T[])=>boolean):{removed:MediaId[];blocked:number;error?:string}{
  if(!rows)return {removed:[],blocked:ids.length,error:'No se pudo verificar el uso de las imágenes. No se eliminó nada.'}
  const plan=mediaDeletionPlan(items,rows,ids)
  const removed=plan.removable.map(i=>i.id)
  if(!removed.length)return {removed:[],blocked:plan.protected.length}
  try{
    if(save(items.filter(i=>i.local&&!removed.includes(i.id))))return {removed,blocked:plan.protected.length}
  }catch{/* fail closed */}
  return {removed:[],blocked:plan.protected.length,error:'No se pudo eliminar la selección del almacenamiento local.'}
}
