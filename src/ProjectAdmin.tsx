import { useEffect, useRef, useState, type ChangeEvent } from 'react'
import { deleteUnusedLocalImages, mediaLimit, readMedia, uploadLocalImages, type MediaItem } from './projectMedia'
import { attachPhotos, catalogKey, mergeCatalogOptions, readCatalogs, writeCatalogs, type Catalogs, canPublish, createProject, emptyProject, photo, projectHref, publicationChecklist, publishProject, readProjects, retireProject, saveProject, writeProjects, type Construction, type MediaId, type Project, type RecordDemo } from './projectDemo'

import { addRemoteCatalog, changeRemotePublication, errorMessage, listRemoteMedia, loadRemoteProject, lookupRemoteMedia, newRemoteProject, remoteHistory, remoteProjectHref, restoreRemote, saveRemoteProject, type HistoryEntry, type Page, type RemoteBootstrap, type RemoteMedia, type RemoteRecord } from './portfolioRemote'
import { classifyMedia, filterMedia, mediaClassification, mediaDeletionPlan, mediaPage, pageSize, projectFilter, readMediaCatalog, referencesToMedia, writeMediaCatalog, type MediaFilter } from './mediaCatalog'

type Library=ReturnType<typeof readMedia>
const stepNames=['Información','Descripción','Fotografías','Vista previa','Publicación'] as const
const stepDescriptions=[
  'Define cómo se identificará el proyecto en el portal. El nombre es obligatorio; completa los datos confirmados.',
  'Describe el trabajo de FRACXA. Los apartados son opcionales y los vacíos no aparecen en la ficha pública.',
  'Agrega fotografías, elige la portada y configura cada imagen desde una sola galería.',
  'Comprueba el nombre, el contenido y la portada antes de abrir la ficha completa.',
  'Revisa los requisitos y publica directamente como administrador global.'
]
function MediaFilterOptions({rows,all=true}:{rows:RecordDemo[];all?:boolean}){
  return <>{all&&<option value="all">Toda la biblioteca</option>}<option value="general">Recursos generales</option><option value="unassigned">Imágenes sin asignar</option>{rows.map(r=><option key={r.id} value={projectFilter(r.id)}>{r.draft.title||'Proyecto sin nombre'}{r.editorial==='Archivado'?' (archivado)':''}</option>)}</>
}
function MediaPager({page,onChange}:{page:ReturnType<typeof mediaPage>;onChange:(n:number)=>void}){
  return <div className="project-media-pagination"><span>{page.total} recurso(s) · Página {page.index+1} de {page.pages}</span><div className="apu-actions"><button type="button" className="admin-secondary" disabled={page.index===0} onClick={()=>onChange(page.index-1)}>← Anterior</button><button type="button" className="admin-secondary" disabled={page.index>=page.pages-1} onClick={()=>onChange(page.index+1)}>Siguiente →</button></div></div>
}
function MediaUpload({onUploaded,library,rows,initialDestination,busy,onBusy}:{onUploaded:(items:MediaItem[],destination:MediaFilter)=>void;library:Library;rows:RecordDemo[];initialDestination:MediaFilter;busy:boolean;onBusy:(value:boolean)=>void}){
  const [destination,setDestination]=useState(initialDestination)

  const [message,setMessage]=useState('')
  const count=Object.values(library).filter(x=>x.local).length
  async function loadFiles(e:ChangeEvent<HTMLInputElement>){
    const files=Array.from(e.target.files||[])
    e.target.value=''
    if(!files.length)return
    onBusy(true);setMessage('Preparando imágenes…')
    try{
      const result=await uploadLocalImages(files,destination)
      onUploaded(result.added,destination)
      setMessage([result.added.length?result.added.length+' imagen(es) guardadas en este navegador.':'',...result.errors].filter(Boolean).join(' '))
    }finally{onBusy(false)}
  }
  return <div className="project-upload">
    <div><strong>Subir imágenes desde tu equipo</strong><p>JPG, PNG o WebP · máximo 10 MB por archivo · {count}/{mediaLimit} imágenes locales.</p><p>La demo guarda una copia optimizada sin metadatos originales en este navegador. No se envía a GitHub, R2 ni a otros usuarios. Utiliza solo imágenes de prueba no confidenciales.</p></div>
    <label>Clasificar al cargar<select value={destination} disabled={busy} onChange={e=>setDestination(e.target.value as MediaFilter)}><MediaFilterOptions rows={rows} all={false}/></select></label>
    <label className="project-file-label">Seleccionar fotografías<input type="file" multiple accept="image/jpeg,image/png,image/webp" disabled={busy||count>=mediaLimit} onChange={loadFiles}/></label>
    {message&&<p className="project-upload-message" role="status">{message}</p>}
  </div>
}
export function ProjectLibrary({onReturn,resumeId}:{onReturn?:()=>void;resumeId:string|null}){
  const [library,setLibrary]=useState(readMedia)
  const [rows,setRows]=useState(readProjects)
  const [catalog,setCatalog]=useState(readMediaCatalog)
  const [folder,setFolder]=useState<MediaFilter|null>(resumeId?projectFilter(resumeId):null)
  const [uploadOpen,setUploadOpen]=useState(Boolean(resumeId))
  const [destination,setDestination]=useState<MediaFilter>(resumeId?projectFilter(resumeId):'general')
  const [query,setQuery]=useState('')
  const [page,setPage]=useState(0)
  const [chosen,setChosen]=useState<MediaId[]>([])
  const [message,setMessage]=useState('')
  const [busy,setBusy]=useState(false)
  const all=Object.values(library)
  const selected=all.filter(i=>chosen.includes(i.id))
  const plan=mediaDeletionPlan(all,rows,chosen)
  const folders=[...rows.map(r=>({key:projectFilter(r.id),name:(r.draft.title||'Proyecto sin nombre')+(r.editorial==='Archivado'?' (archivado)':'')})),{key:'general' as const,name:'Recursos generales'},{key:'unassigned' as const,name:'Imágenes sin asignar'},{key:'all' as const,name:'Toda la biblioteca'}]
  const currentFolder=folders.find(f=>f.key===folder)
  const filtered=folder?filterMedia(all,catalog,rows,folder,query):[]
  function openFolder(next:MediaFilter|null,showUpload=false){
    setFolder(next);setQuery('');setPage(0);setChosen([]);setUploadOpen(showUpload);setDestination(next&&next!=='all'?next:'general')
  }
  const visible=mediaPage(filtered,page)
  function refresh(){setLibrary(readMedia());setCatalog(readMediaCatalog());setRows(readProjects())}
  function applyClassification(replace:boolean){
    if(!selected.length||busy)return
    const next=classifyMedia(readMediaCatalog(),selected,destination,replace)
    if(!writeMediaCatalog(next)){setMessage('No se pudo guardar la clasificación.');return}
    setCatalog(next);setMessage('Clasificación actualizada. Las imágenes utilizadas en una ficha conservan su vínculo con ella.');setChosen([]);setPage(0)
  }
  function remove(){
    if(busy||!plan.removable.length)return
    if(!window.confirm('¿Eliminar definitivamente '+plan.removable.length+' imagen(es) locales sin uso? Esta acción no se puede deshacer.'))return
    const result=deleteUnusedLocalImages(plan.removable.map(i=>i.id))
    refresh()
    setChosen(ids=>ids.filter(id=>!result.removed.includes(id)));setPage(0)
    setMessage(result.error||result.removed.length+' imagen(es) eliminadas.'+(result.blocked?' '+result.blocked+' protegidas porque ahora están en uso.':''))
  }
  return <section className="admin-panel project-admin-panel">
    <div className="admin-panel-head"><h2>Biblioteca multimedia</h2><span className="admin-pill draft">{all.length} recursos</span></div>
    {onReturn&&<button type="button" className="admin-secondary" disabled={busy} onClick={onReturn}>← Volver al proyecto</button>}
    {!folder?<><p className="portfolio-muted">Elige una carpeta para consultar, cargar o administrar sus imágenes. Un mismo recurso puede aparecer en varios proyectos sin duplicarse.</p><div className="project-folder-grid" aria-label="Carpetas multimedia">{folders.map(f=><button type="button" key={f.key} className="project-folder" onClick={()=>openFolder(f.key)}><span className="project-folder-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M3 7V5a2 2 0 0 1 2-2h5l2 3h7a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2Z"/><path d="M3 9h18"/></svg></span><span><strong>{f.name}</strong><small>{filterMedia(all,catalog,rows,f.key,'').length} imágenes</small></span><span aria-hidden="true">›</span></button>)}</div><p className="portfolio-muted">Los archivos de ensayo permanecen en este navegador. No se almacenan en la nube.</p></>:<>
    <div className="project-folder-breadcrumb"><button type="button" className="admin-text-button" disabled={busy} onClick={()=>openFolder(null)}>← Todas las carpetas</button><span aria-hidden="true">/</span><strong>{currentFolder?.name}</strong></div>
    <div className="project-folder-head"><div><h3>{currentFolder?.name}</h3><p className="portfolio-muted">{filterMedia(all,catalog,rows,folder,'').length} imágenes en esta carpeta</p></div><button type="button" className="admin-primary" disabled={busy} aria-expanded={uploadOpen} aria-controls="folder-upload" onClick={()=>setUploadOpen(v=>!v)}>{uploadOpen?'Ocultar carga':'↑ Subir fotografías'}</button></div>
    {uploadOpen&&<div id="folder-upload"><MediaUpload key={folder} library={library} rows={rows} initialDestination={folder==='all'?'unassigned':folder} busy={busy} onBusy={setBusy} onUploaded={(items,target)=>{refresh();if(items.length){if(target!==folder){openFolder(target,true);setMessage(items.length+' imagen(es) incorporadas. Si no aparecen, consulta Imágenes sin asignar.')}else{setQuery('');setPage(0);setChosen([])}}}}/></div>}
    <div className="project-media-controls"><label>Buscar en esta carpeta<input value={query} placeholder="Buscar por nombre…" onChange={e=>{setQuery(e.target.value);setPage(0)}}/></label></div>
    <div className="project-media-actions"><div><strong>{selected.length} seleccionada(s)</strong>{selected.length>0&&<button type="button" className="admin-text-button" onClick={()=>setChosen([])}>Limpiar selección</button>}</div>
      <div className="apu-actions"><button type="button" className="admin-secondary" disabled={!visible.items.length||busy} onClick={()=>setChosen(ids=>[...new Set([...ids,...visible.items.map(i=>i.id)])])}>Seleccionar página</button><button type="button" className="project-delete-button" disabled={busy||!plan.removable.length} onClick={remove}>Eliminar sin uso ({plan.removable.length})</button></div>
    </div>
    {selected.length>0&&<div className="project-classification-tools"><label>Clasificar selección en<select value={destination} disabled={busy} onChange={e=>setDestination(e.target.value as MediaFilter)}><MediaFilterOptions rows={rows} all={false}/></select></label><div className="apu-actions"><button type="button" className="admin-secondary" disabled={busy||destination==='unassigned'} onClick={()=>applyClassification(false)}>Añadir clasificación</button><button type="button" className="admin-secondary" disabled={busy} onClick={()=>applyClassification(true)}>Reasignar</button></div><p className="portfolio-muted">Añadir conserva las clasificaciones anteriores. Reasignar sustituye las manuales; los vínculos con fichas se conservan. {plan.protected.length>0&&plan.protected.length+' recurso(s) protegido(s) no se eliminarán.'}</p></div>}
    <div className="project-thumbnail-grid project-library-grid" aria-label="Recursos de la biblioteca">{visible.items.map(item=>{
      const classification=mediaClassification(item,catalog,rows)
      const refs=referencesToMedia(rows,item.id)
      const labels=[...(classification.general?['General']:[]),...classification.projects.map(id=>rows.find(r=>r.id===id)?.draft.title||'Proyecto sin nombre')]
      const marked=chosen.includes(item.id)
      const reason=!item.local?'Recurso del portal · protegido':refs.length?'En uso · protegido':'Sin uso · se puede eliminar'
      return <button key={item.id} type="button" aria-pressed={marked} className={'project-thumbnail '+(marked?'marked':'')} onClick={()=>setChosen(ids=>ids.includes(item.id)?ids.filter(id=>id!==item.id):[...ids,item.id])}><img src={item.src} alt="" loading="lazy"/><span>{item.name}</span><small>{labels.join(' · ')||'Sin asignar'}</small><small>{reason}{marked?' · ✓ Seleccionada':''}</small>{refs.length>0&&<small>{refs.some(r=>r.published)?'Publicada':refs.some(r=>r.draft)?'Borrador':'Historial'}</small>}</button>
    })}</div>
    {!visible.total&&<p className="portfolio-muted">No hay imágenes que coincidan con este filtro.</p>}
    <MediaPager page={visible} onChange={setPage}/>
    <p role="status" className="project-save-status">{message||'Solo se eliminan archivos locales que no estén referenciados por borradores, publicaciones o historial. Los recursos de demostración del portal están protegidos.'}</p></>}
  </section>
}

