const EVENT = 'whatsapp.message.received';
const BUTTONS = new Set(['motivo_cotizacion', 'motivo_informacion', 'motivo_asesor']);
const PROJECTS = new Set(['industrial', 'comercial', 'residencial', 'edificacion', 'remodelacion', 'urbanizacion', 'otro']);
const MAX_BYTES = 65536;
// Passive G1 receiver: TEST only; no API key, outbound calls, persistence or customer data logs.
const reply = (status, text) => new Response(text, {status, headers: {'Cache-Control': 'no-store'}});
const phone = value => typeof value === 'string' && /^\+?\d{7,15}$/.test(value) ? value.replace(/^\+/, '') : null;

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path === '/health' && request.method === 'GET') return reply(200, 'OK');
    if (path !== '/webhooks/kapso') return reply(404, 'Not found');
    if (request.method !== 'POST') return reply(405, 'Method not allowed');
    const secret = env.KAPSO_WEBHOOK_SECRET;
    const sender = env.KAPSO_PHONE_NUMBER_ID;
    const contact = phone(env.KAPSO_TEST_PHONE);
    if (env.KAPSO_MODE !== 'TEST' || typeof secret !== 'string' || secret.length < 32 || typeof sender !== 'string' || !/^\d{7,25}$/.test(sender) || !contact) return reply(503, 'Test receiver disabled or not configured');
    const sig = request.headers.get('X-Webhook-Signature') || '';
    if (!/^[0-9a-f]{64}$/i.test(sig)) return reply(401, 'Unauthorized');
    if (!request.body) return reply(400, 'Bad request');
    try {
      const reader = request.body.getReader();
      let size = 0;
      const chunks = [];
      while (true) {
        const {done, value} = await reader.read();
        if (done) break;
        size += value.byteLength;
        if (size > MAX_BYTES) { await reader.cancel(); return reply(413, 'Too large'); }
        chunks.push(value);
      }
      const raw = new Uint8Array(size);
      let offset = 0;
      for (const chunk of chunks) { raw.set(chunk, offset); offset += chunk.byteLength; }
      const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(secret), {name:'HMAC',hash:'SHA-256'}, false, ['verify']);
      const signature = Uint8Array.from(sig.match(/../g), h => parseInt(h,16));
      if (!await crypto.subtle.verify('HMAC',key,signature,raw)) return reply(401,'Unauthorized');
      if (request.headers.get('X-Webhook-Event') !== EVENT || request.headers.get('X-Webhook-Payload-Version') !== 'v2') return reply(400,'Unsupported event');
      let data;
      try { data = JSON.parse(new TextDecoder('utf-8',{fatal:true,ignoreBOM:false}).decode(raw)); }
      catch { return reply(400,'Invalid JSON'); }
      if (!data || data.batch === true || request.headers.get('X-Webhook-Batch') === 'true') return reply(400,'Unsupported payload');
      const m = data.message;
      if (data.phone_number_id !== sender) return reply(403,'Forbidden');
      // Discard any other signed traffic without logging or storing it, avoiding retries for non-test contacts.
      if (!m || m.kapso?.direction !== 'inbound' || m.kapso?.passive === true || phone(m.from) !== contact) return reply(204, null);
      let kind = 'unsupported';
      let selection;
      if (m.type === 'text') kind = 'text';
      if (m.type === 'interactive' && m.interactive?.type === 'button_reply') {
        kind = 'button_reply';
        if (BUTTONS.has(m.interactive.button_reply?.id)) selection = m.interactive.button_reply.id;
      }
      if (m.type === 'interactive' && m.interactive?.type === 'list_reply') {
        kind = 'list_reply';
        if (PROJECTS.has(m.interactive.list_reply?.id)) selection = m.interactive.list_reply.id;
      }
      console.info({event: 'g1_test_received', kind, ...(selection ? {selection} : {})});
      return reply(200,'OK');
    } catch { return reply(500,'Internal error'); }
  }
};
