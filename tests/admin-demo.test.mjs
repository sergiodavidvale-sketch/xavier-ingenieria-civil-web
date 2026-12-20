import assert from 'node:assert/strict'
import { test } from 'node:test'
import { evaluateAdminDemo, initialConcepts, initialServices, unitPrice } from '../src/adminDemo.ts'
const s = initialServices[0]
test('synthetic prices and updated rules propagate to the test service', () => {
  assert.equal(unitPrice(initialConcepts[0]), 144)
  assert.equal(evaluateAdminDemo(s, initialConcepts, 100, {'Q-1':'O-1'}).total, 14400)
  assert.equal(evaluateAdminDemo(s, initialConcepts, 100, {'Q-1':'O-2'}).total, 19800)
  const updated = initialConcepts.map(c => c.id === 'DEMO-01' ? {...c, materials: 80} : c)
  assert.equal(evaluateAdminDemo(s, updated, 100, {'Q-1':'O-2'}).total, 21000)
})
test('unknown answer, incompatible or inactive concept returns review', () => {
  assert.equal(evaluateAdminDemo(s, initialConcepts, 100, {'Q-1':'O-3'}).kind, 'review')
  assert.equal(evaluateAdminDemo({...s,base:'DEMO-03'}, initialConcepts, 100, {'Q-1':'O-1'}).kind, 'review')
  assert.equal(evaluateAdminDemo(s, initialConcepts.map(c => ({...c,enabled:false})), 100, {'Q-1':'O-1'}).kind, 'review')
})
test('required choices and quantity bounds do not produce a total', () => {
  for (const q of [0,-1,1001,NaN,Infinity]) assert.equal(evaluateAdminDemo(s,initialConcepts,q,{'Q-1':'O-1'}).kind,'invalid')
  assert.equal(evaluateAdminDemo(s,initialConcepts,100,{}).kind,'invalid')
})
test('duplicate linked concept counted only once', () => {
  const service = {...s,questions:[...s.questions,{id:'Q-2',label:'Extra',options:[{id:'Y',label:'Sí',mapping:'DEMO-02'},{id:'N',label:'No',mapping:'none'}]}]}
  assert.equal(evaluateAdminDemo(service,initialConcepts,100,{'Q-1':'O-2','Q-2':'Y'}).total,19800)
})
