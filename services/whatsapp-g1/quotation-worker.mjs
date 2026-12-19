// FRACXA quotation intake: same signed Kapso receiver, one private Apps Script bridge.
// OFF / TEST / gated LIVE candidate. Do not enable LIVE until the approved operational gates pass.
const EVENT = 'whatsapp.message.received';
const MAX_BYTES = 65536;
const phone = value => typeof value === 'string' && /^\+?\d{7,15}$/.test(value) ? value.replace(/^\+/, '') : null;
// Mexican WhatsApp identifiers may include the legacy mobile prefix 1 after 52.
const canonicalContact = value => {
  const p=phone(value);
  return p&&/^521\d{10}$/.test(p)?'52'+p.slice(3):p;
};
const respond = (status, text) => new Response(status === 204 ? null : text, {status,headers:{'Cache-Control':'no-store'}});
const enc = new TextEncoder();
const hex = bytes => Array.from(new Uint8Array(bytes), n=>n.toString(16).padStart(2,'0')).join('');
async function digest(secret, bytes, operation='sign') {
  return crypto.subtle.importKey('raw',enc.encode(secret),{name:'HMAC',hash:'SHA-256'},false,[operation]);
}
async function rawLimited(request) {
  if (!request.body) return null;
  const reader=request.body.getReader(), chunks=[]; let len=0;
  while(true){const {done,value}=await reader.read(); if(done) break; len+=value.byteLength;
    if(len>MAX_BYTES){await reader.cancel();return false;} chunks.push(value);}
  const raw=new Uint8Array(len);let offset=0;for(const c of chunks){raw.set(c,offset);offset+=c.byteLength;}return raw;
}
async function verify(request,raw,secret) {
  const sig=request.headers.get('X-Webhook-Signature')||'';
  if(!/^[a-f\d]{64}$/i.test(sig))return false;
  return crypto.subtle.verify('HMAC',await digest(secret,raw,'verify'),Uint8Array.from(sig.match(/../g),x=>parseInt(x,16)),raw);
}
function bridgeUrl(value) {
  try {const u=new URL(value);return u.protocol==='https:'&&u.hostname==='script.google.com'&&/^\/macros\/s\/[\w-]+\/exec$/.test(u.pathname)&&!u.search&&!u.hash&&!u.username&&!u.password?u.href:null;}
  catch{return null;}
}
async function bridge(env, request) {
  // Apps Script Web Apps cannot inspect arbitrary request headers: authenticate the exact serialized body.
  const payload=JSON.stringify({...request,iat:Date.now()});
  const signature=hex(await crypto.subtle.sign('HMAC',await digest(env.WA_BRIDGE_SECRET,enc.encode(payload)),enc.encode(payload)));
  let res=await fetch(bridgeUrl(env.WA_BRIDGE_URL),{method:'POST',redirect:'manual',headers:{'Content-Type':'application/json'},body:JSON.stringify({payload,signature}),signal:AbortSignal.timeout(12000)});
  // Apps Script ContentService normally redirects to Google's result host; do not forward the signed POST on redirect.
  if([302,303].includes(res.status)){
    const u=new URL(res.headers.get('Location')||'');
    if(u.protocol!=='https:'||u.hostname!=='script.googleusercontent.com')throw Error('bridge redirect');
    res=await fetch(u.href,{redirect:'manual',signal:AbortSignal.timeout(12000)});
  }
  // Reject non-2xx (including any additional redirect) without following it.
  if(!res.ok)throw Error('bridge HTTP');
  const data=await res.json();if(!data||data.ok!==true)throw Error('bridge rejected');
  return data;
}
function normalizeMessage(m){
  const id=typeof m.id==='string'&&/^[A-Za-z0-9_.:+\/=\-]{1,256}$/.test(m.id)?m.id:null;
  let stamp=typeof m.timestamp==='string'||typeof m.timestamp==='number'?Number(m.timestamp):NaN;
  if(!Number.isFinite(stamp))stamp=Date.parse(m.timestamp);
  if(stamp<1e12)stamp*=1000;
  if(!id||!Number.isFinite(stamp)||stamp>Date.now()+120000||Date.now()-stamp>600000)return null;
  let type='unsupported', value='';
  if(m.type==='text'&&typeof m.text?.body==='string'){type='text';value=m.text.body.trim().slice(0,1200);}
  if(m.type==='interactive'&&m.interactive?.type==='button_reply'){type='button';value=String(m.interactive.button_reply?.id||'').slice(0,80);}
  if(m.type==='interactive'&&m.interactive?.type==='list_reply'){type='list';value=String(m.interactive.list_reply?.id||'').slice(0,80);}
  return {id,stamp,type,value};
}
function messagePayload(to,action){
  const base={messaging_product:'whatsapp',recipient_type:'individual',to};
  if(action.type==='text'&&typeof action.body==='string'&&action.body.length<=1024)
    return {...base,type:'text',text:{preview_url:false,body:action.body}};
  if(action.type==='buttons'&&typeof action.body==='string'&&action.body.length<=1024&&Array.isArray(action.options)&&action.options.length>=1&&action.options.length<=3)
    return {...base,type:'interactive',interactive:{type:'button',body:{text:action.body},action:{buttons:action.options.map(o=>({type:'reply',reply:{id:o.id,title:o.title}}))}}};
  if(action.type==='list'&&typeof action.body==='string'&&action.body.length<=1024&&Array.isArray(action.options)&&action.options.length>=1&&action.options.length<=10)
    return {...base,type:'interactive',interactive:{type:'list',body:{text:action.body},action:{button:'Elegir proyecto',sections:[{title:'Tipos de proyecto',rows:action.options.map(o=>({id:o.id,title:o.title}))}]}}};
  throw Error('invalid action');
}
async function send(env,to,action){
  let result='REVISAR';
  try {
    const payload=messagePayload(to,action);
    const res=await fetch('https://api.kapso.ai/meta/whatsapp/v24.0/'+env.KAPSO_PHONE_NUMBER_ID+'/messages',{
      method:'POST',redirect:'manual',headers:{'X-API-Key':env.KAPSO_API_KEY,'Content-Type':'application/json'},
      body:JSON.stringify(payload),signal:AbortSignal.timeout(12000)
    });
    if(res.ok){const body=await res.json();if(typeof body.messages?.[0]?.id==='string')result='ACEPTADO_API';}
  }catch{/* No automatic resend after ambiguous result. */}
  return result;
}
export default {async fetch(request,env){
  const path=new URL(request.url).pathname;
  if(path==='/health'&&request.method==='GET')return respond(200,'OK');
  const rawMeta=path==='/webhooks/kapso-meta';
  if(path!=='/webhooks/kapso'&&!rawMeta)return respond(404,'Not found');
  if(request.method!=='POST')return respond(405,'Method not allowed');
  const mode=env.KAPSO_MODE,testPhone=canonicalContact(env.KAPSO_TEST_PHONE);
  const secret=rawMeta?env.KAPSO_META_WEBHOOK_SECRET:env.KAPSO_WEBHOOK_SECRET;
  if(!['TEST','LIVE'].includes(mode)||(mode==='TEST'&&!testPhone)||
    (mode==='LIVE'&&(env.KAPSO_LIVE_APPROVED!=='YES'||typeof env.KAPSO_META_WEBHOOK_SECRET!=='string'||env.KAPSO_META_WEBHOOK_SECRET.length<32||env.KAPSO_META_WEBHOOK_SECRET===env.KAPSO_WEBHOOK_SECRET))||
    typeof secret!=='string'||secret.length<32||!/^\d{7,25}$/.test(env.KAPSO_PHONE_NUMBER_ID||'')||
    !env.KAPSO_API_KEY||typeof env.WA_BRIDGE_SECRET!=='string'||env.WA_BRIDGE_SECRET.length<32||!bridgeUrl(env.WA_BRIDGE_URL))
    return respond(503,'Form disabled or incomplete');
  try{
    const raw=await rawLimited(request);
    if(raw===false)return respond(413,'Too large');if(!raw)return respond(401,'Unauthorized');
    if(!await verify(request,raw,secret))return respond(401,'Unauthorized');
    let data;try{data=JSON.parse(new TextDecoder('utf-8',{fatal:true,ignoreBOM:false}).decode(raw));}catch{return respond(400,'Invalid JSON');}
    // Raw Meta echo feed: accept only the signed app/linked-device echo, never cloud API sends.
    // Leave all other raw events to the established v2 receiver; do not capture message bodies.
    if(rawMeta){
      if(data?.object!=='whatsapp_business_account'||!Array.isArray(data.entry))return respond(400,'Unsupported event');
      const echoes=[];
      // TEST-only metadata diagnostic: never log bodies, IDs, numbers or secrets.
      const metaDiag={event:'wa_meta_echo_diagnostic',fields:[],echoFields:0,phoneMatches:0,rawEchoes:0,validRecipients:0,mexicanAliases:0,matchedRecipients:0,validEvents:0,eligibleEchoes:0};
      for(const entry of data.entry)for(const change of Array.isArray(entry?.changes)?entry.changes:[]){
        if(mode==='TEST'){
          const field=['messages','smb_message_echoes','smb_app_state_sync','history'].includes(change?.field)?change.field:'other';
          if(!metaDiag.fields.includes(field))metaDiag.fields.push(field);
          if(field==='smb_message_echoes'){
            metaDiag.echoFields++;
            if(change.value?.metadata?.phone_number_id===env.KAPSO_PHONE_NUMBER_ID)metaDiag.phoneMatches++;
            metaDiag.rawEchoes+=Array.isArray(change.value?.message_echoes)?change.value.message_echoes.length:0;
          }
        }
        if(change?.field!=='smb_message_echoes'||change.value?.metadata?.phone_number_id!==env.KAPSO_PHONE_NUMBER_ID)continue;
        for(const m of Array.isArray(change.value.message_echoes)?change.value.message_echoes:[]){
          const recipient=phone(m?.to),contact=canonicalContact(recipient),event=m&&normalizeMessage({id:m.id,timestamp:m.timestamp,type:'unsupported'});
          if(mode==='TEST'){
            if(recipient)metaDiag.validRecipients++;
            if(recipient&&recipient!==contact)metaDiag.mexicanAliases++;
            if(contact&&contact===testPhone)metaDiag.matchedRecipients++;
            if(event)metaDiag.validEvents++;
          }
          if(contact&&event&&(mode==='LIVE'||contact===testPhone))echoes.push({contact,event});
        }
      }
      if(mode==='TEST'){metaDiag.eligibleEchoes=echoes.length;console.info(metaDiag);}
      if(echoes.length>20)return respond(413,'Too many echoes');
      for(const {contact,event} of echoes)await bridge(env,{op:'human',mode,contact,event});
      return respond(200,'OK');
    }
    if(request.headers.get('X-Webhook-Event')!==EVENT||request.headers.get('X-Webhook-Payload-Version')!=='v2'||request.headers.get('X-Webhook-Batch')==='true')return respond(400,'Unsupported event');
    if(!data||data.batch===true||data.phone_number_id!==env.KAPSO_PHONE_NUMBER_ID)return respond(403,'Forbidden');
    const m=data.message;
    const recipient=phone(m?.from),contact=canonicalContact(recipient);
    if(!m||m.kapso?.direction!=='inbound'||m.kapso?.passive===true||!contact||(mode==='TEST'&&contact!==testPhone))return respond(204);
    const event=normalizeMessage(m);
    if(!event){console.info({event:'wa_event_ignored',reason:'missing_or_stale_id_timestamp'});return respond(204);}
    event.newConversation=data.is_new_conversation===true;
    const plan=await bridge(env,{op:'begin',mode,contact,event});
    if(plan.status==='busy')return respond(503,'Busy');
    if(plan.status!=='send')return respond(200,'OK');
    if(typeof plan.claim!=='string'||plan.claim.length>100)return respond(503,'Invalid reservation');
    // Revalidate reservation just before external effect; do not repeat an uncertain send.
    const permit=await bridge(env,{op:'permit',mode,contact,id:event.id,claim:plan.claim});
    if(permit.status!=='permitted')return respond(200,'OK');
    const outcome=await send(env,recipient,plan.action);
    await bridge(env,{op:'ack',mode,contact,id:event.id,claim:plan.claim,outcome});
    console.info({event:'wa_form_action',outcome});
    return respond(200,'OK');
  }catch{console.warn({event:'wa_form_review'});return respond(503,'Review');}
}};
