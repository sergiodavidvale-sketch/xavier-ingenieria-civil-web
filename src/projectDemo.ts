export const mediaIds = ['nave','supervision','ejecucion','plano','modelo','planeacion','topografia','calle'] as const
export type BuiltinMediaId = typeof mediaIds[number]
export type MediaId = BuiltinMediaId | `local-${string}` | `${string}-${string}-${string}-${string}-${string}`
export type Editorial = 'Borrador' | 'En revisión' | 'Publicado' | 'Archivado'
export type Construction = '' | 'En ejecución' | 'Finalizado' | 'En pausa'
export type Photo = { id: MediaId; alt: string; caption: string; approved: boolean }
export type Stage = { id: string; title: string; description: string; photo: MediaId | '' }
export type Project = { title: string; category: string; service: string; construction: Construction; year: string; summary: string; story: string; scope: string; cover: MediaId | ''; photos: Photo[]; stages: Stage[]; before: MediaId | ''; after: MediaId | ''; featured: boolean; order: number }
export type RecordDemo = { id: string; editorial: Editorial; draft: Project; published: Project | null; history: Project[] }
export const emptyProject = (): Project => ({title:'',category:'',service:'',construction:'',year:'',summary:'',story:'',scope:'',cover:'',photos:[],stages:[],before:'',after:'',featured:false,order:10})
export const photo = (id: MediaId): Photo => ({id,alt:'Imagen conceptual de ensayo',caption:'',approved:true})
export type Catalogs = {category:string[];service:string[]}
export const catalogStorageKey='fracxa-preview-taxonomy-v1'
export const defaultCatalogs:Catalogs={category:['Industrial','Residencial','Comercial','Infraestructura'],service:['Proyectos','Supervisión','Construcción','Remodelación']}
export const catalogKey=(value:string)=>value.trim().toLocaleLowerCase('es')
export function mergeCatalogOptions(...groups:string[][]):string[]{
  const options=new Map<string,string>()
  for(const value of groups.flat()){const name=value.trim();if(name&&!options.has(catalogKey(name)))options.set(catalogKey(name),name)}
  return [...options.values()]
}
export function readCatalogs():Catalogs{
  try{
    const raw=JSON.parse(localStorage.getItem(catalogStorageKey)||'{}')
    const values=(key:keyof Catalogs):string[]=>Array.isArray(raw[key])?raw[key].filter((v:unknown)=>typeof v==='string'):[]
    return {category:mergeCatalogOptions(defaultCatalogs.category,values('category')),service:mergeCatalogOptions(defaultCatalogs.service,values('service'))}
  }catch{return structuredClone(defaultCatalogs)}
}
export function writeCatalogs(c:Catalogs):boolean{
  try{localStorage.setItem(catalogStorageKey,JSON.stringify(c));return true}catch{return false}
}
export function attachPhotos(project:Project,items:Photo[]):Project{
  const photos=[...project.photos]
  for(const item of items)if(!photos.some(p=>p.id===item.id))photos.push(item)
  return {...project,photos,cover:project.cover||photos.find(p=>p.approved)?.id||''}
}
const seed = (id:string,title:string,cover:MediaId,order:number): RecordDemo => {
  const draft = {...emptyProject(),title,cover,photos:[photo(cover)],featured:true,order}
  return {id,editorial:'Publicado',draft,published:structuredClone(draft),history:[]}
}
export const initialProjects = [
  (()=>{
    const r=seed('nave-industrial-01','Nave industrial','nave',1)
    // Samples demonstrate only interface behavior; no claimed construction chronology.
    const draft:Project={...r.draft,photos:[photo('nave'),photo('plano'),photo('modelo')],stages:[{id:'example-1',title:'Ejemplo de etapa visual',description:'Recurso conceptual para demostrar cómo se presenta una etapa; no corresponde a una fase real de la obra.',photo:'plano'}],before:'plano',after:'modelo'}
    return {...r,draft,published:structuredClone(draft)}
  })(),
  seed('remodelacion-01','Remodelación','supervision',2),
  seed('reconstruccion-remodelacion-01','Reconstrucción y remodelación','ejecucion',3),
]
export const storageKey = 'fracxa-preview-projects-v1'
export function readProjects():RecordDemo[] {
  try {
    const raw=localStorage.getItem(storageKey)
    if(raw){const rows:unknown=JSON.parse(raw);if(Array.isArray(rows)&&rows.every(r=>r&&typeof r.id==='string'&&r.draft&&Array.isArray(r.history)))return (rows as RecordDemo[]).map(r=>r.editorial==='En revisión'?{...r,editorial:'Borrador'}:r)}
  } catch { /* storage unavailable; seed is safe */ }
  return structuredClone(initialProjects)
}
// Deletion must fail closed if the saved project store cannot be read safely.
export function readProjectsForDeletion():RecordDemo[]|null{
  try{
    const raw=localStorage.getItem(storageKey)
    if(raw===null)return structuredClone(initialProjects)
    const rows=JSON.parse(raw)
    const valid=(p:unknown):p is Project=>!!p&&typeof p==='object'&&Array.isArray((p as Project).photos)&&Array.isArray((p as Project).stages)&&(p as Project).photos.every(x=>x&&typeof x.id==='string')&&(p as Project).stages.every(x=>x&&typeof x.photo==='string')
    if(!Array.isArray(rows)||!rows.every(r=>r&&typeof r.id==='string'&&valid(r.draft)&&(r.published===null||valid(r.published))&&Array.isArray(r.history)&&r.history.every(valid)))return null
    return rows
  }catch{return null}
}
export function writeProjects(rows:RecordDemo[]):boolean {
  try {localStorage.setItem(storageKey,JSON.stringify(rows));return true} catch {return false}
}
export function createProject(id:string):RecordDemo {
  return {id,editorial:'Borrador',draft:emptyProject(),published:null,history:[]}
}
export function publicProjects(rows:RecordDemo[]) {
  return rows.flatMap(r=>r.published?[{id:r.id,project:r.published}]:[]).sort((a,b)=>a.project.order-b.project.order||a.id.localeCompare(b.id))
}
export function featuredProjects(rows:RecordDemo[]) {
  return publicProjects(rows).filter(r=>r.project.featured).slice(0,3)
}
export function saveProject(row:RecordDemo,draft:Project):RecordDemo {
  return {...row,editorial:'Borrador',draft:structuredClone(draft)}
}
export function publicationChecklist(p:Project, available:(id:MediaId)=>boolean=()=>true) {
  return [
    {id:'title',label:'Nombre público del proyecto',ok:Boolean(p.title.trim())},
    {id:'cover',label:'Portada seleccionada y autorizada',ok:Boolean(p.cover&&p.photos.some(x=>x.id===p.cover&&x.approved)&&available(p.cover))},
    {id:'alt',label:'Texto alternativo de las imágenes autorizadas',ok:p.photos.filter(x=>x.approved).every(x=>x.alt.trim()&&available(x.id))},
    {id:'year',label:'Año válido si se proporciona (1900–2100)',ok:!p.year||(/^\d{4}$/.test(p.year)&&Number(p.year)>=1900&&Number(p.year)<=2100)},
  ]
}
export function canPublish(p:Project,available:(id:MediaId)=>boolean=()=>true) {
  return publicationChecklist(p,available).every(c=>c.ok)
}
export function approvedContent(p:Project):Project {
  const photos=p.photos.filter(x=>x.approved)
  const allowed=(id:MediaId|'')=>photos.some(x=>x.id===id)
  return {...structuredClone(p),photos,cover:allowed(p.cover)?p.cover:'',before:allowed(p.before)?p.before:'',after:allowed(p.after)?p.after:'',stages:p.stages.filter(s=>s.title.trim()).map(s=>({...s,photo:allowed(s.photo)?s.photo:''}))}
}
export function publishProject(row:RecordDemo):RecordDemo {
  if(!canPublish(row.draft))return row
  return {...row,editorial:'Publicado',published:approvedContent(row.draft),history:row.published?[structuredClone(row.published),...row.history].slice(0,5):row.history}
}
export function retireProject(row:RecordDemo,archive=false):RecordDemo {
  return {...row,editorial:archive?'Archivado':'Borrador',published:null,history:row.published?[structuredClone(row.published),...row.history].slice(0,5):row.history}
}
export const projectHref=(id:string,preview=false)=>'/proyectos/?'+new URLSearchParams({proyecto:id,...(preview?{vista:'borrador'}:{})}).toString()


