import assert from 'node:assert/strict'
import { test } from 'node:test'
import { evaluateDemo, initialBudget } from '../src/budgetDemo.ts'
const valid = { ...initialBudget, area: '100', removal: 'no', system: 'membrane' }
test('synthetic totals vary with permitted choices and area', () => {
  assert.deepEqual(evaluateDemo(valid), { kind: 'estimate', area: 100, removal: false, total: 10000 })
  assert.equal(evaluateDemo({ ...valid, removal: 'yes' }).total, 15000)
  assert.equal(evaluateDemo({ ...valid, area: '1.25' }).total, 125)
})
test('reject invalid quantities and missing selections', () => {
  for (const area of ['', '0', '-1', '1001', 'Infinity', '1e2', '1.001', 'x']) {
    assert.equal(evaluateDemo({ ...valid, area }).kind, 'invalid')
  }
  assert.equal(evaluateDemo({ ...valid, removal: '' }).kind, 'invalid')
  assert.equal(evaluateDemo({ ...valid, system: '' }).kind, 'invalid')
  assert.equal(evaluateDemo({ ...valid, service: 'unlisted' }).kind, 'invalid')
})
test('unknown or unsupported scopes cannot produce a total', () => {
  for (const input of [{ ...valid, removal: 'unknown' }, { ...valid, system: 'unknown' }, { ...valid, service: 'other' }]) {
    assert.deepEqual(evaluateDemo(input), { kind: 'review' })
  }
})
