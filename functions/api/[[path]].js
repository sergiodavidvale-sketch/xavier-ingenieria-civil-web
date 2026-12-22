const UUID = '[0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12}'
const ALLOWED_PATHS = [
  /^\/api\/public\/projects$/,
  new RegExp(`^/api/public/projects/${UUID}$`),
  new RegExp(`^/api/public/media/${UUID}/(?:display|thumbnail)$`),
]
const API_ORIGIN = 'https://api-preview.fracxa.com'

function rawTarget(requestUrl) {
  if (typeof requestUrl !== 'string') return null
  const scheme = requestUrl.indexOf('://')
  if (scheme === -1) return null
  const authorityStart = scheme + 3
  const queryStart = requestUrl.indexOf('?', authorityStart)
  const hashStart = requestUrl.indexOf('#', authorityStart)
  const end = Math.min(
    queryStart === -1 ? requestUrl.length : queryStart,
    hashStart === -1 ? requestUrl.length : hashStart,
  )
  const pathStart = requestUrl.indexOf('/', authorityStart)
  const pathname = pathStart !== -1 && pathStart < end ? requestUrl.slice(pathStart, end) : '/'
  let search = ''
  if (queryStart !== -1 && queryStart < (hashStart === -1 ? requestUrl.length : hashStart)) {
    search = requestUrl.slice(queryStart, hashStart === -1 ? requestUrl.length : hashStart)
  }
  return { pathname, search }
}

function withSecurityHeaders(headers = {}) {
  const result = new Headers(headers)
  result.set('Cache-Control', 'no-store')
  result.set('X-Robots-Tag', 'noindex, nofollow')
  result.set('X-Content-Type-Options', 'nosniff')
  return result
}

function jsonResponse(status, message, method, extraHeaders = {}) {
  const headers = withSecurityHeaders({ 'Content-Type': 'application/json; charset=utf-8', ...extraHeaders })
  return new Response(method === 'HEAD' ? null : JSON.stringify({ error: message }), { status, headers })
}

function proxyResponse(upstream, method) {
  const headers = withSecurityHeaders(upstream.headers)
  const bodyAllowed = method !== 'HEAD' && upstream.status !== 204 && upstream.status !== 304
  return new Response(bodyAllowed ? upstream.body : null, {
    status: upstream.status,
    statusText: upstream.statusText,
    headers,
  })
}

export async function onRequest(context) {
  const { request, env } = context
  const method = request.method
  if (method !== 'GET' && method !== 'HEAD') {
    return jsonResponse(405, 'Método no permitido', method, { Allow: 'GET, HEAD' })
  }

  const target = rawTarget(request.url)
  if (!target || !ALLOWED_PATHS.some(pattern => pattern.test(target.pathname))) {
    return jsonResponse(404, 'Recurso no encontrado', method)
  }

  let internalRequest
  try {
    const internalUrl = new URL(target.pathname + target.search, API_ORIGIN)
    internalRequest = new Request(internalUrl, { method, headers: {} })
  } catch {
    return jsonResponse(404, 'Recurso no encontrado', method)
  }

  const binding = env?.PORTFOLIO_API
  if (!binding || typeof binding.fetch !== 'function') {
    return jsonResponse(503, 'Servicio no disponible', method)
  }

  let upstream
  try {
    upstream = await binding.fetch(internalRequest)
  } catch {
    return jsonResponse(503, 'Servicio no disponible', method)
  }
  if (!upstream || typeof upstream.status !== 'number') {
    return jsonResponse(503, 'Servicio no disponible', method)
  }
  return proxyResponse(upstream, method)
}
