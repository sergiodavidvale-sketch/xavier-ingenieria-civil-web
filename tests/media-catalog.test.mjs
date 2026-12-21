import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initialProjects, createProject, photo, readProjectsForDeletion, storageKey } from '../src/projectDemo.ts'
import { classifyMedia, filterMedia, mediaClassification, mediaPage, mediaDeletionPlan, deleteMediaRecords, projectFilter, readMediaCatalog, writeMediaCatalog, pageSize } from '../src/mediaCatalog.ts'

const built={id:'nave',name:'Nave',local:false}
const unused={id:'local-unused',name:'Imagen de prueba',local:true}
const used={id:'local-used',name:'Fachada',local:true}
const records=[...initialProjects, {...createProject('other'),draft:{...createProject('other').draft,photos:[photo(used.id)]}}]
test('legacy images get inferred project classification without duplicated assets',()=>{
 assert.deepEqual(mediaClassification(built,{},records),{projects:['nave-industrial-01'],general:true})
 assert.deepEqual(mediaClassification(used,{},records),{projects:['other'],general:false})
 assert.deepEqual(filterMedia([built,used,unused],{},records,projectFilter('other'),'').map(x=>x.id),[used.id])
 assert.deepEqual(filterMedia([built,used,unused],{},records,'unassigned','').map(x=>x.id),[unused.id])
})
test('classification adds projects, reassigns manual labels and preserves actual references',()=>{
 const first=classifyMedia({},[unused],projectFilter('other'),true)
 const second=classifyMedia(first,[unused],projectFilter('nave-industrial-01'),false)
 assert.deepEqual(second[unused.id].projects,['other','nave-industrial-01'])
 const changed=classifyMedia(second,[unused],'general',true)
 assert.deepEqual(changed[unused.id],{projects:[],general:true})
 assert.deepEqual(mediaClassification(used,classifyMedia({},[used],'unassigned',true),records).projects,['other'])
 assert.deepEqual(filterMedia([built,used,unused],second,records,projectFilter('other'),'imagen').map(i=>i.id),[unused.id])
})
test('pagination clamps page and renders at most eight items',()=>{
 const list=Array.from({length:19},(_,i)=>i)
 assert.equal(mediaPage(list,0).items.length,pageSize)
 assert.equal(mediaPage(list,1).items.length,8)
 assert.deepEqual(mediaPage(list,99),{items:[16,17,18],index:2,pages:3,total:19})
 assert.deepEqual(mediaPage([],9),{items:[],index:0,pages:1,total:0})
})
test('deletion protects builtins, draft, published snapshots, history and stage-only references',()=>{
 const published={id:'local-pub',name:'Publicada',local:true}
 const historical={id:'local-history',name:'Historial',local:true}
 const stage={id:'local-stage',name:'Etapa',local:true}
 const r=createProject('protection')
 const rows=[...records,{...r,draft:{...r.draft,stages:[{id:'s',title:'e',description:'',photo:stage.id}]},published:{...r.draft,cover:published.id},history:[{...r.draft,after:historical.id}]}]
 const items=[built,used,unused,published,historical,stage]
 const plan=mediaDeletionPlan(items,rows,items.map(i=>i.id))
 assert.deepEqual(plan.removable.map(i=>i.id),[unused.id])
 assert.equal(plan.protected.length,5)
 let saved
 const result=deleteMediaRecords(items,rows,items.map(i=>i.id),remaining=>{saved=remaining;return true})
 assert.deepEqual(result,{removed:[unused.id],blocked:5})
 assert.deepEqual(saved.map(i=>i.id),[used.id,published.id,historical.id,stage.id])
 assert.deepEqual(deleteMediaRecords(items,rows,[unused.id],()=>false).removed,[])
 assert.deepEqual(deleteMediaRecords(items,null,[unused.id],()=>{throw Error('must not write')}).removed,[])
})
test('catalogue persists and malformed project storage blocks deletion',()=>{
 const original=globalThis.localStorage
 const memory=new Map()
 Object.defineProperty(globalThis,'localStorage',{configurable:true,value:{getItem:k=>memory.get(k)??null,setItem:(k,v)=>memory.set(k,v)}})
 try{
  assert.equal(readProjectsForDeletion().length,3)
  const catalogue=classifyMedia({},[unused],projectFilter('other'),true)
  assert.ok(writeMediaCatalog(catalogue))
  assert.deepEqual(readMediaCatalog(),catalogue)
  memory.set(storageKey,'not json')
  assert.equal(readProjectsForDeletion(),null)
  memory.set(storageKey,JSON.stringify([{id:'bad',draft:{},published:null,history:[]}]))
  assert.equal(readProjectsForDeletion(),null)
  memory.set(storageKey,JSON.stringify(records))
  assert.equal(readProjectsForDeletion().length,records.length)
 }finally{Object.defineProperty(globalThis,'localStorage',{configurable:true,value:original})}
})
