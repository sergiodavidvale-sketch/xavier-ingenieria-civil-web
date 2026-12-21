import assert from 'node:assert/strict'
import { test } from 'node:test'
import { attachPhotos, mergeCatalogOptions, readCatalogs, writeCatalogs, catalogStorageKey, initialProjects, createProject, featuredProjects, publicProjects, saveProject, publishProject, retireProject, photo, canPublish, publicationChecklist, projectHref, readProjects, storageKey } from '../src/projectDemo.ts'

test('only three published provisional projects, ordered independently of drafts',()=>{
 assert.equal(publicProjects(initialProjects).length,3)
 assert.deepEqual(featuredProjects(initialProjects).map(r=>r.project.title),['Nave industrial','Remodelación','Reconstrucción y remodelación'])
 const updated=saveProject(initialProjects[0],{...initialProjects[0].draft,title:'Otro título',featured:false})
 assert.equal(publicProjects([updated])[0].project.title,'Nave industrial')
 assert.equal(featuredProjects([updated]).length,1)
})
test('new, validation, direct publication by sole administrator, retire, version history',()=>{
 const r=createProject('demo-test')
 assert.equal(canPublish(r.draft),false)
 assert.equal(publicProjects([r]).length,0)
 const draft={...r.draft,title:'Ejemplo',cover:'nave',photos:[photo('nave')],featured:true,order:1}
 const saved=saveProject(r,draft)
 assert.equal(canPublish(saved.draft),true)
 const published=publishProject(saved)
 assert.equal(publicProjects([published])[0].project.title,'Ejemplo')
 const retired=retireProject(published,true)
 assert.equal(publicProjects([retired]).length,0)
 assert.equal(retired.history[0].title,'Ejemplo')
})
test('unapproved photo cannot serve as cover or appear in public collections',()=>{
 const r=initialProjects[0]
 const bad=saveProject(r,{...r.draft,photos:r.draft.photos.map(p=>({...p,approved:false}))})
 assert.equal(canPublish(bad.draft),false)
 const draft={...r.draft,photos:r.draft.photos.map(p=>p.id==='nave'?p:{...p,approved:false})}
 const result=publishProject(saveProject(r,draft))
 assert.deepEqual(result.published.photos.map(p=>p.id),['nave'])
 assert.equal(result.published.before,'')
 assert.equal(result.published.after,'')
 assert.equal(result.published.stages[0].photo,'')
})
test('routes share one static entry and percent encode identifier',()=>{
 assert.equal(projectHref('demo a'),'/proyectos/?proyecto=demo+a')
 assert.equal(projectHref('demo',true),'/proyectos/?proyecto=demo&vista=borrador')
})


test('checklist permits optional fields, rejects invalid year, missing local media and empty approved alt',()=>{
 const p=initialProjects[0].draft
 assert.ok(publicationChecklist(p).every(x=>x.ok))
 assert.equal(canPublish({...p,year:'2200'}),false)
 assert.equal(canPublish({...p,year:'2026'}),true)
 const missing={...p,cover:'local-test',photos:[{...photo('local-test'),alt:'Vista local de prueba'}]}
 assert.equal(canPublish(missing,id=>id!=='local-test'),false)
 assert.equal(canPublish({...missing,photos:[{...photo('local-test'),alt:''}]}),false)
 assert.equal(canPublish(missing),true)
})
test('legacy review state is loaded as draft without affecting published content',()=>{
 const prior=initialProjects[0]
 const local={...prior,editorial:'En revisión',draft:{...prior.draft,title:'Cambio no publicado'}}
 const original=globalThis.localStorage
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>key===storageKey?JSON.stringify([local]):null}})
 try{
  const loaded=readProjects()[0]
  assert.equal(loaded.editorial,'Borrador')
  assert.equal(loaded.draft.title,'Cambio no publicado')
  assert.equal(loaded.published.title,'Nave industrial')
 }finally{Object.defineProperty(globalThis,'localStorage',{configurable:true,value:original})}
})


test('attach multiple photos without duplicates or replacing an existing cover',()=>{
 const p=initialProjects[0].draft
 const next=attachPhotos(p,[photo('nave'),photo('calle'),photo('topografia'),photo('calle')])
 assert.deepEqual(next.photos.map(p=>p.id),['nave','plano','modelo','calle','topografia'])
 assert.equal(next.cover,'nave')
 assert.deepEqual(next.photos[0],p.photos[0])
 const empty=createProject('new').draft
 assert.equal(attachPhotos(empty,[{...photo('plano'),approved:false},photo('modelo')]).cover,'modelo')
})
test('catalogues reuse custom options and avoid case-insensitive duplicates',()=>{
 assert.deepEqual(mergeCatalogOptions(['Industrial'],[' industrial ','Obra civil','obra civil']),['Industrial','Obra civil'])
 const original=globalThis.localStorage
 const memory=new Map()
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:key=>memory.get(key)||null,setItem:(key,value)=>memory.set(key,value)}})
 try{
  const defaults=readCatalogs()
  assert.ok(defaults.category.includes('Industrial'))
  assert.ok(writeCatalogs({category:[...defaults.category,'Obra civil'],service:[...defaults.service,'Topografía']}))
  assert.ok(memory.has(catalogStorageKey))
  assert.ok(readCatalogs().category.includes('Obra civil'))
  assert.ok(readCatalogs().service.includes('Topografía'))
  assert.equal(memory.has(storageKey),false)
 }finally{Object.defineProperty(globalThis,'localStorage',{configurable:true,value:original})}
})
