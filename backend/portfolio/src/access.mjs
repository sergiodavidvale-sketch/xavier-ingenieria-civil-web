// Server-side Access validation. The team origin, AUD and administrator are
// supplied ONLY through environment settings; never trust client identity headers.
let cache
const decode = (v) => Uint8Array.from(atob(v.replace(/-/g,'+').replace(/_/g,'/').padEnd(Math.ceil(v.length/4)*4,'=')), c => c.charCodeAt(0))
const json = (v) => JSON.parse(new TextDecoder().decode(decode(v)))
function applicationToken(request) {
  // Prefer the assertion injected by Access. Browser sessions may also provide
  // the signed application cookie. Only fall back when the header is absent;
  // neither source is trusted until every claim and the signature are verified.
  const assertion=request.headers.get('Cf-Access-Jwt-Assertion')
  if(assertion!==null)return assertion
  const cookies=(request.headers.get('Cookie')||'').split(';').map(x=>x.trim()).filter(x=>x.startsWith('CF_Authorization='))
  return cookies.length===1?cookies[0].slice('CF_Authorization='.length):null
}
export async function authorized(request, env, fetchKeys = fetch, now = Math.floor(Date.now()/1000), report = () => {}) {
  const deny=code=>{report(code);return false}
  let stage='AUTH_CONFIG'
  try {
    const issuer = env.ACCESS_ISSUER
    if (typeof issuer !== 'string' || !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer) ||
        !env.ACCESS_AUD || !env.ADMIN_EMAIL) return deny(stage)
    const token=applicationToken(request)
    if (!token) return deny('AUTH_MISSING')
    stage='AUTH_FORMAT'
    if(token.length > 12000 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) return deny(stage)
    const [h,p,s] = token.split('.')
    const header=json(h), claims=json(p)
    if (header.alg !== 'RS256' || typeof header.kid !== 'string')return deny('AUTH_ALGORITHM')
    if (claims.iss !== issuer) return deny('AUTH_ISSUER')
    if (!Array.isArray(claims.aud) || !claims.aud.includes(env.ACCESS_AUD))return deny('AUTH_AUDIENCE')
    if (!Number.isFinite(claims.exp) || claims.exp <= now ||
        (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf > now)) ||
        (claims.iat !== undefined && (!Number.isFinite(claims.iat) || claims.iat > now+60)))return deny('AUTH_TIME')
    if (typeof claims.email !== 'string' || claims.email.toLowerCase() !== env.ADMIN_EMAIL.toLowerCase())return deny('AUTH_IDENTITY')
    if (!cache || cache.issuer !== issuer || cache.expires <= now) {
      stage='AUTH_KEYS_FETCH'
      // Workers with the pinned compatibility date do not support redirect:'error'.
      // Manual redirects are never followed; non-2xx responses fail closed.
      const result = await fetchKeys(issuer+'/cdn-cgi/access/certs',{redirect:'manual',signal:AbortSignal.timeout(5000)})
      if (!result.ok) return deny('AUTH_KEYS_HTTP')
      stage='AUTH_KEYS_FORMAT'
      const body=await result.json()
      if (!Array.isArray(body.keys)) return deny(stage)
      cache={issuer,expires:now+300,keys:body.keys}
    }
    const jwk=cache.keys.find(k=>k.kid===header.kid && k.kty==='RSA' && (!k.alg || k.alg==='RS256'))
    if (!jwk) return deny('AUTH_KEY_MISSING')
    stage='AUTH_KEY_IMPORT'
    const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify'])
    stage='AUTH_SIGNATURE'
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),new TextEncoder().encode(h+'.'+p)) || deny(stage)
  } catch { return deny(stage) }
}