function CatalogField({label,value,options,onSelect,onAdd}:{label:string;value:string;options:string[];onSelect:(v:string)=>void;onAdd:(v:string)=>boolean|Promise<boolean>}){
  const [adding,setAdding]=useState(false)
  const [name,setName]=useState('')
  const [error,setError]=useState('')
  const selected=options.find(x=>catalogKey(x)===catalogKey(value))||''
  return <div className="project-catalog-field">
    <label>{label} <small>Recomendado</small><select value={adding?'__new__':selected} onChange={e=>{if(e.target.value==='__new__'){setAdding(true);setName('');setError('')}else{setAdding(false);onSelect(e.target.value)}}}><option value="">Sin confirmar</option>{options.map(v=><option key={v} value={v}>{v}</option>)}<option value="__new__">+ Agregar nueva opción…</option></select></label>
    {adding&&<div className="project-catalog-add"><label>Nueva opción de {label.toLowerCase()}<input autoFocus maxLength={80} value={name} placeholder="Escribe una opción" onChange={e=>{setName(e.target.value);setError('')}}/></label><div className="apu-actions"><button type="button" className="admin-secondary" disabled={!name.trim()||name.trim()==='__new__'} onClick={async()=>{if(await onAdd(name.trim())){setAdding(false);setName('')}else setError('No se pudo guardar la opción.')}}>Agregar opción</button><button type="button" className="admin-text-button" onClick={()=>{setAdding(false);setError('')}}>Cancelar</button></div>{error&&<p role="alert">{error}</p>}</div>}
  </div>
}
const years=Array.from({length:201},(_,i)=>String(2100-i))
export function ProjectAdmin({resumeId,onOpenLibrary,remote,onDirty,onBusy}:{resumeId:string|null;onOpenLibrary:(id:string)=>void;remote?:RemoteBootstrap;onDirty?:(dirty:boolean)=>void;onBusy?:(busy:boolean)=>void}){
  const [rows,setRows]=useState<RecordDemo[]>(()=>remote?remote.rows:readProjects())
  const initial=remote?remote.initial:rows.find(r=>r.id===resumeId)||rows[0]
  const [selected,setSelected]=useState(initial?.id||'')
  const [draft,setDraft]=useState<Project>(()=>structuredClone(initial?.draft||emptyProject()))
  const [step,setStep]=useState(initial?.id===resumeId?2:0)
  const [message,setMessage]=useState('')
  const [query,setQuery]=useState('')
  const [library,setLibrary]=useState<Library>(()=>remote?Object.fromEntries(remote.media.map(i=>[i.id,i])):readMedia())
  const [pendingMedia,setPendingMedia]=useState<MediaId[]>([])
  const [mediaSearch,setMediaSearch]=useState('')
  const [mediaCatalog]=useState(()=>remote?{}:readMediaCatalog())
  const [mediaFilter,setMediaFilter]=useState<MediaFilter>(initial?projectFilter(initial.id):'all')
  const [mediaPageIndex,setMediaPageIndex]=useState(0)
  const [pickerOpen,setPickerOpen]=useState(false)
  const [galleryPageIndex,setGalleryPageIndex]=useState(0)
  const [editingPhoto,setEditingPhoto]=useState<MediaId|''>('')
  const [catalogs,setCatalogs]=useState(()=>remote?remote.catalogs:readCatalogs())
  const [busy,setBusy]=useState(false)
  const lock=useRef(false)
  const [serverPage,setServerPage]=useState<Page<RemoteMedia>|null>(null)
  const [historyPage,setHistoryPage]=useState<Page<HistoryEntry>|null>(null)
  const row=rows.find(r=>r.id===selected)
  const dirty=!!row&&JSON.stringify(draft)!==JSON.stringify(row.draft)
  useEffect(()=>{onDirty?.(dirty)},[dirty,onDirty])
  useEffect(()=>{onBusy?.(busy)},[busy,onBusy])
  useEffect(()=>{if(!remote||!pickerOpen)return;let active=true;const timer=window.setTimeout(()=>{listRemoteMedia(mediaFilter,mediaSearch,mediaPageIndex+1).then(result=>{if(active){setServerPage(result);setLibrary(old=>({...old,...Object.fromEntries(result.items.filter(i=>i.state==='ready').map(i=>[i.id,i]))}))}}).catch(e=>{if(active){setServerPage(null);setMessage(errorMessage(e))}})},mediaSearch?200:0);return()=>{active=false;window.clearTimeout(timer)}},[remote,pickerOpen,mediaFilter,mediaSearch,mediaPageIndex])
  const available=(id:MediaId)=>Boolean(library[id])
  const checklist=publicationChecklist(draft,available)
  const requiredOk=checklist.every(c=>c.ok)
  const patch=(p:Partial<Project>)=>setDraft(d=>({...d,...p}))
  async function perform<T>(task:()=>Promise<T>):Promise<T|null>{
    if(lock.current)return null
    lock.current=true;setBusy(true)
    try{return await task()}catch(e){setMessage(errorMessage(e));return null}finally{lock.current=false;setBusy(false)}
  }
  function persist(next:RecordDemo[],msg:string){
    if(!writeProjects(next)){setMessage('No se pudo guardar. Tus modificaciones siguen en la ficha abierta.');return false}
    setRows(next);setMessage(msg);return true
  }
  function update(next:RecordDemo,msg:string){
    if(remote){setHistoryPage(null);setRows(old=>old.map(r=>r.id===next.id?next:r));setDraft(structuredClone(next.draft));setMessage(msg);return true}
    const ok=persist(rows.map(r=>r.id===next.id?next:r),msg)
    if(ok)setDraft(structuredClone(next.draft))
    return ok
  }
  async function saveInner(){
    if(!row)return null
    const next=remote?await saveRemoteProject(row as RemoteRecord,draft):saveProject(row,draft)
    return update(next,'Borrador guardado. La versión publicada no cambia.')?next:null
  }
  async function save(){return perform(saveInner)}
  function resetSelection(r:RecordDemo){
    setSelected(r.id);setDraft(structuredClone(r.draft));setStep(0);setPendingMedia([]);setMediaSearch('');setMediaFilter(projectFilter(r.id));setMediaPageIndex(0);setGalleryPageIndex(0);setEditingPhoto('');setPickerOpen(false);setServerPage(null);setHistoryPage(null)
  }
  async function go(next:number){
    await perform(async()=>{if(dirty&&!await saveInner())return false;setStep(next);if(next!==2)setPickerOpen(false);return true})
  }
  async function select(r:RecordDemo){
    if(r.id===selected)return
    await perform(async()=>{if(dirty&&row&&!await saveInner())return false
      if(remote){
        const full=await loadRemoteProject(r.id)
        const items=await lookupRemoteMedia(full.draft.photos.map(x=>x.id))
        setLibrary(old=>({...old,...Object.fromEntries(items.map(i=>[i.id,i]))}))
        setRows(old=>old.map(x=>x.id===full.id?full:x));resetSelection(full)
      }else resetSelection(r)
      setMessage('');return true
    })
  }
  async function create(){
    await perform(async()=>{
      const saved=dirty&&row?await saveInner():row
      if(dirty&&row&&!saved)return false
      const r=remote?await newRemoteProject():createProject('demo-'+crypto.randomUUID())
      if(remote){setRows(old=>[...old,r]);setMessage('Nuevo proyecto guardado en D1. Completa los pasos.')}
      else if(!persist([...rows.map(x=>saved&&x.id===saved.id?saved:x),r],'Nuevo proyecto de ensayo creado. Completa los campos siguiendo los pasos.'))return false
      resetSelection(r);return true
    })
  }
  const catalogOptions=(key:keyof Catalogs)=>mergeCatalogOptions(catalogs[key],rows.map(r=>r.draft[key]),[draft[key]])
  async function addCatalog(key:keyof Catalogs,value:string){
    const chosen=catalogOptions(key).find(x=>catalogKey(x)===catalogKey(value))||value
    return Boolean(await perform(async()=>{const next=remote?await addRemoteCatalog(key,chosen):{...catalogs,[key]:mergeCatalogOptions(catalogs[key],[chosen])}
      if(!remote&&!writeCatalogs(next))return false
      setCatalogs(next);patch({[key]:chosen});return true
    }))
  }
  const currentRows=rows.map(r=>r.id===selected?{...r,draft}:r)
  const localPage=mediaPage(filterMedia(Object.values(library),mediaCatalog,currentRows,mediaFilter,mediaSearch),mediaPageIndex)
  const pickerPage=remote?{items:(serverPage?.items||[]).filter(i=>i.state==='ready'),index:mediaPageIndex,pages:mediaPageIndex+(serverPage?.hasMore?2:1),total:serverPage?.items.length||0}:localPage
  const galleryPage=mediaPage(draft.photos,galleryPageIndex)
  const activePhoto=galleryPage.items.find(p=>p.id===editingPhoto)||galleryPage.items.find(p=>p.id===draft.cover)||galleryPage.items[0]
  const activeIndex=activePhoto?draft.photos.findIndex(p=>p.id===activePhoto.id):-1
  const coverValid=Boolean(draft.cover&&draft.photos.some(p=>p.id===draft.cover&&p.approved)&&available(draft.cover))
  const selectedMedia=pendingMedia.filter(id=>available(id)&&!draft.photos.some(p=>p.id===id))
  function addSelectedPhotos(){
    if(remote&&draft.photos.length+selectedMedia.length>40){setMessage('Se permiten hasta 40 fotografías por ficha.');return}
    setDraft(d=>attachPhotos(d,selectedMedia.map(id=>({...photo(id),alt:library[id].local?'':library[id].name}))))
    if(selectedMedia.length){setEditingPhoto(selectedMedia[0]);setGalleryPageIndex(Math.floor(draft.photos.length/pageSize))}
    setPendingMedia([]);setPickerOpen(false)
  }
  async function openLibrary(){
    await perform(async()=>{if(row&&(!dirty||await saveInner())){onOpenLibrary(row.id);return true}return false})
  }
  function movePhoto(index:number,delta:number){
    const photos=[...draft.photos];const target=index+delta
    if(target<0||target>=photos.length)return
    const item=photos[index];photos[index]=photos[target];photos[target]=item;patch({photos});setEditingPhoto(item.id);setGalleryPageIndex(Math.floor(target/pageSize))
  }
  function removePhoto(id:MediaId){
    patch({photos:draft.photos.filter(x=>x.id!==id),cover:draft.cover===id?'':draft.cover,before:draft.before===id?'':draft.before,after:draft.after===id?'':draft.after,stages:draft.stages.map(s=>s.photo===id?{...s,photo:''}:s)})
  }
  function changePhoto(id:MediaId,p:Partial<Project['photos'][number]>){
    patch({photos:draft.photos.map(x=>x.id===id?{...x,...p}:x),...(p.approved===false&&draft.cover===id?{cover:'' as const}:{})})
  }
  const approvedOptions=()=>draft.photos.filter(p=>p.approved&&available(p.id)).map(p=><option key={p.id} value={p.id}>{library[p.id].name}</option>)
  const previewUrl=row?(remote?remoteProjectHref(row.id,true):projectHref(row.id,true)):''
  async function publish(){
    if(!row||!canPublish(draft,available))return
    await perform(async()=>{
      if(remote){
        const saved=dirty?await saveInner():row
        if(!saved)return false
        const next=await changeRemotePublication(saved as RemoteRecord,'publish')
        return update(next,location.hostname==='admin.fracxa.com'?'Proyecto publicado en el portafolio.':'Proyecto publicado en el catálogo privado de ensayo.')
      }
      return update(publishProject(saveProject(row,draft)),'Proyecto publicado en la demo de este navegador.')
    })
  }
  async function changePublication(action:'withdraw'|'archive'){
    if(!row)return
    await perform(async()=>update(remote?await changeRemotePublication(row as RemoteRecord,action):retireProject(row,action==='archive'),action==='withdraw'?'Publicación retirada.':'Proyecto archivado.'))
  }
  async function loadHistory(page=1){
    if(!row||!remote)return
    await perform(async()=>{setHistoryPage(await remoteHistory(row.id,page));return true})
  }
  async function recover(version:string){
    if(!row||!remote||dirty&&!window.confirm('¿Descartar cambios sin guardar?'))return
    await perform(async()=>{const result=await restoreRemote(row.id,version);const items=await lookupRemoteMedia(result.project.photos.map(x=>x.id));setLibrary(old=>({...old,...Object.fromEntries(items.map(i=>[i.id,i]))}));setDraft(result.project);setMessage('Versión anterior recuperada como borrador sin guardar.');return true})
  }
  return <div className="project-admin-v2">
    <div className="project-management-note"><strong>Administrador global · Sergio</strong><span>{remote?(location.hostname==='admin.fracxa.com'?'Publicación directa · Acceso protegido · Datos almacenados en Cloudflare.':'Publicación directa · Acceso protegido · Datos sintéticos almacenados en Cloudflare.'):'Publicación directa, sin revisión ni perfiles adicionales. Los cambios son locales; acceso sin autenticación en esta demo.'}</span></div>
    <div className="project-workspace">
    <aside className="admin-panel project-records" aria-label="Seleccionar proyecto">
      <div className="admin-panel-head"><h2>Proyectos</h2><span className="admin-pill draft">{rows.length}</span></div>
      <button type="button" className="admin-primary" disabled={busy} onClick={create}>+ Crear proyecto</button>
      <label>Buscar<input placeholder="Buscar por nombre…" value={query} onChange={e=>setQuery(e.target.value)}/></label>
      <p className="portfolio-muted">{rows.filter(r=>r.published).length} publicados · {rows.filter(r=>!r.published&&r.editorial!=='Archivado').length} borradores</p>
      <div className="project-record-list">{rows.filter(r=>(r.draft.title+' '+r.editorial).toLowerCase().includes(query.toLowerCase())).map(r=><button key={r.id} type="button" className={'project-record '+(selected===r.id?'selected':'')} aria-current={selected===r.id?'true':undefined} disabled={busy} onClick={()=>select(r)}>
        {r.draft.cover&&library[r.draft.cover]?<img src={library[r.draft.cover].src} alt=""/>:<span className="project-record-placeholder" aria-hidden="true">▧</span>}
        <span><strong>{r.draft.title||'Proyecto sin nombre'}</strong><small>{r.editorial==='En revisión'?'Borrador':r.editorial}{r.published&&r.editorial!=='Publicado'?' · versión visible':''}{r.published?.featured?' · ★':''}</small></span>
      </button>)}</div>
    </aside>
    {row?<section className="admin-panel project-wizard"><fieldset className="project-remote-fieldset" disabled={busy||Boolean(remote&&row.editorial==='Archivado')}>
      <div className="project-wizard-heading"><div><p className="admin-eyebrow">Editar proyecto</p><h2>{draft.title||'Nuevo proyecto'}</h2></div><span className={'admin-pill '+(dirty?'reviewing':row.published?'enabled':'draft')}>{dirty?'Sin guardar':row.editorial==='En revisión'?'Borrador':row.editorial}</span></div>
      <nav className="project-steps" aria-label="Pasos del formulario">{stepNames.map((name,i)=><button key={name} type="button" onClick={()=>go(i)} aria-current={step===i?'step':undefined} className={step===i?'current':step>i?'complete':''}><span>{i+1}</span><strong>{name}</strong></button>)}</nav>
      <div className="project-step-heading"><p className="admin-eyebrow">Paso {step+1} de {stepNames.length}</p><h3>{stepNames[step]}</h3><p>{stepDescriptions[step]}</p></div>
      {step===0&&<div className="project-form-grid"><label className="project-full">Nombre público <span className="project-required">Obligatorio</span><input value={draft.title} onChange={e=>patch({title:e.target.value})} placeholder="Ej. Remodelación de vivienda" required/></label><CatalogField key={selected+'-category'} label="Categoría" value={draft.category} options={catalogOptions('category')} onSelect={category=>patch({category})} onAdd={v=>addCatalog('category',v)}/><CatalogField key={selected+'-service'} label="Servicio" value={draft.service} options={catalogOptions('service')} onSelect={service=>patch({service})} onAdd={v=>addCatalog('service',v)}/><label>Estado constructivo <small>Opcional</small><select value={draft.construction} onChange={e=>patch({construction:e.target.value as Construction})}><option value="">Sin confirmar</option><option>En ejecución</option><option>Finalizado</option><option>En pausa</option></select></label><label>Año <small>Opcional</small><select value={draft.year} onChange={e=>patch({year:e.target.value})}><option value="">Sin confirmar</option>{draft.year&&!years.includes(draft.year)&&<option value={draft.year}>{draft.year} (revisar)</option>}{years.filter(y=>Number(y)<=new Date().getFullYear()||y===draft.year).map(y=><option key={y}>{y}</option>)}</select></label></div>}
      {step===1&&<div className="project-form-grid"><label className="project-full">Descripción breve<textarea rows={3} value={draft.summary} onChange={e=>patch({summary:e.target.value})} placeholder="Resume en una o dos frases de qué trata el proyecto."/></label><label className="project-full">Historia del proyecto<textarea rows={4} value={draft.story} onChange={e=>patch({story:e.target.value})} placeholder="Contexto, necesidad y evolución, si están confirmados."/></label><label className="project-full">Alcance de FRACXA<textarea rows={4} value={draft.scope} onChange={e=>patch({scope:e.target.value})} placeholder="¿Qué servicios o trabajos realizó FRACXA?"/></label></div>}
      {step===2&&<div className="project-wizard-fields">
        <div className="project-picker"><div className="project-picker-header"><div><h3>Agregar fotografías</h3><p className="portfolio-muted">Selecciona recursos de la biblioteca o sube nuevas fotografías.{selectedMedia.length>0?' '+selectedMedia.length+' seleccionada(s).':''}</p></div><div className="apu-actions"><button type="button" className="admin-secondary" onClick={openLibrary}>↑ Subir nuevas</button><button type="button" className="admin-primary" aria-expanded={pickerOpen} aria-controls="project-visual-picker" onClick={()=>setPickerOpen(x=>!x)}>{pickerOpen?'Ocultar selector ↑':'+ Seleccionar de biblioteca'}</button></div></div>
        {pickerOpen&&<div id="project-visual-picker" className="project-picker-content">
          <div className="project-media-controls"><label>Filtrar imágenes<select value={mediaFilter} onChange={e=>{setMediaFilter(e.target.value as MediaFilter);setMediaPageIndex(0);if(remote)setServerPage(null)}}><MediaFilterOptions rows={rows}/></select></label><label>Buscar imágenes<input placeholder="Buscar por nombre…" value={mediaSearch} onChange={e=>{setMediaSearch(e.target.value);setMediaPageIndex(0);if(remote)setServerPage(null)}}/></label></div>
          <div className="project-thumbnail-grid" aria-label="Imágenes de la biblioteca">{pickerPage.items.map(i=>{
            const attached=draft.photos.some(p=>p.id===i.id)
            const marked=selectedMedia.includes(i.id)
            return <button type="button" key={i.id} className={'project-thumbnail '+(marked?'marked':'')+(attached?' attached':'')} aria-pressed={attached||marked} disabled={attached} onClick={()=>setPendingMedia(ids=>ids.includes(i.id)?ids.filter(id=>id!==i.id):[...ids,i.id])}><img src={i.src} alt="" loading="lazy"/><span>{i.name}</span><small>{attached?'✓ En ficha':marked?'✓ Seleccionada':'Seleccionar'}</small></button>
          })}</div>
          {!pickerPage.total&&<p className="portfolio-muted">Sin imágenes en este filtro. Selecciona Toda la biblioteca o carga imágenes clasificadas en este proyecto.</p>}
          {remote?<div className="project-media-pagination"><span>Página {mediaPageIndex+1}</span><div className="apu-actions"><button className="admin-secondary" disabled={mediaPageIndex===0} onClick={()=>{setServerPage(null);setMediaPageIndex(i=>i-1)}}>← Anterior</button><button className="admin-secondary" disabled={!serverPage?.hasMore} onClick={()=>{setServerPage(null);setMediaPageIndex(i=>i+1)}}>Siguiente →</button></div></div>:<MediaPager page={pickerPage} onChange={setMediaPageIndex}/>}
          <div className="project-selection-bar"><span>{selectedMedia.length} seleccionada(s)</span><div className="apu-actions"><button type="button" className="admin-text-button" disabled={!selectedMedia.length} onClick={()=>setPendingMedia([])}>Limpiar</button><button type="button" className="admin-primary" disabled={!selectedMedia.length} onClick={addSelectedPhotos}>Agregar imágenes seleccionadas ({selectedMedia.length})</button></div></div>
        </div>}</div>
        <section className="project-gallery-panel" aria-label="Galería del proyecto">
          <div className="project-gallery-heading"><div><h3>Galería del proyecto ({draft.photos.length})</h3><p className="portfolio-muted">Selecciona una imagen para editarla, ordenar la galería o convertirla en portada.</p></div><span className={'admin-pill '+(coverValid?'enabled':'reviewing')}>{coverValid?'✓ Portada elegida':'Falta elegir portada'}</span></div>
          {draft.photos.length===0?<div className="project-gallery-empty"><strong>Aún no hay fotografías</strong><p>Agrega imágenes para configurar la galería y la portada.</p></div>:<>
          <div className="project-thumbnail-grid project-gallery-grid" aria-label="Fotografías de la ficha">{galleryPage.items.map(p=><button type="button" key={p.id} aria-pressed={activePhoto?.id===p.id} className={'project-thumbnail '+(activePhoto?.id===p.id?'marked':'')} onClick={()=>setEditingPhoto(p.id)}>{library[p.id]?<img src={library[p.id].src} alt="" loading="lazy"/>:<div className="project-gallery-missing">Imagen no disponible</div>}<span>{library[p.id]?.name||'Recurso no disponible'}</span><small>{p.id===draft.cover?'★ Portada':p.approved?'Autorizada':'No autorizada'}</small>{activePhoto?.id===p.id&&<small>Seleccionada para editar</small>}</button>)}</div>
          {galleryPage.pages>1&&<MediaPager page={galleryPage} onChange={setGalleryPageIndex}/>}
          {activePhoto&&<div className="project-photo-config" aria-label="Configurar fotografía"><div className="project-gallery-heading"><div><p className="admin-eyebrow">Fotografía {activeIndex+1} de {draft.photos.length}</p><h3>{library[activePhoto.id]?.name||'Recurso no disponible'}</h3></div><button type="button" className={activePhoto.id===draft.cover?'admin-secondary':'admin-primary'} disabled={activePhoto.id===draft.cover||!activePhoto.approved||!available(activePhoto.id)} onClick={()=>patch({cover:activePhoto.id})}>{activePhoto.id===draft.cover?'✓ Portada actual':'★ Usar como portada'}</button></div>
          {!activePhoto.approved&&<p className="portfolio-muted">Autoriza esta imagen antes de seleccionarla como portada.</p>}
          <div className="project-form-grid"><label>Texto alternativo <small>Obligatorio si se autoriza</small><input value={activePhoto.alt} onChange={e=>changePhoto(activePhoto.id,{alt:e.target.value})} placeholder="Describe lo que se ve"/></label><label>Pie de imagen <small>Opcional</small><input value={activePhoto.caption} onChange={e=>changePhoto(activePhoto.id,{caption:e.target.value})} placeholder="Contexto de la fotografía"/></label></div>
          <label className="project-checkbox"><input type="checkbox" checked={activePhoto.approved} onChange={e=>changePhoto(activePhoto.id,{approved:e.target.checked})}/> {location.hostname==='admin.fracxa.com'?'Autorizada para la publicación':'Autorizada para la publicación de ensayo'}</label>
          <div className="project-photo-actions"><div className="apu-actions"><button type="button" className="admin-secondary" disabled={activeIndex===0} onClick={()=>movePhoto(activeIndex,-1)}>↑ Subir</button><button type="button" className="admin-secondary" disabled={activeIndex===draft.photos.length-1} onClick={()=>movePhoto(activeIndex,1)}>↓ Bajar</button></div><button type="button" className="project-delete-button" onClick={()=>{removePhoto(activePhoto.id);setEditingPhoto('')}}>Retirar de ficha</button></div>
          <p className="portfolio-muted">Retirar una imagen no elimina el archivo de la biblioteca.</p></div>}
          {coverValid&&draft.cover&&library[draft.cover]&&<details className="project-optional"><summary>Comprobar recortes de la portada</summary><div className="project-cover-preview"><figure><img src={library[draft.cover].src} alt="Recorte de escritorio"/><figcaption>Escritorio</figcaption></figure><figure><img src={library[draft.cover].src} alt="Recorte móvil"/><figcaption>Móvil</figcaption></figure></div></details>}
          </>}
        </section>
        <details className="project-optional project-advanced"><summary>Configuración avanzada · opcional</summary>
        <details className="project-optional"><summary>Evolución de la obra · opcional ({draft.stages.length})</summary><p>Registra etapas en el orden que quieras presentar.</p><button type="button" className="admin-secondary" disabled={Boolean(remote&&draft.stages.length>=20)} onClick={()=>patch({stages:[...draft.stages,{id:crypto.randomUUID(),title:'',description:'',photo:''}]})}>+ Agregar etapa</button>{draft.stages.map((s,i)=><fieldset className="apu-resource" key={s.id}><legend>Etapa {i+1}</legend><label>Nombre<input value={s.title} onChange={e=>patch({stages:draft.stages.map(x=>x.id===s.id?{...x,title:e.target.value}:x)})}/></label><label>Descripción<textarea value={s.description} onChange={e=>patch({stages:draft.stages.map(x=>x.id===s.id?{...x,description:e.target.value}:x)})}/></label><label>Imagen asociada<select value={s.photo} onChange={e=>patch({stages:draft.stages.map(x=>x.id===s.id?{...x,photo:e.target.value as MediaId|''}:x)})}><option value="">Sin imagen</option>{approvedOptions()}</select></label><button type="button" className="admin-secondary" onClick={()=>patch({stages:draft.stages.filter(x=>x.id!==s.id)})}>Retirar etapa</button></fieldset>)}</details>
        <details className="project-optional"><summary>Antes y después · opcional</summary><p>Selecciona dos imágenes autorizadas. En ensayo es una comparación ilustrativa.</p><div className="project-form-grid"><label>Antes<select value={draft.before} onChange={e=>patch({before:e.target.value as MediaId|''})}><option value="">Sin imagen</option>{approvedOptions()}</select></label><label>Después<select value={draft.after} onChange={e=>patch({after:e.target.value as MediaId|''})}><option value="">Sin imagen</option>{approvedOptions()}</select></label></div></details>
        </details>
      </div>}
      {step===3&&<div className="project-wizard-fields"><div className="project-preview-card">{draft.cover&&library[draft.cover]?<img src={library[draft.cover].src} alt="Vista previa de portada"/>:<div className="project-preview-empty">Selecciona una portada en Fotografías.</div>}<div><p className="admin-eyebrow">{location.hostname==='admin.fracxa.com'?'Vista previa de ficha':'Ficha de ensayo'}</p><h3>{draft.title||'Proyecto sin nombre'}</h3><p>{[draft.category,draft.service,draft.construction,draft.year].filter(Boolean).join(' · ')}</p>{draft.summary&&<p>{draft.summary}</p>}<small>{draft.photos.filter(p=>p.approved).length} imágenes autorizadas · {draft.stages.filter(x=>x.title.trim()).length} etapas</small></div></div><a className="admin-primary project-open-preview" href={previewUrl} target="_blank" rel="noreferrer" onClick={e=>{if(dirty&&!remote){if(!update(saveProject(row,draft),'Borrador guardado. La versión publicada no cambia.'))e.preventDefault()}else if(dirty){e.preventDefault();void save().then(ok=>{if(ok)window.location.assign(previewUrl)})}}}>Abrir vista previa completa ↗</a><p className="portfolio-muted">{remote?'La vista previa privada muestra el borrador guardado en el servidor.':'La vista previa es un borrador visible únicamente en este navegador. Puedes regresar a cualquier paso para ajustar la información.'}</p></div>}
      {step===4&&<div className="project-wizard-fields"><div className="project-checklist"><div className="admin-panel-head"><h3>Requisitos para publicar</h3><span className={'admin-pill '+(requiredOk?'enabled':'reviewing')}>{checklist.filter(c=>c.ok).length}/{checklist.length} completos</span></div>{checklist.map(c=><div key={c.id} className={c.ok?'done':'pending'}><span aria-hidden="true">{c.ok?'✓':'○'}</span><span>{c.label}</span>{!c.ok&&<button type="button" className="admin-text-button" onClick={()=>go(c.id==='title'||c.id==='year'?0:2)}>Completar</button>}</div>)}</div>
        <div className="project-publish-settings"><h3>Presentación en el portal</h3><label className="project-checkbox"><input type="checkbox" checked={draft.featured} onChange={e=>patch({featured:e.target.checked})}/> Mostrar entre los proyectos destacados</label><label>Orden de presentación <small>Un número menor aparece primero.</small><input type="number" min="1" value={draft.order} onChange={e=>patch({order:Math.max(1,Number(e.target.value)||1)})}/></label><p className="portfolio-muted">El inicio muestra hasta tres destacados. El resto aparece en el catálogo.</p></div>
        <div className="project-publish"><div><strong>{row.published?'Actualizar publicación':'Publicar proyecto'}</strong><p>{remote?(location.hostname==='admin.fracxa.com'?'Publicación directa en el portafolio de www.fracxa.com. No hay revisión por otro usuario.':'Publicación directa en el catálogo privado de ensayo. No hay revisión por otro usuario.'):'Publicación directa en la demo de este navegador. No hay revisión por otro usuario.'}</p></div><button type="button" className="admin-primary" disabled={!requiredOk||(!dirty&&row.editorial==='Publicado')} onClick={publish}>{row.published?'Publicar cambios':remote?(location.hostname==='admin.fracxa.com'?'Publicar proyecto':'Publicar en ensayo'):'Publicar en demo'}</button></div>
        {row.published&&<a href={remote?remoteProjectHref(row.id):projectHref(row.id)} target="_blank" rel="noreferrer">Abrir ficha publicada ↗</a>}
        <details className="project-optional" onToggle={e=>{if(remote&&e.currentTarget.open&&!historyPage)void loadHistory()}}><summary>Historial y administración avanzada</summary>{remote?<>{historyPage?.items.map(v=><div className="apu-history" key={v.id}><span>{v.title||'Sin nombre'} · {v.created_at}</span><button type="button" className="admin-secondary" onClick={()=>recover(v.id)}>Recuperar</button></div>)}{historyPage&&<div className="apu-actions"><button className="admin-secondary" disabled={historyPage.page===1} onClick={()=>loadHistory(historyPage.page-1)}>← Anterior</button><button className="admin-secondary" disabled={!historyPage.hasMore} onClick={()=>loadHistory(historyPage.page+1)}>Siguiente →</button></div>}</>:row.history.length>0?row.history.map((p,i)=><div className="apu-history" key={i}><span>{p.title} · versión previa {i+1}</span><button type="button" className="admin-secondary" onClick={()=>{if(!dirty||window.confirm('¿Descartar cambios sin guardar?')){setDraft(structuredClone(p));setMessage('Versión anterior recuperada como borrador sin guardar.')}}}>Recuperar</button></div>):<p>No existen versiones previas.</p>}<div className="apu-actions">{row.published&&<button type="button" className="admin-secondary" disabled={dirty} onClick={()=>changePublication('withdraw')}>Retirar publicación</button>}<button type="button" className="admin-secondary" disabled={dirty||row.editorial==='Archivado'||Boolean(remote&&row.published)} onClick={()=>{if(window.confirm('¿Archivar este proyecto y retirarlo del catálogo?'))void changePublication('archive')}}>Archivar</button></div></details>
      </div>}
      <p className="project-save-status" role="status">{busy?'Guardando o consultando el servidor…':message|| (dirty?'Cambios sin guardar. Se guardan como borrador al cambiar de paso.':remote?'Cambios guardados en el servidor.':'Cambios guardados en este navegador.')}</p>
      <div className="project-wizard-footer"><button type="button" className="admin-secondary" disabled={step===0} onClick={()=>go(step-1)}>← Anterior</button><button type="button" className="admin-secondary" disabled={!dirty} onClick={save}>Guardar borrador</button>{step<4&&<button type="button" className="admin-primary" onClick={()=>go(step+1)}>Siguiente →</button>}</div>
    </fieldset></section>:<section className="admin-panel"><h2>Empieza tu portafolio</h2><p>Crea el primer proyecto para abrir el asistente.</p><button type="button" className="admin-primary" disabled={busy} onClick={create}>Crear proyecto</button></section>}
    </div>
  </div>
}

