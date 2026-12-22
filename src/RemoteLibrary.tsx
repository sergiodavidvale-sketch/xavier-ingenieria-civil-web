import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { projectFilter, type MediaFilter } from './mediaCatalog'
import { classifyRemote, deleteRemote, errorMessage, listRemoteMedia, remoteUsage, uploadRemote, type RemoteMedia, type RemoteRecord, type Page } from './portfolioRemote'

export function RemoteLibrary({rows,resumeId,onReturn,onBusy}:{rows:RemoteRecord[];resumeId:string|null;onReturn?:()=>void;onBusy?:(busy:boolean)=>void}){
  const folders:{key:MediaFilter;name:string}[]=[...rows.map(r=>({key:projectFilter(r.id),name:r.draft.title||'Proyecto sin nombre'})),{key:'general',name:'Recursos generales'},{key:'unassigned',name:'Imágenes sin asignar'},{key:'all',name:'Toda la biblioteca'}]
  const [folder,setFolder]=useState<MediaFilter|null>(resumeId?projectFilter(resumeId):null)
  const [destination,setDestination]=useState<MediaFilter>(resumeId?projectFilter(resumeId):'general')
  const [uploadOpen,setUploadOpen]=useState(Boolean(resumeId))
  const [query,setQuery]=useState('')
  const [page,setPage]=useState(1)
  const [data,setData]=useState<Page<RemoteMedia>|null>(null)
  const [selection,setSelection]=useState<RemoteMedia[]>([])
  const [message,setMessage]=useState('')
  const [usage,setUsage]=useState<{occupied:number;limit:number}|null>(null)
  const [busy,setBusy]=useState(false)
  const [version,refresh]=useState(0)
  const lock=useRef(false)
  const selectedFolder=folders.find(f=>f.key===folder)
  useEffect(()=>{
    let active=true
    const timer=window.setTimeout(()=>{
      if(folder)listRemoteMedia(folder,query,page).then(result=>{if(active)setData(result)}).catch(e=>{if(active){setData(null);setMessage(errorMessage(e))}})
      remoteUsage().then(v=>{if(active)setUsage(v)}).catch(e=>{if(active)setMessage(errorMessage(e))})
    },query?220:0)
    return ()=>{active=false;window.clearTimeout(timer)}
  },[folder,query,page,version])
  function open(next:MediaFilter|null,load=false){
    setFolder(next);setDestination(next&&next!=='all'?next:'general');setUploadOpen(load);setPage(1);setQuery('');setSelection([]);setData(null);setMessage('')
  }
  async function operation(task:()=>Promise<void>){
    if(lock.current)return
    lock.current=true;setBusy(true);onBusy?.(true)
    try{await task()}catch(e){setMessage(errorMessage(e))}finally{lock.current=false;setBusy(false);onBusy?.(false);setSelection([]);setData(null);refresh(v=>v+1)}
  }
  async function load(e:ChangeEvent<HTMLInputElement>){
    const files=Array.from(e.target.files||[]);e.target.value=''
    await operation(async()=>{let n=0;const errors:string[]=[];setMessage('Preparando y subiendo imágenes…')
      for(const f of files){try{await uploadRemote(f,destination);n++}catch(e){errors.push(errorMessage(e))}}
      if(n&&destination!==folder){open(destination,true)}
      setPage(1);setQuery('');setMessage(n+' fotografía(s) guardadas en R2. '+errors.join(' '))
    })
  }
  const removable=selection.filter(i=>!i.referenced)
  const selected=selection.map(i=>i.id)
  const toggle=(m:RemoteMedia)=>setSelection(v=>v.some(x=>x.id===m.id)?v.filter(x=>x.id!==m.id):[...v,m])
  return <section className="admin-panel project-admin-panel">
    <div className="admin-panel-head"><h2>Biblioteca multimedia</h2><span className="admin-pill enabled">{location.hostname==='admin.fracxa.com'?'R2 privado':'R2 privado · ensayo'}</span></div>
    {onReturn&&<button className="admin-secondary" disabled={busy} onClick={onReturn}>← Volver al proyecto</button>}
    {usage&&<p className="portfolio-muted" role="status">{(usage.occupied/1000000).toFixed(2)} MB de {(usage.limit/1000000).toFixed(0)} MB utilizados {location.hostname==='admin.fracxa.com'?'':'en ensayo '}· incluye reservas pendientes.</p>}
    {!folder?<><p className="portfolio-muted">Elige una carpeta para consultar, subir o administrar las imágenes. Un mismo recurso puede pertenecer a varios proyectos.</p><div className="project-folder-grid">{folders.map(f=><button className="project-folder" key={f.key} onClick={()=>open(f.key)}><span aria-hidden="true">▧</span><strong>{f.name}</strong><span aria-hidden="true">›</span></button>)}</div></>:<>
      <div className="project-folder-breadcrumb"><button className="admin-text-button" disabled={busy} onClick={()=>open(null)}>← Todas las carpetas</button><strong>{selectedFolder?.name}</strong></div>
      <div className="project-folder-head"><h3>{selectedFolder?.name}</h3><button className="admin-primary" disabled={busy} onClick={()=>setUploadOpen(v=>!v)} aria-expanded={uploadOpen}>{uploadOpen?'Ocultar carga':'↑ Subir fotografías'}</button></div>
      {uploadOpen&&<div className="project-upload"><div><strong>Subir imágenes desde tu equipo</strong><p>{location.hostname==='admin.fracxa.com'?'':'Solo imágenes sintéticas de ensayo · '}JPG, PNG o WebP · hasta 10 MB por archivo. La copia original permanece privada.</p></div><label>Clasificar al cargar<select disabled={busy} value={destination} onChange={e=>setDestination(e.target.value as MediaFilter)}>{folders.filter(f=>f.key!=='all').map(f=><option key={f.key} value={f.key}>{f.name}</option>)}</select></label><label className="project-file-label">Seleccionar fotografías<input disabled={busy} type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={load}/></label></div>}
      <div className="project-media-controls"><label>Buscar en esta carpeta<input disabled={busy} value={query} placeholder="Buscar por nombre…" onChange={e=>{setQuery(e.target.value);setPage(1);setData(null);setSelection([])}}/></label></div>
      <div className="project-media-actions"><strong>{selection.length} seleccionada(s)</strong><div className="apu-actions"><button className="admin-secondary" disabled={busy||!data?.items.length} onClick={()=>setSelection(data?.items||[])}>Seleccionar página</button><button className="admin-text-button" disabled={busy||!selection.length} onClick={()=>setSelection([])}>Limpiar</button><button className="project-delete-button" disabled={busy||!removable.length} onClick={()=>{if(window.confirm('¿Eliminar definitivamente '+removable.length+' imagen(es) sin uso? Esta acción no se puede deshacer.'))void operation(async()=>{let n=0;const failures:string[]=[];for(const item of removable){try{await deleteRemote(item.id);n++}catch(e){failures.push(errorMessage(e))}}setMessage(n+' eliminada(s). '+failures.join(' '));setPage(1)})}}>Eliminar sin uso ({removable.length})</button></div></div>
      {!!selection.length&&<div className="project-classification-tools"><label>Clasificar selección en<select value={destination} disabled={busy} onChange={e=>setDestination(e.target.value as MediaFilter)}>{folders.filter(f=>f.key!=='all').map(f=><option key={f.key} value={f.key}>{f.name}</option>)}</select></label><div className="apu-actions">{[false,true].map(replace=><button key={String(replace)} className="admin-secondary" disabled={busy||!replace&&destination==='unassigned'||selection.some(x=>x.state!=='ready')} onClick={()=>void operation(async()=>{let n=0;const failures:string[]=[];for(const item of selection){try{await classifyRemote(item,destination,replace);n++}catch(e){failures.push(errorMessage(e))}}setMessage(n+' clasificación(es) actualizadas. '+failures.join(' '));setPage(1)})}>{replace?'Reasignar':'Añadir clasificación'}</button>)}</div><p>Los vínculos con fichas y el historial se conservan.</p></div>}
      <div className="project-thumbnail-grid project-library-grid">{data?.items.map(m=><button type="button" className={'project-thumbnail '+(selected.includes(m.id)?'marked':'')} aria-pressed={selected.includes(m.id)} key={m.id} disabled={busy} onClick={()=>toggle(m)}>{m.state==='ready'?<img src={m.src} alt="" loading="lazy"/>:<span className="project-gallery-missing">Eliminación pendiente</span>}<span>{m.name}</span><small>{[...(m.general?['General']:[]),...[...new Set([...m.projectIds,...m.linkedProjectIds])].map(id=>rows.find(r=>r.id===id)?.draft.title||'Proyecto')].join(' · ')||'Sin asignar'}</small><small>{m.referenced?'En uso · protegido':m.state==='deleting'?'Reintentar eliminación':'Sin uso'}</small></button>)}</div>
      {!data?<p className="portfolio-muted">Consultando biblioteca…</p>:data.items.length===0?<p className="portfolio-muted">No hay imágenes en esta página.</p>:null}
      <div className="project-media-pagination"><span>Página {page}</span><div className="apu-actions"><button className="admin-secondary" disabled={busy||page===1} onClick={()=>{setPage(p=>p-1);setData(null);setSelection([])}}>← Anterior</button><button className="admin-secondary" disabled={busy||!data?.hasMore} onClick={()=>{setPage(p=>p+1);setData(null);setSelection([])}}>Siguiente →</button></div></div>
    </>}
    <p role="status" className="project-save-status">{message||'El servidor protege las imágenes utilizadas en cualquier versión de un proyecto.'}</p>
  </section>
}
