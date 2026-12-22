import { useEffect, useRef, useState } from 'react'
import './portfolio.css'

type MediaId = string
type MediaItem = {src:string;name:string}
type Summary = {title:string;category:string;service:string;construction:string;year:string;summary:string;featured:boolean;order:number;cover:string|null}
type Project = Summary & {story:string;scope:string;photos:{id:string;alt:string;caption:string;approved:boolean}[];stages:{id:string;title:string;description:string;photo:string}[];before:string;after:string}
type Entry = {id:string;project:Summary}
type Page = {items:Entry[];hasMore:boolean;page:number}
type Fallback = {number:string;category:string;title:string;scope:string;variant:string;photo:string}
const api='/api/public/'
const mediaUrl=(id:string)=>api+'media/'+encodeURIComponent(id)+'/display'
const detailHref=(id:string,page=1)=>'/?proyecto='+encodeURIComponent(id)+(page>1?'&pagina='+page:'')+'#proyectos'
const catalogHref=(page=1)=>'/?portafolio=1&pagina='+page+'#proyectos'
const uuid=/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i
async function load<T>(path:string,signal:AbortSignal):Promise<T|null>{
  const r=await fetch(api+path,{credentials:'omit',cache:'no-store',signal})
  if(r.status===404)return null
  if(!r.ok)throw new Error('Servicio no disponible')
  return await r.json() as T
}
function Gallery({project,providedMedia}:{project:Project;providedMedia:Record<string,MediaItem>}) {
  const media=providedMedia
  const [index,setIndex]=useState(0)
  const dialog=useRef<HTMLDialogElement>(null)
  const touch=useRef<number|null>(null)
  const photos=project.photos.filter(p=>Boolean(media[p.id]))
  const active=photos[index]
  function go(delta:number){setIndex(i=>(i+delta+photos.length)%photos.length)}
  if(!photos.length)return null
  return <section className="portfolio-section"><h2>Galería fotográfica</h2><p className="portfolio-muted">{location.hostname==='admin.fracxa.com'?'Fotografías autorizadas para esta ficha.':'Recursos de ensayo (conceptuales o cargados localmente); no acreditan la ejecución real de la obra.'}</p>
    <div className="portfolio-gallery">{photos.map((p,i)=><button key={p.id} type="button" onClick={()=>{setIndex(i);dialog.current?.showModal()}} aria-label={'Ampliar '+(p.alt||media[p.id].name)}><img src={media[p.id].src} alt={p.alt} loading="lazy"/><span>{p.caption||'Ampliar imagen'}</span></button>)}</div>
    <dialog ref={dialog} className="portfolio-lightbox" aria-label="Galería ampliada" onKeyDown={e=>{if(e.key==='ArrowLeft')go(-1);if(e.key==='ArrowRight')go(1)}} onTouchStart={e=>{touch.current=e.touches[0].clientX}} onTouchEnd={e=>{const x=touch.current;if(x!==null&&Math.abs(e.changedTouches[0].clientX-x)>45)go(e.changedTouches[0].clientX<x?1:-1);touch.current=null}}>
      {active&&<><button className="portfolio-close" type="button" onClick={()=>dialog.current?.close()} aria-label="Cerrar galería">×</button><img src={media[active.id].src} alt={active.alt}/><div className="portfolio-lightbox-controls"><button type="button" disabled={photos.length<2} onClick={()=>go(-1)} aria-label="Imagen anterior">←</button><p aria-live="polite">{index+1} / {photos.length} · {active.caption||active.alt}</p><button type="button" disabled={photos.length<2} onClick={()=>go(1)} aria-label="Imagen siguiente">→</button></div></>}
    </dialog>
  </section>
}
function Comparison({before,after,providedMedia}:{before:MediaId;after:MediaId;providedMedia:Record<string,MediaItem>}) {
  const media=providedMedia
  const [position,setPosition]=useState(50)
  return <section className="portfolio-section"><h2>Comparador visual</h2><div className="portfolio-compare"><img src={media[after].src} alt="Imagen posterior"/><img src={media[before].src} alt="Imagen anterior" style={{clipPath:'inset(0 '+(100-position)+'% 0 0)'}}/><span style={{left:position+'%'}} className="portfolio-compare-line"/></div><label className="portfolio-range">Antes <input type="range" min="0" max="100" value={position} aria-label="Deslizar comparador" onChange={e=>setPosition(Number(e.target.value))}/> Después</label></section>
}

