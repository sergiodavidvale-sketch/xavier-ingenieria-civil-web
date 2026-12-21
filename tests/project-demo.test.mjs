import assert from 'node:assert/strict'
import { test } from 'node:test'
import { initialProjects, createProject, featuredProjects, publicProjects, saveProject, publishProject, retireProject, photo, canPublish, projectHref } from '../src/projectDemo.ts'

test('only three published provisional projects, ordered independently of drafts',()=>{
 assert.equal(publicProjects(initialProjects).length,3)
 assert.deepEqual(featuredProjects(initialProjects).map(r=>r.project.title),['Nave industrial','Remodelación','Reconstrucción y remodelación'])
 const updated=saveProject(initialProjects[0],{...initialProjects[0].draft,title:'Otro título',featured:false})
 assert.equal(publicProjects([updated])[0].project.title,'Nave industrial')
 assert.equal(featuredProjects([updated]).length,1)
})
test('new, validation, review, publish, retire, version history',()=>{
 const r=createProject('demo-test')
 assert.equal(canPublish(r.draft),false)
 assert.equal(publicProjects([r]).length,0)
 const draft={...r.draft,title:'Ejemplo',cover:'nave',photos:[photo('nave')],featured:true,order:1}
 const saved=saveProject(r,draft)
 assert.equal(canPublish(saved.draft),true)
 assert.equal(publishProject(saved),saved)
 const published=publishProject({...saved,editorial:'En revisión'})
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
 const result=publishProject({...r,draft,editorial:'En revisión'})
 assert.deepEqual(result.published.photos.map(p=>p.id),['nave'])
 assert.equal(result.published.before,'')
 assert.equal(result.published.after,'')
 assert.equal(result.published.stages[0].photo,'')
})
test('routes share one static entry and percent encode identifier',()=>{
 assert.equal(projectHref('demo a'),'/proyectos/?proyecto=demo+a')
 assert.equal(projectHref('demo',true),'/proyectos/?proyecto=demo&vista=borrador')
})
