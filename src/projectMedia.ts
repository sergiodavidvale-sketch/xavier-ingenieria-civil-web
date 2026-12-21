import nave from './assets/fracxa/nave.webp'
import supervision from './assets/fracxa/supervision.webp'
import ejecucion from './assets/fracxa/ejecucion.webp'
import plano from './assets/fracxa/plano.webp'
import modelo from './assets/fracxa/modelo.webp'
import planeacion from './assets/fracxa/planeacion.webp'
import topografia from './assets/fracxa/topografia.webp'
import calle from './assets/fracxa/calle.webp'
import type { BuiltinMediaId, MediaId } from './projectDemo'

export type MediaItem = {id:MediaId;src:string;name:string;local:boolean}
const base:Record<BuiltinMediaId,string> = {nave,supervision,ejecucion,plano,modelo,planeacion,topografia,calle}
const titles:Record<BuiltinMediaId,string> = {nave:'Nave',supervision:'Supervisión',ejecucion:'Ejecución',plano:'Plano',modelo:'Modelo',planeacion:'Planeación',topografia:'Topografía',calle:'Calle'}
const libraryKey='fracxa-preview-media-v1'
export const mediaLimit=10
const dataLimit=250000
export function readMedia():Record<string,MediaItem>{
  const items:Record<string,MediaItem>={}
  for(const id of Object.keys(base) as BuiltinMediaId[])items[id]={id,src:base[id],name:titles[id]+' · conceptual',local:false}
  try{
    const stored:unknown=JSON.parse(localStorage.getItem(libraryKey)||'[]')
    if(Array.isArray(stored))for(const item of stored.slice(0,mediaLimit)){
      if(item&&typeof item.id==='string'&&/^local-[\w-]+$/.test(item.id)&&typeof item.src==='string'&&item.src.length<=dataLimit&&/^data:image\/(webp|jpeg);base64,[A-Za-z0-9+/=]+$/.test(item.src)&&typeof item.name==='string')items[item.id]={id:item.id,src:item.src,name:item.name,local:true}
    }
  }catch{/* browser storage may be unavailable */}
  return items
}

// Local-only demo: never sends the file or original metadata to a server.
async function optimize(file:File):Promise<string>{
  if(!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>10*1024*1024)throw new Error('Selecciona JPG, PNG o WebP de hasta 10 MB.')
  const bitmap=await createImageBitmap(file)
  try{
    if(bitmap.width*bitmap.height>50_000_000)throw new Error('La imagen supera el límite de dimensiones de esta demo.')
    const canvas=document.createElement('canvas')
    const scale=Math.min(1,1100/Math.max(bitmap.width,bitmap.height))
    canvas.width=Math.max(1,Math.round(bitmap.width*scale))
    canvas.height=Math.max(1,Math.round(bitmap.height*scale))
    const ctx=canvas.getContext('2d')
    if(!ctx)throw new Error('No se pudo preparar la imagen.')
    ctx.drawImage(bitmap,0,0,canvas.width,canvas.height)
    for(const quality of [.8,.65,.5,.35]){
      let result=canvas.toDataURL('image/webp',quality)
      if(!result.startsWith('data:image/webp;'))result=canvas.toDataURL('image/jpeg',quality)
      if(result.length<=dataLimit)return result
    }
    throw new Error('La versión optimizada sigue siendo demasiado grande para la demo.')
  }finally{bitmap.close()}
}

export async function uploadLocalImages(files:File[]):Promise<{added:MediaItem[];errors:string[]}>{
  const current=Object.values(readMedia()).filter(i=>i.local)
  const added:MediaItem[]=[]
  const errors:string[]=[]
  for(const file of files){
    if(current.length+added.length>=mediaLimit){errors.push('Límite de 10 imágenes locales de prueba alcanzado.');break}
    try{
      const src=await optimize(file)
      if([...current,...added].some(i=>i.src===src)){errors.push('Una imagen ya existe en la biblioteca.');continue}
      const id=`local-${crypto.randomUUID()}` as const
      const item:MediaItem={id,src,name:'Imagen local '+String(current.length+added.length+1).padStart(2,'0'),local:true}
      localStorage.setItem(libraryKey,JSON.stringify([...current,...added,item]))
      added.push(item)
    }catch(e){errors.push(e instanceof Error?e.message:'No se pudo cargar la imagen local.')}
  }
  return {added,errors}
}