function Detail({project:p,page}:{project:Project;page:number}){
  const media:Record<string,MediaItem>={}
  for(const photo of p.photos)if(photo.approved)media[photo.id]={src:mediaUrl(photo.id),name:photo.alt}
  const cover=p.cover&&media[p.cover]
  const coverPhoto=p.photos.find(x=>x.id===p.cover)
  return <div className="portfolio-detail"><a className="portfolio-back" href={catalogHref(page)}>← Volver a proyectos</a>
    <header className="portfolio-detail-heading"><h2>{p.title}</h2></header>
    <div className="portfolio-detail-hero"><div className="portfolio-detail-copy"><p className="portfolio-meta">{[p.category,p.service,p.construction,p.year].filter(Boolean).join(' · ')}</p>{p.summary&&<p>{p.summary}</p>}</div>{cover&&<figure><img src={cover.src} alt={coverPhoto?.alt||''}/>{coverPhoto?.caption&&<figcaption>{coverPhoto.caption}</figcaption>}</figure>}</div>
    {p.story&&<section className="portfolio-section"><h2>Historia del proyecto</h2><p>{p.story}</p></section>}
    {p.scope&&<section className="portfolio-section"><h2>Alcance de FRACXA</h2><p>{p.scope}</p></section>}
    <Gallery project={p} providedMedia={media}/>
    {p.stages.length>0&&<section className="portfolio-section"><h2>Evolución de la obra</h2><div className="portfolio-timeline">{p.stages.map(s=><article key={s.id}>{s.photo&&media[s.photo]&&<img src={media[s.photo].src} alt={media[s.photo].name}/>}<div><h3>{s.title}</h3>{s.description&&<p>{s.description}</p>}</div></article>)}</div></section>}
    {p.before&&p.after&&media[p.before]&&media[p.after]&&p.before!==p.after&&<Comparison before={p.before} after={p.after} providedMedia={media}/>}
    <div className="portfolio-more"><a className="button button--primary" href="/#contacto">Solicitar cotización</a><a className="portfolio-back" href={catalogHref(page)}>← Volver a proyectos</a></div>
  </div>
}
function StaticCards({fallback}:{fallback:readonly Fallback[]}){
  return <div className="projects__editorial">{fallback.map(p=><article className={'project-card '+p.variant} key={p.title}><div className="project-card__visual" aria-hidden="true"><img src={p.photo} alt="" loading="lazy"/><span className="project-card__index">{p.number}</span><span className="demo-label">Proyecto demostrativo</span></div><div className="project-card__body"><p>{p.category}</p><h3>{p.title}</h3><span>{p.scope}</span></div></article>)}</div>
}
export function PublicPortfolio({fallback}:{fallback:readonly Fallback[]}){
  const params=new URLSearchParams(location.search), id=params.get('proyecto'), all=params.get('portafolio')==='1'
  const rawPage=Number(params.get('pagina')||1), page=Number.isSafeInteger(rawPage)&&rawPage>0&&rawPage<=10000?rawPage:1
  const [state,setState]=useState<{status:'loading'|'error'|'missing'|'ready';list?:Page;project?:Project}>({status:'loading'})
  useEffect(()=>{
    const controller=new AbortController(); const timer=window.setTimeout(()=>controller.abort(),6500);let active=true
    async function fetchData(){
      try{
        if(id){
          if(!uuid.test(id)){if(active)setState({status:'missing'});return}
          const data=await load<{project:Project}>('projects/'+encodeURIComponent(id),controller.signal)
          if(active)setState(data?{status:'ready',project:data.project}:{status:'missing'})
        }else{
          const data=await load<Page>('projects?page='+(all?page:1),controller.signal)
          if(!data||!Array.isArray(data.items))throw new Error('Catálogo no disponible')
          if(active)setState({status:'ready',list:data})
        }
      }catch{if(active)setState({status:'error'})}finally{clearTimeout(timer)}
    }
    void fetchData();return()=>{active=false;clearTimeout(timer);controller.abort()}
  },[id,all,page])
  if(state.status==='loading')return <p role="status">Consultando proyectos publicados…</p>
  if(state.status==='error')return id||all?<><p role="alert">El catálogo no está disponible temporalmente.</p><a href={id?catalogHref(page):'/#proyectos'}>{id?'← Volver a proyectos':'← Volver al portal'}</a></>:<><p role="status">Catálogo temporalmente no disponible. Mostramos los ejemplos del portal.</p><StaticCards fallback={fallback}/></>
  if(state.status==='missing')return <><p>Proyecto no disponible.</p><a href={catalogHref(page)}>← Volver a proyectos</a></>
  if(state.project)return <Detail project={state.project} page={page}/>
  const entries=state.list?.items||[]
  // Prioritize featured records, then complete the three-card layout with ordered published records.
  const visible=all?entries:[...entries.filter(x=>x.project.featured),...entries.filter(x=>!x.project.featured)].slice(0,3)
  const detailPage=all?page:1
  return <>{all&&<a className="portfolio-back" href="/#proyectos">← Volver al portal</a>}{visible.length===0?<p>No hay proyectos publicados.</p>:<div className={all||visible.length!==3?'portfolio-grid':'projects__editorial portfolio-featured'}>{visible.map(({id,project:p},i)=>all||visible.length!==3?<a className="portfolio-card" key={id} href={detailHref(id,detailPage)}><div className="portfolio-card-image">{p.cover&&<img src={mediaUrl(p.cover)} alt="" loading="lazy"/>}</div><div className="portfolio-card-copy"><p>{p.category}</p><h2>{p.title}</h2><strong>Ver proyecto →</strong></div></a>:<a className={'project-card '+(i===0?'project-card--featured':'')} href={detailHref(id)} key={id}><div className="project-card__visual" aria-hidden="true">{p.cover&&<img src={mediaUrl(p.cover)} alt="" loading="lazy" decoding="async"/>}<span className="project-card__index">{String(i+1).padStart(2,'0')}</span></div><div className="project-card__body"><p>{p.category}</p><h3>{p.title}</h3><span>Ver proyecto →</span></div></a>)}</div>}
    <div className="portfolio-more">{all?<>{page>1&&<a className="button button--primary" href={catalogHref(page-1)}>← Anterior</a>}{state.list?.hasMore&&<a className="button button--primary" href={catalogHref(page+1)}>Siguiente →</a>}</>:visible.length>0&&<a className="button button--primary" href={catalogHref()}>Explorar todos los proyectos →</a>}</div>
  </>
}
