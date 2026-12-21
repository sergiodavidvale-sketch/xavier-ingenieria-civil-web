import {id,ref,string,project,empty,publishable,reject} from './validation.mjs'
export const stmt=(db,sql,...args)=>db.prepare(sql).bind(...args)
export const one=(db,sql,...args)=>stmt(db,sql,...args).first()
export const all=async(db,sql,...args)=>(await stmt(db,sql,...args).all()).results
export const run=(db,sql,...args)=>stmt(db,sql,...args).run()
const audit=(db,action,entity)=>stmt(db,'INSERT INTO portfolio_audit(id,action,entity_id) VALUES(?,?,?)',id(),action,entity)
const columns='id,project_id,title,category,service,construction,year,summary,story,scope,featured,sort_order,cover_media_id,before_media_id,after_media_id'
const values=(v,pid,p)=>[v,pid,p.title,p.category,p.service,p.construction,p.year,p.summary,p.story,p.scope,+p.featured,p.order,p.cover||null,p.before||null,p.after||null]
const placeholders=Array(15).fill('?').join(',')
const versionStmt=(db,v,pid,p,expected)=>expected?
  stmt(db,'INSERT INTO project_versions('+columns+') SELECT '+placeholders+' WHERE EXISTS(SELECT 1 FROM project_heads WHERE project_id=? AND draft_version_id=? AND archived=0)',...values(v,pid,p),pid,expected):
  stmt(db,'INSERT INTO project_versions('+columns+') VALUES('+placeholders+')',...values(v,pid,p))
