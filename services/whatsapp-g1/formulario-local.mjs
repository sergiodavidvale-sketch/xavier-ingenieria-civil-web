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
const context=vm.createContext({console:{log(){}},PropertiesService:{getScriptProperties:()=>({getProperty:k=>props[k]??null})},Session:{getEffectiveUser:()=>({getEmail:()=>props.ADMIN_EMAIL})},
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
async function inbound(n,type,value){
  const message={id:'wamid.synthetic+/'+n+'==',timestamp:String(Math.floor(Date.now()/1000)),type,from:contact,kapso:{direction:'inbound'}};
  if(type==='text')message.text={body:value};
  else message.interactive={type:value.startsWith('motivo_')?'button_reply':'list_reply',[value.startsWith('motivo_')?'button_reply':'list_reply']:{id:value}};
  const raw=JSON.stringify({phone_number_id:sender,message});
  const h={'X-Webhook-Signature':createHmac('sha256',signing).update(raw).digest('hex'),'X-Webhook-Event':'whatsapp.message.received','X-Webhook-Payload-Version':'v2'};
  const res=await worker.fetch(new Request('https://worker.example.test/webhooks/kapso',{method:'POST',headers:h,body:raw}),env);assert.equal(res.status,200,await res.text());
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
  console.log('PASS consolidated mock: menu, category, context, TEST folio, single notification, duplicate ignored, handoff, no commercial row');
}finally{globalThis.fetch=realFetch;}
