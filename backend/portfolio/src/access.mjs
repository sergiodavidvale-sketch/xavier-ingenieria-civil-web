// Server-side Access validation. The team origin, AUD and administrator are
// supplied ONLY through environment settings; never trust client identity headers.
let cache
const decode = (v) => Uint8Array.from(atob(v.replace(/-/g,'+').replace(/_/g,'/')), c => c.charCodeAt(0))
const json = (v) => JSON.parse(new TextDecoder().decode(decode(v)))
export async function authorized(request, env, fetchKeys = fetch, now = Math.floor(Date.now()/1000)) {
  try {
    const issuer = env.ACCESS_ISSUER
    if (typeof issuer !== 'string' || !/^https:\/\/[a-z0-9-]+\.cloudflareaccess\.com$/.test(issuer) ||
        !env.ACCESS_AUD || !env.ADMIN_EMAIL) return false
    const token = request.headers.get('Cf-Access-Jwt-Assertion')
    if (!token || token.length > 12000 || !/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(token)) return false
    const [h,p,s] = token.split('.')
    const header=json(h), claims=json(p)
    if (header.alg !== 'RS256' || typeof header.kid !== 'string' || claims.iss !== issuer ||
        !Array.isArray(claims.aud) || !claims.aud.includes(env.ACCESS_AUD) ||
        !Number.isFinite(claims.exp) || claims.exp <= now ||
        (claims.nbf !== undefined && (!Number.isFinite(claims.nbf) || claims.nbf > now)) ||
        (claims.iat !== undefined && (!Number.isFinite(claims.iat) || claims.iat > now+60)) ||
        typeof claims.email !== 'string' || claims.email.toLowerCase() !== env.ADMIN_EMAIL.toLowerCase()) return false
    if (!cache || cache.issuer !== issuer || cache.expires <= now) {
      const result = await fetchKeys(issuer+'/cdn-cgi/access/certs',{redirect:'error',signal:AbortSignal.timeout(5000)})
      if (!result.ok) return false
      const body=await result.json()
      if (!Array.isArray(body.keys)) return false
      cache={issuer,expires:now+300,keys:body.keys}
    }
    const jwk=cache.keys.find(k=>k.kid===header.kid && k.kty==='RSA' && (!k.alg || k.alg==='RS256'))
    if (!jwk) return false
    const key=await crypto.subtle.importKey('jwk',jwk,{name:'RSASSA-PKCS1-v1_5',hash:'SHA-256'},false,['verify'])
    return await crypto.subtle.verify('RSASSA-PKCS1-v1_5',key,decode(s),new TextEncoder().encode(h+'.'+p))
  } catch { return false }
}