function versionChildren(db,v,p){
  const statements=[]
  const rows=[['version_photos',p.photos.map((x,i)=>[v,x.id,i,x.alt,x.caption,+x.approved])],['version_stages',p.stages.map((x,i)=>[v,x.id,i,x.title,x.description,x.photo||null])]]
  for(const [table,items] of rows)for(let i=0;i<items.length;i+=15){
    const chunk=items.slice(i,i+15)
    statements.push(stmt(db,'INSERT INTO '+table+' VALUES '+chunk.map(()=>'(?,?,?,?,?,?)').join(','),...chunk.flat()))
  }
  return statements
}
const basic=v=>({title:v.title,category:v.category,service:v.service,construction:v.construction,year:v.year,summary:v.summary,story:v.story,scope:v.scope,featured:!!v.featured,order:v.sort_order,cover:v.cover_media_id||'',before:v.before_media_id||'',after:v.after_media_id||''})
export async function readVersion(db,v,publicOnly=false){
  const photos=(await all(db,'SELECT media_id,alt,caption,approved FROM version_photos WHERE version_id=? '+(publicOnly?'AND approved=1 ':'')+'ORDER BY position',v.id)).map(x=>({id:x.media_id,alt:x.alt,caption:x.caption,approved:!!x.approved}))
  const stages=(await all(db,'SELECT stage_id,title,description,media_id FROM version_stages WHERE version_id=? ORDER BY position',v.id)).map(x=>({id:x.stage_id,title:x.title,description:x.description,photo:x.media_id||''}))
  const p={...basic(v),photos,stages}
  if(publicOnly){
    const allowed=new Set(photos.map(x=>x.id))
    for(const field of ['cover','before','after'])if(!allowed.has(p[field]))p[field]=''
    p.stages=p.stages.filter(x=>x.title).map(x=>({...x,photo:allowed.has(x.photo)?x.photo:''}))
  }
  return p
}
function paging(url){const n=Number(url.searchParams.get('page')||1);if(!Number.isSafeInteger(n)||n<1||n>10000)reject(400,'Página inválida');return {page:n,offset:(n-1)*20}}
export {paging}
const head=async(db,pid)=>{
  ref(pid)
  const h=await one(db,'SELECT p.id,p.slug,h.draft_version_id,h.published_version_id,h.archived FROM projects p JOIN project_heads h ON h.project_id=p.id WHERE p.id=?',pid)
  if(!h)reject(404,'Proyecto no encontrado')
  return h
}
const editorial=h=>h.archived?'Archivado':h.published_version_id===h.draft_version_id?'Publicado':'Borrador'
export async function listProjects(db,url,publicOnly){
  const {page,offset}=paging(url)
  if(publicOnly){
    const rows=await all(db,`SELECT p.id,p.slug,v.title,v.category,v.service,v.construction,v.year,v.summary,v.featured,v.sort_order,v.cover_media_id
    FROM projects p JOIN project_heads h ON p.id=h.project_id JOIN project_versions v ON v.id=h.published_version_id
    WHERE h.archived=0 ORDER BY v.sort_order,p.id LIMIT 21 OFFSET ?`,offset)
    return {page,hasMore:rows.length>20,items:rows.slice(0,20).map(v=>({id:v.id,slug:v.slug,project:{title:v.title,category:v.category,service:v.service,construction:v.construction,year:v.year,summary:v.summary,featured:!!v.featured,order:v.sort_order,cover:v.cover_media_id}}))}
  }
  const rows=await all(db,`SELECT p.id,p.slug,h.draft_version_id,h.published_version_id,h.archived,v.title,v.featured,v.sort_order,v.cover_media_id
   FROM projects p JOIN project_heads h ON p.id=h.project_id JOIN project_versions v ON v.id=h.draft_version_id ORDER BY v.sort_order,p.id LIMIT 21 OFFSET ?`,offset)
  return {page,hasMore:rows.length>20,items:rows.slice(0,20).map(r=>({id:r.id,slug:r.slug,draftRevision:r.draft_version_id,publishedRevision:r.published_version_id,editorial:editorial(r),title:r.title,cover:r.cover_media_id||'',featured:!!r.featured,order:r.sort_order}))}
}
export async function detail(db,pid,publicOnly){
  if(publicOnly){
    ref(pid)
    const v=await one(db,'SELECT v.*,p.slug FROM projects p JOIN project_heads h ON p.id=h.project_id JOIN project_versions v ON v.id=h.published_version_id WHERE p.id=? AND h.archived=0',pid)
    if(!v)reject(404,'Proyecto no encontrado')
    return {id:pid,slug:v.slug,project:await readVersion(db,v,true)}
  }
  const h=await head(db,pid)
  const v=await one(db,'SELECT * FROM project_versions WHERE id=?',h.draft_version_id)
  const published=h.published_version_id?await one(db,'SELECT * FROM project_versions WHERE id=?',h.published_version_id):null
  return {id:pid,slug:h.slug,editorial:editorial(h),draftRevision:h.draft_version_id,publishedRevision:h.published_version_id,draft:await readVersion(db,v),published:published?await readVersion(db,published,true):null}
}
export async function createProject(db,input){
  const pid=id(), v=id(), slug=input.slug===undefined?'proyecto-'+pid:string(input.slug,100,'slug')
  if(!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug))reject(400,'Slug inválido')
  if(await one(db,'SELECT id FROM projects WHERE slug=? COLLATE NOCASE',slug))reject(409,'Slug en uso')
  await db.batch([stmt(db,'INSERT INTO projects(id,slug) VALUES(?,?)',pid,slug),versionStmt(db,v,pid,empty()),stmt(db,'INSERT INTO project_heads(project_id,draft_version_id) VALUES(?,?)',pid,v),audit(db,'project_create',pid)])
  return detail(db,pid,false)
}
export async function saveDraft(db,pid,input){
  const h=await head(db,pid), expected=ref(input.expectedRevision),p=project(input.project)
  if(h.archived||h.draft_version_id!==expected)reject(409,'Borrador cambiado o archivado. Recarga la ficha.')
  if(p.photos.length){
    const media=await one(db,"SELECT COUNT(*) AS n FROM media_assets WHERE state='ready' AND id IN ("+p.photos.map(()=>'?').join(',')+")",...p.photos.map(x=>x.id))
    if(media.n!==p.photos.length)reject(409,'Una fotografía ya no está disponible')
  }
  const v=id()
  // Stale write: conditional version insert followed by mandatory FK update aborts the batch.
  // Media-state triggers reject references after deletion claims, even in concurrent requests.
  try{
    await db.batch([versionStmt(db,v,pid,p,expected),...versionChildren(db,v,p),
      stmt(db,'UPDATE project_heads SET draft_version_id=? WHERE project_id=?',v,pid),audit(db,'draft_save',pid)])
  }catch{reject(409,'El borrador no pudo guardarse; recarga y verifica las fotografías.')}
  return detail(db,pid,false)
}
export async function history(db,pid,url){
  await head(db,pid);const {page,offset}=paging(url)
  const r=await all(db,'SELECT id,title,created_at FROM project_versions WHERE project_id=? ORDER BY rowid DESC LIMIT 21 OFFSET ?',pid,offset)
  return {page,hasMore:r.length>20,items:r.slice(0,20)}
}
export async function historicVersion(db,pid,vid){
  await head(db,pid);ref(vid);const v=await one(db,'SELECT * FROM project_versions WHERE id=? AND project_id=?',vid,pid)
  if(!v)reject(404,'Versión no encontrada')
  return {revision:vid,project:await readVersion(db,v)}
}
export async function transition(db,pid,action,input) {
  const h=await head(db,pid),expected=ref(input.expectedRevision)
  if(h.draft_version_id!==expected||h.archived)reject(409,'Borrador cambiado o archivado')
  // Compare both pointers to prevent stale publish/withdraw across tabs.
  if(input.expectedPublishedRevision!==h.published_version_id)reject(409,'Publicación cambiada. Recarga la ficha.')
  let pub=null,archived=0
  if(action==='publish'){
    const v=await one(db,'SELECT * FROM project_versions WHERE id=?',expected)
    const p=await readVersion(db,v)
    if(!publishable(p))reject(422,'Completa nombre, portada autorizada y textos alternativos')
    pub=expected
  } else if(action==='archive'){
    if(h.published_version_id)reject(409,'Retira la publicación antes de archivar')
    archived=1
  }
  const result=await db.batch([
    stmt(db,'UPDATE project_heads SET published_version_id=?,archived=? WHERE project_id=? AND draft_version_id=? AND published_version_id IS ? AND archived=0',pub,archived,pid,expected,h.published_version_id),
    stmt(db,'INSERT INTO portfolio_audit(id,action,entity_id) SELECT ?,?,? WHERE changes()=1',id(),action,pid)
  ])
  if(!result[0].meta.changes)reject(409,'Proyecto cambiado. Recarga la ficha.')
  return detail(db,pid,false)
}
const defaults={category:['Industrial','Residencial','Comercial','Infraestructura'],service:['Proyectos','Supervisión','Construcción','Remodelación']}
export async function taxonomy(db,input){
  if(input){
    const {kind}=input
    if(!Object.hasOwn(defaults,kind))reject(400,'Tipo de catálogo inválido')
    const label=string(input.label,80,'label');if(!label)reject(400,'Nombre vacío')
    await run(db,'INSERT OR IGNORE INTO taxonomy_options(kind,label,normalized_label) VALUES(?,?,?)',kind,label,label.toLocaleLowerCase('es'))
  }
  const rows=await all(db,'SELECT kind,label FROM taxonomy_options ORDER BY label')
  const result=structuredClone(defaults)
  for(const r of rows)if(!result[r.kind].some(x=>x.toLocaleLowerCase('es')===r.label.toLocaleLowerCase('es')))result[r.kind].push(r.label)
  return result
}
