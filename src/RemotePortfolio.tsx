import { useEffect, useState } from 'react'
import { ProjectAdmin } from './ProjectAdmin'
import { RemoteLibrary } from './RemoteLibrary'
import { ProjectDetail } from './ProjectPortfolio'
import { BrandMark } from './SiteHeader'
import { bootstrapRemote, errorMessage, loadRemoteProject, remoteProjectHref, remoteRequest, type Page, type RemoteBootstrap } from './portfolioRemote'
import type { Project } from './projectDemo'
import type { MediaItem } from './projectMedia'

const production=location.hostname==='admin.fracxa.com'
function ProtectedHeader(){
  return <header className="admin-header"><a className="admin-brand" href="/" aria-label="Administración FRACXA"><BrandMark/></a><span>{production?'Administración protegida':'Entorno de ensayo protegido'}</span></header>
}
function PrivatePreview({id,mode}:{id:string|null;mode:string}){
  const [loading,setLoading]=useState(true),[error,setError]=useState('')
  const [p,setP]=useState<Project|null>(null),[list,setList]=useState<Page<{id:string;project:Project}>|null>(null),[page,setPage]=useState(1)
  useEffect(()=>{let active=true
    async function load(){
      try{
        if(id){
          const result=mode==='borrador'?(await loadRemoteProject(id)).draft:(await remoteRequest<{project:Project}>('/api/public/projects/'+encodeURIComponent(id))).project
          if(active)setP(result)
        }else{const data=await remoteRequest<Page<{id:string;project:Project}>>('/api/public/projects?page='+page);if(active)setList(data)}
        if(active)setError('')
      }catch(e){if(active)setError(errorMessage(e))}finally{if(active)setLoading(false)}
    }
    void load();return()=>{active=false}
  },[id,mode,page])
  const media:Record<string,MediaItem>={}
  if(p)for(const photo of p.photos)media[photo.id]={id:photo.id,name:photo.alt||'Fotografía',src:(mode==='borrador'?'/api/admin/media/':'/api/public/media/')+photo.id+'/display',local:false}
  return <div className="portfolio-page"><ProtectedHeader/><main className="container portfolio-content">
    <a className="portfolio-back" href={id?'/?editar='+encodeURIComponent(id):'/'}>← Volver a administración</a>
    {loading?<p>Consultando información del servidor…</p>:error?<p role="alert">{error}</p>:id&&p?<ProjectDetail project={p} id={id} preview={mode==='borrador'} providedMedia={media}/>:<><p className="portfolio-kicker">{production?'Publicaciones · vista privada':'Publicaciones sintéticas · vista privada'}</p><h1>Proyectos publicados</h1><p className="portfolio-muted">Este catálogo utiliza exclusivamente la API pública filtrada dentro del host protegido. No está publicado en el portal web.</p><div className="portfolio-grid">{list?.items.map(x=><a className="portfolio-card" href={remoteProjectHref(x.id)} key={x.id}><div className="portfolio-card-image">{x.project.cover&&<img src={'/api/public/media/'+x.project.cover+'/display'} alt="" loading="lazy"/>}</div><div className="portfolio-card-copy"><h2>{x.project.title}</h2><p>{x.project.summary}</p><strong>Ver proyecto →</strong></div></a>)}</div>{!list?.items.length&&<p>No hay fichas publicadas.</p>}<div className="apu-actions"><button className="admin-secondary" disabled={page===1} onClick={()=>{setLoading(true);setPage(v=>v-1)}}>← Anterior</button><button className="admin-secondary" disabled={!list?.hasMore} onClick={()=>{setLoading(true);setPage(v=>v+1)}}>Siguiente →</button></div></>}
  </main></div>
}
function AdminWorkspace(){
  const [section,setSection]=useState<'projects'|'media'>('projects')
  const [resume,setResume]=useState<string|null>(()=>new URLSearchParams(location.search).get('editar'))
  const [data,setData]=useState<RemoteBootstrap|null>(null)
  const [error,setError]=useState(''),[retry,setRetry]=useState(0),[dirty,setDirty]=useState(false),[busy,setBusy]=useState(false)
  useEffect(()=>{let active=true
    bootstrapRemote(resume).then(d=>{if(active){setData(d);setError('')}}).catch(e=>{if(active)setError(errorMessage(e))})
    return()=>{active=false}
  },[section,resume,retry])
  useEffect(()=>{if(!dirty&&!busy)return
    const warn=(e:BeforeUnloadEvent)=>{e.preventDefault();e.returnValue=''}
    window.addEventListener('beforeunload',warn);return()=>window.removeEventListener('beforeunload',warn)
  },[dirty,busy])
  function go(next:'projects'|'media',id:string|null=resume,saved=false){
    if(busy&&!saved)return
    if(next===section)return
    if(dirty&&!saved&&!window.confirm('¿Descartar cambios sin guardar? Puedes regresar al asistente y guardarlos antes.'))return
    setDirty(false);setBusy(false);setData(null);setError('');setResume(id);setSection(next)
  }
  return <div className="admin-demo"><ProtectedHeader/><div className="admin-shell"><aside className="admin-sidebar"><p className="admin-sidebar-title">Administración FRACXA</p><nav aria-label="Módulos administrativos"><button disabled={busy} className={'admin-nav '+(section==='projects'?'active':'')} onClick={()=>go('projects')}>▣ Proyectos</button><button disabled={busy} className={'admin-nav '+(section==='media'?'active':'')} onClick={()=>go('media')}>▧ Biblioteca multimedia</button><a className="admin-nav" href="/?vista=catalogo" target="_blank" rel="noreferrer">Ver publicaciones ↗</a></nav><div className="admin-sidebar-note">Administrador único<br/><strong>Sergio</strong><small>Presupuestos y servicios diferidos.</small></div></aside>
    <main className="admin-main"><div className="admin-page-heading"><div><p className="admin-eyebrow">{production?'Administración · Producción':'Administración · Ensayo'}</p><h1>{section==='projects'?'Proyectos':'Biblioteca multimedia'}</h1></div></div><div className="admin-notice"><strong>{production?'Portafolio privado':'Solo información sintética de ensayo'}</strong><span>{production?'Los cambios se guardan en Cloudflare; el catálogo aún no está conectado a www.fracxa.com.':'Los cambios se guardan en Cloudflare; no se publican en www.fracxa.com. No importar proyectos o fotografías reales.'}</span></div>
      {error?<section className="admin-panel"><p role="alert">{error}</p><button className="admin-primary" onClick={()=>{setError('');setData(null);setRetry(v=>v+1)}}>Reintentar conexión</button></section>:!data?<p role="status">{production?'Conectando con el backend…':'Conectando con el backend de ensayo…'}</p>:section==='projects'?<ProjectAdmin resumeId={resume} remote={data} onDirty={setDirty} onBusy={setBusy} onOpenLibrary={id=>go('media',id,true)}/>:<RemoteLibrary rows={data.rows} resumeId={resume} onBusy={setBusy} onReturn={resume?()=>go('projects'):undefined}/>}
    </main></div></div>
}
export function RemotePortfolio(){
  const params=new URLSearchParams(location.search),mode=params.get('vista')
  return mode?<PrivatePreview id={params.get('proyecto')} mode={mode}/>:<AdminWorkspace/>
}
