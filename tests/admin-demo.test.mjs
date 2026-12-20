import assert from 'node:assert/strict'
import { test } from 'node:test'
import { adopted, calculateApu, initialConcepts, initialServices, revise, saveDraft, sendReview, approve, restore, evaluateAdminDemo, newConcept } from '../src/adminDemo.ts'
const s = initialServices[0], c = initialConcepts[0]
const estimate = (concepts, option='O-2') => evaluateAdminDemo(s, concepts, 100, {'Q-1':option})
test('synthetic APU and scope totals', () => {
  assert.equal(calculateApu(c.draft).price,126.5)
  assert.equal(estimate(initialConcepts,'O-1').total,12650)
  assert.equal(estimate(initialConcepts).total,17270)
})
test('empty adjustment inherits; explicit zero overrides; reference stays intact', () => {
  const v = {reference:100,proposal:'50',adjustment:''}
  assert.equal(adopted(v),50)
  assert.equal(adopted({...v,adjustment:'0'}),0)
  assert.equal(adopted(v,60),60)
  assert.equal(v.reference,100)
})
test('draft and review do not affect published estimate; approval and recovery versioned', () => {
  const draft = revise(c,{resources:c.draft.resources.map((r,i)=>i===0?{...r,cost:{...r.cost,adjustment:'60'}}:r)})
  const list = next => [next,...initialConcepts.slice(1)]
  assert.equal(calculateApu(draft.draft).price,139.7)
  assert.equal(estimate(list(draft)).total,17270)
  assert.equal(sendReview(draft).phase,'borrador')
  assert.equal(approve(draft,'test','2026-12-20').published.number,1)
  const review=sendReview(saveDraft(draft))
  assert.equal(review.phase,'revisión')
  assert.equal(estimate(list(review)).total,17270)
  assert.equal(approve(review,'','2026-12-20').published.number,1)
  const accepted=approve(review,'Cambio de material','2026-12-20')
  assert.equal(accepted.published.number,2)
  assert.equal(estimate(list(accepted)).total,18590)
  assert.equal(accepted.history[0].apu.resources[0].cost.reference,50)
  const recovered=restore(accepted,1)
  assert.equal(calculateApu(recovered.draft).price,126.5)
  assert.equal(estimate(list(recovered)).total,18590)
  assert.equal(recovered.phase,'borrador')
})
test('linked consumption and yield recalculate; invalid yield and negative cost rejected', () => {
  const a=c.draft,p=a.params
  assert.equal(calculateApu({...a,params:{...p,waste:{...p.waste,adjustment:'10'}}}).price,133.1)
  assert.equal(calculateApu({...a,params:{...p,yield:{...p.yield,adjustment:'20'}}}).price,99)
  assert.equal(calculateApu({...a,params:{...p,yield:{...p.yield,adjustment:'0'}}}).valid,false)
  assert.equal(calculateApu({...a,resources:a.resources.map(r=>({...r,cost:{...r.cost,adjustment:'-1'}}))}).valid,false)
})
test('unknown answer, incompatible, inactive or unpublished concept returns review', () => {
  assert.equal(estimate(initialConcepts,'O-3').kind,'review')
  assert.equal(evaluateAdminDemo({...s,base:'DEMO-03'}, initialConcepts, 100, {'Q-1':'O-1'}).kind,'review')
  assert.equal(evaluateAdminDemo({...s,unit:'pza'}, initialConcepts,100,{'Q-1':'O-1'}).kind,'review')
  assert.equal(evaluateAdminDemo({...s,base:'DEMO-04'}, [...initialConcepts,newConcept('DEMO-04',true)],100,{'Q-1':'O-1'}).kind,'review')
})
test('required choices and quantity bounds do not produce a total', () => {
  for(const q of [0,-1,1001,NaN,Infinity]) assert.equal(evaluateAdminDemo(s,initialConcepts,q,{'Q-1':'O-1'}).kind,'invalid')
  assert.equal(evaluateAdminDemo(s,initialConcepts,100,{}).kind,'invalid')
})
test('duplicate linked concept counted only once', () => {
  const service={...s,questions:[...s.questions,{id:'Q-2',label:'Extra',options:[{id:'Y',label:'Sí',mapping:'DEMO-02'},{id:'N',label:'No',mapping:'none'}]}]}
  assert.equal(evaluateAdminDemo(service,initialConcepts,100,{'Q-1':'O-2','Q-2':'Y'}).total,17270)
})
