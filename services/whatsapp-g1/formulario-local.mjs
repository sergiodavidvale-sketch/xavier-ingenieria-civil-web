// One integrated, in-memory qualification path; no network, Google or Kapso side effects.
import assert from 'node:assert/strict';
import {createHmac,randomUUID,webcrypto} from 'node:crypto';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';
import worker from './quotation-worker.mjs';
globalThis.crypto??=webcrypto;
const secret='synthetic-bridge-secret-for-local-validation-only';
const signing='synthetic-webhook-secret-for-local-validation-only';
const contact='15555550123',sender='100000000000001';
const props={WA_MODE:'TEST',WA_BRIDGE_SECRET:secret,ADMIN_EMAIL:'admin@example.test',PRIVACY_URL:'https://example.test/privacidad',PRIVACY_VERSION:'1.1',SPREADSHEET_ID:'synthetic'};
class Sheet {
  constructor(rows=[]){this.rows=rows;}
  getLastRow(){return this.rows.length;}
  setFrozenRows(){}
  getRange(r,c,n=1,m=1){
    const sh=this;return {
      getValues(){return Array.from({length:n},(_,i)=>Array.from({length:m},(_,j)=>sh.rows[r+i-1]?.[c+j-1]??''));},
      getValue(){return this.getValues()[0][0];},
      setValues(values){for(let i=0;i<n;i++){sh.rows[r+i-1]??=[];for(let j=0;j<m;j++)sh.rows[r+i-1][c+j-1]=values[i][j];}},
      createTextFinder(key){return {matchEntireCell(){return this;},matchCase(){return this;},findNext(){for(let i=0;i<n;i++)if(sh.rows[r+i-1]?.[c-1]===key)return {getRow:()=>r+i};return null;}};}
    };
  }
}
const headers=['Folio','Fecha de recepción','ID respuesta','Nombre','Empresa','Correo','Teléfono','Ciudad / estado','Servicios','Descripción','Aviso aceptado','Estado comercial','Confirmación','Aviso interno','Modo','Tipo de proyecto'];
const sheets={Solicitudes:new Sheet([headers])};
const ss={getSheetByName:k=>sheets[k]??null,insertSheet:k=>sheets[k]=new Sheet()};
const mails=[],sends=[];
const context=vm.createContext({console:{log(){}},PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null,setProperty:(k,v)=>props[k]=v})},Session:{getEffectiveUser:()=>({getEmail:()=>props.ADMIN_EMAIL})},
  LockService:{getScriptLock:()=>({waitLock(){},tryLock:()=>true,hasLock:()=>true,releaseLock(){}})},
  Utilities:{Charset:{UTF_8:0},getUuid:randomUUID,computeHmacSha256Signature:(s,k)=>Array.from(createHmac('sha256',k).update(s).digest())},
  SpreadsheetApp:{openById:()=>ss,flush(){}},MailApp:{getRemainingDailyQuota:()=>10,sendEmail:m=>mails.push(m)},
  ContentService:{MimeType:{JSON:'json'},createTextOutput:s=>({payload:s,setMimeType(){return this;}})}});
