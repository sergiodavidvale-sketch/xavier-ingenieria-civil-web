export class ApiError extends Error {
  constructor(status, message){super(message);this.status=status}
}
export function reject(status,message){throw new ApiError(status,message)}
export const idValid=v=>typeof v==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(v)
export const id=()=>crypto.randomUUID()
export function string(value,max,field){
  if(typeof value!=='string'||value.length>max||/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/.test(value))reject(400,'Campo inválido: '+field)
  return value.trim()
}
const boolean=(v,field)=>{if(typeof v!=='boolean')reject(400,'Campo inválido: '+field);return v}
export function object(value) {if(!value||typeof value!=='object'||Array.isArray(value))reject(400,'Objeto inválido');return value}
export function ref(v,optional=false){if(optional&&v==='')return '';if(!idValid(v))reject(400,'Identificador inválido');return v}
export function project(input){
  const p=object(input)
  const out={}
  for(const [field,max] of Object.entries({title:160,category:80,service:80,construction:40,year:4,summary:1000,story:12000,scope:6000}))out[field]=string(p[field],max,field)
  if(!['','En ejecución','Finalizado','En pausa'].includes(out.construction))reject(400,'Estado de obra inválido')
  if(out.year&&!/^(19\d\d|20\d\d|2100)$/.test(out.year))reject(400,'Año inválido')
  out.featured=boolean(p.featured,'featured')
  if(!Number.isInteger(p.order)||p.order<1||p.order>100000)reject(400,'Orden inválido')
  out.order=p.order
  if(!Array.isArray(p.photos)||p.photos.length>40||!Array.isArray(p.stages)||p.stages.length>20)reject(400,'Demasiadas fotografías o etapas')
  out.photos=p.photos.map(x=>{object(x);return {id:ref(x.id),alt:string(x.alt,240,'alt'),caption:string(x.caption,600,'caption'),approved:boolean(x.approved,'approved')}})
  const photos=new Set(out.photos.map(x=>x.id))
  if(photos.size!==out.photos.length)reject(400,'Fotografías duplicadas')
  for(const field of ['cover','before','after']){out[field]=ref(p[field],true);if(out[field]&&!photos.has(out[field]))reject(400,'Selecciona una fotografía de la ficha')}
  out.stages=p.stages.map(x=>{object(x);const stage={id:string(x.id,80,'stage.id'),title:string(x.title,160,'stage.title'),description:string(x.description,2000,'stage.description'),photo:ref(x.photo,true)};if(!stage.id||stage.photo&&!photos.has(stage.photo))reject(400,'Etapa inválida');return stage})
  if(new Set(out.stages.map(x=>x.id)).size!==out.stages.length)reject(400,'Etapas duplicadas')
  return out
}
export function publishable(p) {
  return !!(p.title&&p.cover&&p.photos.some(x=>x.id===p.cover&&x.approved)&&p.photos.filter(x=>x.approved).every(x=>x.alt))
}
export const empty=()=>({title:'',category:'',service:'',construction:'',year:'',summary:'',story:'',scope:'',cover:'',photos:[],stages:[],before:'',after:'',featured:false,order:10})
export function classifications(p){
  object(p)
  if(!Array.isArray(p.projectIds)||p.projectIds.length>20)reject(400,'Clasificaciones inválidas')
  const projectIds=p.projectIds.map(x=>ref(x))
  if(new Set(projectIds).size!==projectIds.length)reject(400,'Clasificaciones duplicadas')
  return {general:boolean(p.general,'general'),projectIds}
}
export async function bounded(request,max) {
  const header=request.headers.get('content-length')
  if(header&&(!/^\d+$/.test(header)||Number(header)>max))reject(413,'Solicitud demasiado grande')
  if(!request.body)reject(400,'Solicitud vacía')
  const reader=request.body.getReader();let bytes=0;const chunks=[]
  try{while(true){const {done,value}=await reader.read();if(done)break;bytes+=value.byteLength;if(bytes>max){await reader.cancel();reject(413,'Solicitud demasiado grande')}chunks.push(value)}}finally{reader.releaseLock()}
  const buf=new Uint8Array(bytes);let offset=0;for(const chunk of chunks){buf.set(chunk,offset);offset+=chunk.length}
  return buf
}
export async function readJSON(request){
  if(!request.headers.get('content-type')?.startsWith('application/json'))reject(415,'Se requiere JSON')
  const bytes=await bounded(request,100000)
  try{return object(JSON.parse(new TextDecoder().decode(bytes)))}catch{reject(400,'JSON inválido')}
}
