import {id,ref,string,classifications,bounded,reject} from './validation.mjs'
import {validImage,serverDerivatives} from './images.mjs'
import {stmt,one,all,run,paging} from './projects.mjs'
const variants=['original','display','thumbnail']
const objectKey=(media,variant)=>'portfolio/'+media+'/'+variant
const maxQuota=500000000
const activeLink="SELECT 1 FROM version_photos vp JOIN project_heads h ON (vp.version_id=h.draft_version_id OR vp.version_id=h.published_version_id) WHERE vp.media_id=m.id AND h.archived=0"
const quota=env=>{const n=Number(env.MEDIA_LIMIT_BYTES||maxQuota);return Number.isSafeInteger(n)&&n>0&&n<=maxQuota?n:maxQuota}
const usedSQL="(SELECT COALESCE(SUM(bytes),0) FROM media_objects)+(SELECT COALESCE(SUM(bytes),0) FROM media_upload_reservations)"
export async function usage(env){const occupied=(await one(env.DB,'SELECT '+usedSQL+' AS occupied')).occupied;return {occupied,limit:quota(env)}}
async function assertProjects(db,ids){for(const pid of ids){if(!await one(db,'SELECT id FROM projects WHERE id=?',pid))reject(400,'Proyecto de clasificación inexistente')}}
const classifyStatements=(db,mid,c)=>[stmt(db,'UPDATE media_assets SET general=? WHERE id=?',+c.general,mid),stmt(db,'DELETE FROM media_classifications WHERE media_id=?',mid),...c.projectIds.map(pid=>stmt(db,'INSERT INTO media_classifications VALUES(?,?)',mid,pid))]
export async function listMedia(db,url){
  const {page,offset}=paging(url),folder=url.searchParams.get('folder')||'all'
  let condition='',args=[]
  if(folder==='general')condition=' AND m.general=1'
  else if(folder==='unassigned')condition=' AND m.general=0 AND NOT EXISTS(SELECT 1 FROM media_classifications c WHERE c.media_id=m.id) AND NOT EXISTS('+activeLink+')'
  else if(folder!=='all'){ref(folder);condition=' AND (EXISTS(SELECT 1 FROM media_classifications c WHERE c.media_id=m.id AND c.project_id=?) OR EXISTS('+activeLink+' AND h.project_id=?))';args=[folder,folder]}
  const search=string(url.searchParams.get('search')||'',120,'search')
  if(search){condition+=' AND instr(lower(m.name),lower(?))>0';args.push(search)}
  const rows=await all(db,`SELECT m.id,m.name,m.general,m.state,m.created_at,
   EXISTS(SELECT 1 FROM project_versions v WHERE m.id IN (v.cover_media_id,v.before_media_id,v.after_media_id))
   OR EXISTS(SELECT 1 FROM version_photos p WHERE p.media_id=m.id)
   OR EXISTS(SELECT 1 FROM version_stages s WHERE s.media_id=m.id) AS referenced
   FROM media_assets m WHERE m.state<>'pending'`+condition+' ORDER BY m.created_at DESC,m.id LIMIT 21 OFFSET ?',...args,offset)
  const items=rows.slice(0,20)
  return {page,hasMore:rows.length>20,items:await mediaDTO(db,items)}
}
async function mediaDTO(db,items){
  const ids=items.map(m=>m.id), placeholders=ids.map(()=>'?').join(',')
  const classes=ids.length?await all(db,'SELECT media_id,project_id FROM media_classifications WHERE media_id IN ('+placeholders+')',...ids):[]
  const links=ids.length?await all(db,'SELECT DISTINCT vp.media_id,h.project_id FROM version_photos vp JOIN project_heads h ON (vp.version_id=h.draft_version_id OR vp.version_id=h.published_version_id) WHERE h.archived=0 AND vp.media_id IN ('+placeholders+')',...ids):[]
  return items.map(m=>({id:m.id,name:m.name,general:!!m.general,projectIds:classes.filter(c=>c.media_id===m.id).map(c=>c.project_id),linkedProjectIds:links.filter(c=>c.media_id===m.id).map(c=>c.project_id),referenced:!!m.referenced,state:m.state,thumbnail:'/api/admin/media/'+m.id+'/thumbnail',display:'/api/admin/media/'+m.id+'/display'}))
}
export async function lookupMedia(db,url){
  const ids=(url.searchParams.get('ids')||'').split(',')
  if(ids.length>40||!ids.length)reject(400,'Límite de fotografías')
  ids.forEach(x=>ref(x))
  const items=await all(db,`SELECT m.id,m.name,m.general,m.state,1 AS referenced FROM media_assets m WHERE m.state='ready' AND m.id IN (`+ids.map(()=>'?').join(',')+')',...ids)
  return {items:await mediaDTO(db,items)}
}
export async function upload(env,request){
  const db=env.DB
  if(!request.headers.get('content-type')?.startsWith('multipart/form-data;'))reject(415,'Se requiere multipart/form-data')
  const production=env.ENVIRONMENT==='production'
  const inputVariants=production?['original']:variants
  const raw=await bounded(request,production?10100000:10900000)
  let form
  try{form=await new Response(raw,{headers:{'content-type':request.headers.get('content-type')}}).formData()}catch{reject(400,'Formulario inválido')}
  for(const field of ['name','classification',...inputVariants])if(form.getAll(field).length!==1)reject(400,'Campo de carga faltante o duplicado')
  const name=string(form.get('name'),180,'name');if(!name)reject(400,'Nombre vacío')
  let c;try{c=classifications(JSON.parse(form.get('classification')))}catch{reject(400,'Clasificación inválida')}
  await assertProjects(db,c.projectIds)
  const objects=[]
  for(const variant of inputVariants){
    const f=form.get(variant)
    if(!(f instanceof Blob))reject(400,'Archivo faltante: '+variant)
    const bytes=new Uint8Array(await f.arrayBuffer())
    if(!validImage(bytes,f.type,variant))reject(422,'Imagen inválida o excede límites: '+variant)
    objects.push({variant,bytes,mime:f.type})
  }
  if(production){
    // Transcode before reserving storage or writing to R2/D1.
    try{objects.push(...await serverDerivatives(env.IMAGES,objects[0].bytes))}
    catch{reject(422,'No se pudo validar y transformar la imagen original')}
  }
  const total=objects.reduce((n,x)=>n+x.bytes.length,0),mid=id()
  // One statement reserves capacity atomically. Expiration is bookkeeping only;
  // no release until all corresponding R2 objects are known removed or committed.
  const reservation=await run(db,`INSERT INTO media_upload_reservations(id,bytes,expires_at) SELECT ?,?,datetime('now','+1 hour') WHERE `+usedSQL+'+?<=?',mid,total,total,quota(env))
  if(!reservation.meta.changes)reject(413,'Límite de almacenamiento alcanzado')
  try{
    await run(db,'INSERT INTO media_assets(id,name,general) VALUES(?,?,?)',mid,name,+c.general)
    for(const o of objects)await env.MEDIA.put(objectKey(mid,o.variant),o.bytes,{httpMetadata:{contentType:o.mime}})
    await db.batch([
      ...objects.map(o=>stmt(db,'INSERT INTO media_objects VALUES(?,?,?,?,?)',mid,o.variant,objectKey(mid,o.variant),o.mime,o.bytes.length)),
      ...classifyStatements(db,mid,c),
      stmt(db,"UPDATE media_assets SET state='ready' WHERE id=?",mid),
      stmt(db,'DELETE FROM media_upload_reservations WHERE id=?',mid),
      stmt(db,'INSERT INTO portfolio_audit(id,action,entity_id) VALUES(?,?,?)',id(),'media_upload',mid)
    ])
  }catch{
    // A timeout may have committed the batch. Never remove objects if state is ready,
    // or if state cannot be read. Retain reservation when uncertain/failing cleanup.
    try{
      const state=await one(db,'SELECT state FROM media_assets WHERE id=?',mid)
      if(state?.state==='ready')return {id:mid,name,state:'ready'}
      await env.MEDIA.delete(variants.map(v=>objectKey(mid,v)))
      if((await Promise.all(variants.map(v=>env.MEDIA.head(objectKey(mid,v))))).some(Boolean))throw Error('cleanup')
      await db.batch([stmt(db,"DELETE FROM media_assets WHERE id=? AND state='pending'",mid),stmt(db,'DELETE FROM media_upload_reservations WHERE id=?',mid)])
    }catch{/* fail closed: reservation remains for reconciliation */}
    reject(503,'Carga incompleta; no se publicó la imagen')
  }
  return {id:mid,name,state:'ready'}
}
export async function classify(env,mid,input){
  ref(mid);const c=classifications(input);await assertProjects(env.DB,c.projectIds)
  if(!await one(env.DB,"SELECT id FROM media_assets WHERE id=? AND state='ready'",mid))reject(404,'Imagen no disponible')
  await env.DB.batch(classifyStatements(env.DB,mid,c))
  return {id:mid,...c}
}
export async function removeMedia(env,mid,input){
  ref(mid);if(input.confirm!==true)reject(400,'Confirma la eliminación definitiva')
  const db=env.DB,asset=await one(db,'SELECT state FROM media_assets WHERE id=?',mid)
  if(!asset||asset.state==='pending')reject(404,'Imagen no disponible')
  // The trigger atomically prevents a claim if any draft, publication or history refers to it.
  try{if(asset.state==='ready')await run(db,"UPDATE media_assets SET state='deleting' WHERE id=? AND state='ready'",mid)}
  catch{reject(409,'Imagen utilizada por un borrador, publicación o historial')}
  const rows=await all(db,'SELECT object_key FROM media_objects WHERE media_id=?',mid)
  try{
    if(rows.length){await env.MEDIA.delete(rows.map(x=>x.object_key));if((await Promise.all(rows.map(x=>env.MEDIA.head(x.object_key)))).some(Boolean))throw Error('cleanup')}
    await db.batch([stmt(db,'DELETE FROM media_objects WHERE media_id=?',mid),stmt(db,"DELETE FROM media_assets WHERE id=? AND state='deleting'",mid),stmt(db,'INSERT INTO portfolio_audit(id,action,entity_id) VALUES(?,?,?)',id(),'media_delete',mid)])
  }catch{reject(503,'Eliminación pendiente; conserva el registro y reintenta')}
  return {id:mid,deleted:true}
}
export async function serveMedia(env,mid,variant,publicOnly){
  ref(mid)
  if(!variants.includes(variant)||publicOnly&&variant==='original')reject(404,'Imagen no encontrada')
  const db=env.DB
  const row=await one(db,`SELECT o.object_key,o.mime,o.bytes FROM media_objects o JOIN media_assets m ON m.id=o.media_id WHERE m.id=? AND o.variant=? AND m.state='ready'`+
    (publicOnly?` AND EXISTS(SELECT 1 FROM version_photos vp JOIN project_heads h ON h.published_version_id=vp.version_id WHERE vp.media_id=m.id AND vp.approved=1 AND h.archived=0)`:''),mid,variant)
  if(!row)reject(404,'Imagen no encontrada')
  const o=await env.MEDIA.get(row.object_key)
  if(!o)reject(404,'Imagen no encontrada')
  return new Response(o.body,{headers:{'Content-Type':row.mime,'Content-Length':String(row.bytes),'Content-Disposition':variant==='original'?'attachment':'inline'}})
}
