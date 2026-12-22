import assert from 'node:assert/strict'
import { test } from 'node:test'
import { onRequest } from '../functions/api/[[path]].js'

const UUID = '123e4567-e89b-42d3-a456-426614174000'
const SECURITY = {
  'cache-control': 'no-store',
  'x-robots-tag': 'noindex, nofollow',
  'x-content-type-options': 'nosniff',
}

function makeEnv(handler) {
  const calls = []
  return {
    calls,
    env: {
      PORTFOLIO_API: {
        fetch: async request => {
          calls.push(request)
          return handler(request)
        },
      },
    },
  }
}

function invoke(url, { method = 'GET', env = makeEnv(() => new Response('{}', { status: 200 })).env } = {}) {
  const request = {
    url,
    method,
    headers: new Headers({
      Cookie: 'session=secret',
      Authorization: 'Bearer secret',
      'Cf-Access-Jwt-Assertion': 'jwt-secret',
      'X-FRACXA-Action': '1',
    }),
  }
  return onRequest({ request, env })
}

function assertSecurityHeaders(response) {
  assert.equal(response.headers.get('Cache-Control'), SECURITY['cache-control'])
  assert.equal(response.headers.get('X-Robots-Tag'), SECURITY['x-robots-tag'])
  assert.equal(response.headers.get('X-Content-Type-Options'), SECURITY['x-content-type-options'])
}

test('GET and HEAD proxy only exact public preview routes without client headers', async () => {
  const routes = [
    ['/api/public/projects?page=2', '/api/public/projects?page=2'],
    [`/api/public/projects/${UUID}`, `/api/public/projects/${UUID}`],
    [`/api/public/media/${UUID}/display`, `/api/public/media/${UUID}/display`],
    [`/api/public/media/${UUID}/thumbnail`, `/api/public/media/${UUID}/thumbnail`],
  ]
  for (const [path, expectedPath] of routes) {
    const { env, calls } = makeEnv(() => new Response(JSON.stringify({ ok: true }), {
      status: 200,
      headers: {
        'Content-Type': 'application/json',
        'Cache-Control': 'public, max-age=3600',
        'X-Robots-Tag': 'all',
        'X-Content-Type-Options': 'sniff',
        'X-Upstream': 'kept',
      },
    }))
    const response = await invoke(`https://prueba.fracxa.com${path}`, { env })
    assert.equal(response.status, 200)
    assert.deepEqual(await response.json(), { ok: true })
    assert.equal(response.headers.get('X-Upstream'), 'kept')
    assertSecurityHeaders(response)
    assert.equal(calls.length, 1)
    assert.equal(calls[0].url, `https://api-preview.fracxa.com${expectedPath}`)
    assert.equal(calls[0].method, 'GET')
    for (const header of ['cookie', 'authorization', 'cf-access-jwt-assertion', 'x-fracxa-action']) {
      assert.equal(calls[0].headers.get(header), null)
    }
  }

  const { env, calls } = makeEnv(() => new Response('ignored', { status: 200 }))
  const response = await invoke('https://prueba.fracxa.com/api/public/projects', { method: 'HEAD', env })
  assert.equal(response.status, 200)
  assert.equal(response.body, null)
  assert.equal(calls[0].method, 'HEAD')
  assertSecurityHeaders(response)
})

test('methods other than GET and HEAD return 405 with Allow GET, HEAD', async () => {
  for (const method of ['POST', 'PUT', 'DELETE', 'PATCH', 'OPTIONS']) {
    const { env, calls } = makeEnv(() => new Response('unexpected', { status: 200 }))
    const response = await invoke('https://prueba.fracxa.com/api/public/projects', { method, env })
    assert.equal(response.status, 405)
    assert.equal(response.headers.get('Allow'), 'GET, HEAD')
    assertSecurityHeaders(response)
    assert.equal(calls.length, 0)
  }
})

test('administrative, original, traversal, encoded and malformed paths return 404', async () => {
  const denied = [
    '/api/admin/projects',
    `/api/public/media/${UUID}/original`,
    `/api/public/media/${UUID}/DISPLAY`,
    `/api/public/projects/${UUID}/extra`,
    '/api/public/projects/',
    '/api/public/projects/not-a-uuid',
    '/api/public/projects/%2e%2e/admin',
    '/api/public/projects/%2E%2E/admin',
    '/api/public/projects/../admin',
    `/api/public/projects/${UUID}%2Fextra`,
    '/api/public/projects%2f..%2fadmin',
    '/api/public',
    '/api/public/media/',
  ]
  for (const path of denied) {
    const { env, calls } = makeEnv(() => new Response('unexpected', { status: 200 }))
    const response = await invoke(`https://prueba.fracxa.com${path}`, { env })
    assert.equal(response.status, 404, path)
    assertSecurityHeaders(response)
    assert.equal(calls.length, 0, path)
  }
})

test('missing or failing service binding returns a generic 503', async () => {
  for (const env of [{}, { PORTFOLIO_API: {} }]) {
    const response = await invoke('https://prueba.fracxa.com/api/public/projects', { env })
    assert.equal(response.status, 503)
    assert.equal((await response.json()).error, 'Servicio no disponible')
    assertSecurityHeaders(response)
  }

  const failing = { PORTFOLIO_API: { fetch: async () => { throw new Error('internal secret detail') } } }
  const response = await invoke('https://prueba.fracxa.com/api/public/projects', { env: failing })
  assert.equal(response.status, 503)
  const text = await response.text()
  assert.equal(text, JSON.stringify({ error: 'Servicio no disponible' }))
  assert.equal(text.includes('internal'), false)
  assertSecurityHeaders(response)
})

test('upstream status and headers are preserved while 204 and 304 have no body', async () => {
  const { env } = makeEnv(() => new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'max-age=60', 'X-Upstream': 'yes' },
  }))
  const noContent = await invoke('https://prueba.fracxa.com/api/public/projects', { env })
  assert.equal(noContent.status, 204)
  assert.equal(noContent.body, null)
  assert.equal(noContent.headers.get('X-Upstream'), 'yes')
  assertSecurityHeaders(noContent)

  const notModifiedEnv = makeEnv(() => new Response(null, { status: 304 })).env
  const notModified = await invoke('https://prueba.fracxa.com/api/public/projects', { env: notModifiedEnv })
  assert.equal(notModified.status, 304)
  assert.equal(notModified.body, null)
  assertSecurityHeaders(notModified)
})