vm.runInContext(readFileSync(new URL('./WhatsApp.gs',import.meta.url),'utf8'),context);
vm.runInContext('prepararWhatsAppTEST()',context);
const realFetch=globalThis.fetch;
globalThis.fetch=async (url,opts)=>{
  if(String(url).includes('script.google.com')){const result=context.doPost({postData:{contents:opts.body}});return new Response(result.payload);}
  if(String(url).startsWith('https://api.kapso.ai/')){sends.push(JSON.parse(opts.body));return new Response(JSON.stringify({messages:[{id:'synthetic-'+sends.length}]}));}
  throw Error('unexpected URL');
};
const env={KAPSO_MODE:'TEST',KAPSO_TEST_PHONE:contact,KAPSO_PHONE_NUMBER_ID:sender,KAPSO_WEBHOOK_SECRET:signing,KAPSO_API_KEY:'fake-only-local',WA_BRIDGE_SECRET:secret,WA_BRIDGE_URL:'https://script.google.com/macros/s/synthetic/exec'};
async function inbound(n,type,value,from=contact,config=env,newConversation=true,expected=200){
  const message={id:'wamid.synthetic+/'+n+'==',timestamp:String(Math.floor(Date.now()/1000)),type,from,kapso:{direction:'inbound'}};
  if(type==='text')message.text={body:value};
  else message.interactive={type:value.startsWith('motivo_')?'button_reply':'list_reply',[value.startsWith('motivo_')?'button_reply':'list_reply']:{id:value}};
  const raw=JSON.stringify({phone_number_id:sender,message,is_new_conversation:newConversation});
  const h={'X-Webhook-Signature':createHmac('sha256',signing).update(raw).digest('hex'),'X-Webhook-Event':'whatsapp.message.received','X-Webhook-Payload-Version':'v2'};
  const res=await worker.fetch(new Request('https://worker.example.test/webhooks/kapso',{method:'POST',headers:h,body:raw}),config);assert.equal(res.status,expected,await res.text());
}
const metaSigning='synthetic-raw-meta-secret-for-local-validation-only';
async function echo(to,config,field='smb_message_echoes',signingKey=metaSigning,expected=200){
  const raw=JSON.stringify({object:'whatsapp_business_account',entry:[{changes:[{field,value:{metadata:{phone_number_id:sender},message_echoes:[{id:'wamid.synthetic.echo',to,timestamp:String(Math.floor(Date.now()/1000)),type:'text',text:{body:'This body must not be stored'}}]}}]}]});
  const res=await worker.fetch(new Request('https://worker.example.test/webhooks/kapso-meta',{method:'POST',headers:{'X-Webhook-Signature':createHmac('sha256',signingKey).update(raw).digest('hex')},body:raw}),config);
  assert.equal(res.status,expected,await res.text());
}
try{
  await inbound(1,'text','Hola');
  await inbound(2,'interactive','motivo_cotizacion');
  await inbound(3,'interactive','industrial');
  await inbound(4,'text','Proyecto de prueba en Monterrey; construcción.');
  await inbound(4,'text','Proyecto de prueba en Monterrey; construcción.');
  await inbound(5,'text','Gracias');
  const state=JSON.parse(sheets.WA_Control.rows[1][1]);
  assert.equal(sends.length,4);assert.equal(sends[0].interactive.type,'button');assert.equal(sends[1].interactive.type,'list');
  assert.equal(state.state,'HUMAN_ACTIVE');assert.equal(state.lead.project,'Industrial');assert.equal(state.lead.notification,'ENVIADO');
  assert.equal(state.lead.confirmation,'ACEPTADO_API');assert.equal(mails.length,1);
  assert.equal(sheets.Solicitudes.rows.length,1);
  // Mode TEST must continue to ignore other contacts; LIVE requires explicit dual gate.
  const live={...env,KAPSO_MODE:'LIVE',KAPSO_LIVE_APPROVED:'YES',KAPSO_META_WEBHOOK_SECRET:metaSigning};
  const customer='15555550124',advisorContact='15555550125',oldContact='15555550126',limitedContact='15555550127';
  await inbound(6,'text','Hola',customer,env,true,204);
  await inbound(7,'text','Hola',customer,{...live,KAPSO_LIVE_APPROVED:'NO'},true,503);
  await inbound(8,'text','Hola',customer,live,true,503); // script still in TEST
  assert.equal(sends.length,4);
  props.PRIVACY_URL='https://www.fracxa.com/#aviso-de-privacidad';
  vm.runInContext('prepararWhatsAppLIVE()',context);
  props.WA_MODE='LIVE';props.WA_LIVE_APPROVED='YES';props.WA_LIVE_MAX_SENDS_PER_DAY='5';
  await inbound(9,'text','Hola',customer,live);
  await inbound(10,'interactive','motivo_cotizacion',customer,live);
  await inbound(11,'interactive','industrial',customer,live);
  await inbound(12,'text','Contexto sintético industrial.',customer,live);
  await inbound(12,'text','Contexto sintético industrial.',customer,live);
  await inbound(13,'text','Gracias',customer,live);
  assert.equal(sheets.Solicitudes.rows.length,2);
  const row=sheets.Solicitudes.rows[1];
  assert.match(row[0],/^FRACXA-WA-[a-f0-9-]{36}$/i);
  assert.equal(row[6],customer);assert.equal(row[12],'ACEPTADO_API');assert.equal(row[13],'ENVIADO');assert.equal(row[14],'LIVE');assert.equal(row[15],'Industrial');
  assert.equal(mails.length,2);assert.equal(sends.length,8);
  assert.ok(!JSON.stringify(sheets.WA_Control.rows.slice(2)).includes('Contexto sintético industrial.'));
  assert.equal(JSON.parse(props.WA_LIVE_SEND_COUNTER).count,4);
  // Do not seize an existing human thread. An app echo cancels an ongoing intake before next question.
  await inbound(14,'text','Hola',oldContact,live,false);
  await inbound(15,'text','Hola',advisorContact,live,true);
  assert.equal(sends.length,9);
  await echo(advisorContact,live,'smb_message_echoes','incorrect-secret',401);
  await echo(advisorContact,live);
  await inbound(16,'interactive','motivo_cotizacion',advisorContact,live);
  await inbound(17,'text','Hola',limitedContact,live,true);
  assert.equal(sends.length,9);assert.equal(sheets.Solicitudes.rows.length,2);assert.equal(mails.length,2);
  assert.equal(JSON.parse(props.WA_LIVE_SEND_COUNTER).count,5);
  assert.ok(!JSON.stringify(sheets.WA_Control.rows).includes('This body must not be stored'));
  console.log('PASS integrated offline: TEST isolation, dual LIVE approval, commercial row+email, dedup, human echo, legacy chat, send cap');
}finally{globalThis.fetch=realFetch;}
