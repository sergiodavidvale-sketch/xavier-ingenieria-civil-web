import { useRef, useState } from 'react'
import { BrandMark, SiteHeader } from './SiteHeader'
import { readMedia, type MediaItem } from './projectMedia'
import { approvedContent, featuredProjects, projectHref, publicProjects, readProjects, type MediaId, type Project } from './projectDemo'

export function FeaturedProjects() {
  const [media]=useState(readMedia)
  const [rows]=useState(readProjects)
  const featured=featuredProjects(rows)
  return <><div className="projects__editorial portfolio-featured">{featured.map(({id,project},i)=><a className={'project-card '+(i===0?'project-card--featured':'')} key={id} href={projectHref(id)}>
    <div className="project-card__visual" aria-hidden="true">{project.cover&&media[project.cover]&&<img src={media[project.cover].src} alt="" loading="lazy" decoding="async"/>}<span className="demo-label">Recurso demostrativo</span></div>
    <div className="project-card__body">{project.category&&<p>{project.category}</p>}<h3>{project.title}</h3><span>Ver proyecto <span aria-hidden="true">↗</span></span></div>
  </a>)}</div><div className="portfolio-more"><a className="button button--primary" href="/proyectos/">Explorar todos los proyectos <span aria-hidden="true">→</span></a></div></>
}
function CatalogCard({id,project}:{id:string;project:Project}) {
  const [media]=useState(readMedia)
  return <a className="portfolio-card" href={projectHref(id)}>
    <div className="portfolio-card-image">{project.cover&&media[project.cover]&&<img src={media[project.cover].src} alt="" loading="lazy"/>}<span>Imagen demostrativa</span></div>
    <div className="portfolio-card-copy">{project.category&&<p>{project.category}</p>}<h2>{project.title}</h2><div className="portfolio-meta">{[project.service,project.construction,project.year].filter(Boolean).join(' · ')}</div><strong>Ver proyecto →</strong></div>
  </a>
}
function Gallery({project,providedMedia}:{project:Project;providedMedia?:Record<string,MediaItem>}) {
  const [localMedia]=useState(()=>providedMedia||readMedia())
  const media=providedMedia||localMedia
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
function Comparison({before,after,providedMedia}:{before:MediaId;after:MediaId;providedMedia?:Record<string,MediaItem>}) {
  const [localMedia]=useState(()=>providedMedia||readMedia())
  const media=providedMedia||localMedia
  const [position,setPosition]=useState(50)
  return <section className="portfolio-section"><h2>Comparador visual</h2><p className="portfolio-muted">Demostración del control; no documenta un antes y después real.</p><div className="portfolio-compare"><img src={media[after].src} alt="Ejemplo posterior"/><img src={media[before].src} alt="Ejemplo anterior" style={{clipPath:'inset(0 '+(100-position)+'% 0 0)'}}/><span style={{left:position+'%'}} className="portfolio-compare-line"/></div><label className="portfolio-range">Antes <input type="range" min="0" max="100" value={position} aria-label="Deslizar comparador" onChange={e=>setPosition(Number(e.target.value))}/> Después</label></section>
}
export function ProjectDetail({project,id,preview,providedMedia}:{project:Project;id:string;preview:boolean;providedMedia?:Record<string,MediaItem>}) {
  const [localMedia]=useState(()=>providedMedia||readMedia())
  const media=providedMedia||localMedia
  const p=preview?project:approvedContent(project)
  const related=(providedMedia?[]:publicProjects(readProjects())).filter(r=>r.id!==id&&(!p.category||r.project.category===p.category)).slice(0,3)
  return <><a className="portfolio-back" href={providedMedia?"/?vista=catalogo":"/proyectos/"}>← Todos los proyectos</a>
    <header className="portfolio-detail-heading"><p className="portfolio-kicker">{preview?'Vista previa de borrador':location.hostname==='admin.fracxa.com'?'Proyecto · publicación':'Proyecto · ensayo'}</p><h1 lang="es">{p.title||'Proyecto sin nombre'}</h1></header><div className="portfolio-detail-hero"><div className="portfolio-detail-copy"><p className="portfolio-meta">{[p.category,p.service,p.construction,p.year].filter(Boolean).join(' · ')}</p>{p.summary&&<p>{p.summary}</p>}<p className="portfolio-muted">{location.hostname==='admin.fracxa.com'?'Vista privada del contenido de la ficha.':'Ficha provisional. Información y fotografías reales pendientes de validación.'}</p></div>{p.cover&&media[p.cover]&&<figure><img src={media[p.cover].src} alt="Portada del proyecto"/><figcaption>Imagen demostrativa</figcaption></figure>}</div>
    {p.story&&<section className="portfolio-section"><h2>Historia del proyecto</h2><p>{p.story}</p></section>}
    {p.scope&&<section className="portfolio-section"><h2>Alcance de FRACXA</h2><p>{p.scope}</p></section>}
    <Gallery project={p} providedMedia={providedMedia}/>
    {p.stages.length>0&&<section className="portfolio-section"><h2>Evolución de la obra</h2><p className="portfolio-muted">Etapas de ensayo, pendientes de validación.</p><div className="portfolio-timeline">{p.stages.map(s=><article key={s.id}>{s.photo&&media[s.photo]&&<img src={media[s.photo].src} alt="Recurso conceptual de la etapa"/>}<div><h3>{s.title}</h3>{s.description&&<p>{s.description}</p>}</div></article>)}</div></section>}
    {p.before&&p.after&&media[p.before]&&media[p.after]&&p.before!==p.after&&<Comparison before={p.before} after={p.after} providedMedia={providedMedia}/>}
    {related.length>0&&<section className="portfolio-section"><h2>Otros proyectos</h2><div className="portfolio-grid">{related.map(r=><CatalogCard key={r.id} {...r}/>)}</div></section>}
    {!providedMedia&&<section className="portfolio-contact"><div><h2>¿Tienes un proyecto similar?</h2><p>Los canales comerciales se mantienen deshabilitados en ensayo.</p></div><a className="button button--primary" href="/#contacto">Solicitar cotización</a><a className="button portfolio-outline" href="/#contacto">Contacto por WhatsApp</a></section>}
  </>
}
export function ProjectPortfolio() {
  const [rows]=useState(readProjects)
  const params=new URLSearchParams(window.location.search)
  const id=params.get('proyecto')
  const preview=params.get('vista')==='borrador'
  const chosen=rows.find(r=>r.id===id)
  const project=preview?chosen?.draft:chosen?.published
  const published=publicProjects(rows)
  const [filters,setFilters]=useState({category:'',service:'',construction:'',year:''})
  const fields=[['category','Categoría'],['service','Servicio'],['construction','Estado'],['year','Año']] as const
  const filtered=published.filter(({project:p})=>fields.every(([key])=>!filters[key]||p[key]===filters[key]))
  return <div className="portfolio-page"><SiteHeader page="projects"/><main className="container portfolio-content">
    {id?project?<ProjectDetail project={project} id={id} preview={preview}/>:<><h1>Proyecto no disponible</h1><p>Este registro no está publicado en el catálogo de ensayo.</p><a href="/proyectos/">← Volver al catálogo</a></>:<>
      <a className="portfolio-back" href="/#proyectos">← Volver al portal</a><p className="portfolio-kicker">Portafolio · entorno de ensayo</p><h1>Proyectos</h1><p className="portfolio-lead">Consulta nuestras fichas de proyecto. Los nombres son provisionales y las imágenes ilustrativas.</p>
      {published.length>6&&<div className="portfolio-filters">{fields.map(([key,label])=>{const options=[...new Set(published.map(r=>r.project[key]).filter(Boolean))];return options.length>1?<label key={key}>{label}<select value={filters[key]} onChange={e=>setFilters({...filters,[key]:e.target.value})}><option value="">Todos</option>{options.map(o=><option key={o}>{o}</option>)}</select></label>:null})}</div>}
      <p className="portfolio-muted">{filtered.length} {filtered.length===1?'proyecto':'proyectos'}</p><div className="portfolio-grid">{filtered.map(r=><CatalogCard key={r.id} {...r}/>)}</div>{filtered.length===0&&<p>No hay proyectos para mostrar.</p>}
    </>}
  </main><footer className="footer"><div className="container footer__main"><a className="brand brand--footer" href="/#inicio" aria-label="FRACXA Ingeniería Civil, inicio"><BrandMark/></a><p>Proyectos · Supervisión · Construcción</p><a href="/#contacto">Contacto</a></div><div className="container footer__bottom"><span>© {new Date().getFullYear()} FRACXA Ingeniería Civil</span><a href="/#aviso-de-privacidad">Aviso de privacidad</a><span>Entorno de prueba · Contacto deshabilitado</span></div></footer></div>
}

