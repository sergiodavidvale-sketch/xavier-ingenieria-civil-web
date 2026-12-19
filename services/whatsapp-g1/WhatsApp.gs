/** FRACXA: add as a SEPARATE file in the EXISTING bound Lead Capture Apps Script project.
 * No modifications to the existing Forms trigger, properties, or live Solicitudes rows.
 * TEST only: state and synthetic/control leads in one private WA_Control tab; alert to ADMIN_EMAIL.
 * Never deploy as LIVE until approved gates and human takeover are implemented and verified.
 */
const WA_TAB='WA_Control';
const WA_TYPES={
  industrial:'Industrial',comercial:'Comercial',residencial:'Residencial',
  edificacion:'Edificación',remodelacion:'Remodelación',urbanizacion:'Urbanización e infraestructura',otro:'Otro'
};
const WA_OPTIONS=Object.keys(WA_TYPES).map(id=>({id,title:id==='urbanizacion'?'Urbanización e infra.':WA_TYPES[id]}));
const WA_REASONS=[{id:'motivo_cotizacion',title:'Solicitar cotización'},{id:'motivo_informacion',title:'Obtener información'},{id:'motivo_asesor',title:'Hablar con asesor'}];
const WA_HEADERS=['Clave privada de sesión','Estado JSON TEST','Actualizado'];
const WA_LEAD_HEADERS=['Folio','Fecha de recepción','ID respuesta','Nombre','Empresa','Correo','Teléfono','Ciudad / estado','Servicios','Descripción','Aviso aceptado','Estado comercial','Confirmación','Aviso interno','Modo','Tipo de proyecto'];

function waJson_(data){return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);}
function waEqual_(a,b){if(typeof a!=='string'||typeof b!=='string'||a.length!==b.length)return false;let d=0;for(let i=0;i<a.length;i++)d|=a.charCodeAt(i)^b.charCodeAt(i);return d===0;}
function waHex_(bytes){return bytes.map(b=>('0'+((b<0?b+256:b).toString(16))).slice(-2)).join('');}
function waHmac_(str,key){return waHex_(Utilities.computeHmacSha256Signature(str,key,Utilities.Charset.UTF_8));}
function waSafe_(s){s=String(s==null?'':s);return /^\s*[=+\-@]/.test(s)||/^[\t\r\n]/.test(s)?"'"+s:s;}
function waText_(s){return {type:'text',body:s};}
function waNorm_(s){return String(s||'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim().toLowerCase();}
function waMailValid_(s){return typeof s==='string'&&s.length<=254&&/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(s);}
function waConfig_(){
  const p=PropertiesService.getScriptProperties();
  const admin=p.getProperty('ADMIN_EMAIL'),secret=p.getProperty('WA_BRIDGE_SECRET'),url=p.getProperty('PRIVACY_URL'),version=p.getProperty('PRIVACY_VERSION');
  if(p.getProperty('WA_MODE')!=='TEST'||!secret||secret.length<32||!waMailValid_(admin)||
    admin!==Session.getEffectiveUser().getEmail()||!/^https:\/\/[^\s]+$/.test(url||'')||!version)throw Error('WA config');
  return {p,admin,secret,url,version};
}
// Run once after configuring script properties. Only creates the control tab in the existing private spreadsheet.
function prepararWhatsAppTEST(){
  const c=waConfig_(),lock=LockService.getScriptLock();lock.waitLock(10000);
  try{
    const ss=SpreadsheetApp.openById(c.p.getProperty('SPREADSHEET_ID'));
    const leads=ss.getSheetByName('Solicitudes');
    if(!leads||JSON.stringify(leads.getRange(1,1,1,16).getValues()[0])!==JSON.stringify(WA_LEAD_HEADERS))throw Error('Esquema A:P no reconocido');
    let sh=ss.getSheetByName(WA_TAB);if(!sh){sh=ss.insertSheet(WA_TAB);sh.getRange(1,1,1,3).setValues([WA_HEADERS]);sh.setFrozenRows(1);}
    if(JSON.stringify(sh.getRange(1,1,1,3).getValues()[0])!==JSON.stringify(WA_HEADERS))throw Error('Estado no reconocido');
    console.log('WhatsApp TEST preparado; Forms y Solicitudes intactos.');
  }finally{lock.releaseLock();}
}
function waSheet_(c){
  const sh=SpreadsheetApp.openById(c.p.getProperty('SPREADSHEET_ID')).getSheetByName(WA_TAB);
  if(!sh||JSON.stringify(sh.getRange(1,1,1,3).getValues()[0])!==JSON.stringify(WA_HEADERS))throw Error('Estado no preparado');
  return sh;
}
function waLoad_(sh,key){
  const n=sh.getLastRow();
  const cell=n>1?sh.getRange(2,1,n-1,1).createTextFinder(key).matchEntireCell(true).matchCase(true).findNext():null;
  if(!cell)return {row:0,s:{state:'NEW',events:[],invalid:0,created:Date.now(),lead:null}};
  const row=cell.getRow();return {row,s:JSON.parse(String(sh.getRange(row,2).getValue()))};
}
function waSave_(sh,key,record){
  const row=record.row||sh.getLastRow()+1;const raw=JSON.stringify(record.s);
  if(raw.length>40000)throw Error('Control capacity');
  sh.getRange(row,1,1,3).setValues([[key,raw,new Date()]]);SpreadsheetApp.flush();record.row=row;
}
function waFinish_(z,reason,context,contact,c,save){
  const s=z.s;s.state='HUMAN_ACTIVE';
  // One controlled intake per session; a separate durable TEST record is held in WA_Control, NOT Solicitudes.
  if(!s.lead){
    s.lead={folio:'FRACXA-WA-TEST-'+Utilities.getUuid(),mode:'TEST',reason,
      project:s.project||'',context:context||'',phone:contact,privacy:'AVISO '+c.version+'; aceptación no comprobada',created:new Date().toISOString(),
      notification:'PENDIENTE',confirmation:'PENDIENTE'};
    save(); // durable record before any notification
    if(MailApp.getRemainingDailyQuota()>0){
      s.lead.notification='ENVIANDO';save(); // reserve once; no retry if ambiguous
      try{
        MailApp.sendEmail({to:c.admin,subject:'FRACXA — CONTROL WhatsApp '+s.lead.folio,
          body:'Solicitud de CONTROL, no prospecto comercial.\nMotivo: '+reason+'\nTipo: '+(s.project||'No indicado')+'\nContexto: '+(context||'No indicado')+'\nContinuar atención humana en WhatsApp.'});
        s.lead.notification='ENVIADO';
      }catch(_){s.lead.notification='REVISAR';}
      save();
    }else{s.lead.notification='REVISAR';save();}
  }
  return waText_(s.lead.notification==='ENVIADO'?
    'Gracias. Registramos tu solicitud; nuestro equipo continuará personalmente. Folio de prueba: '+s.lead.folio+'\nAviso de privacidad: '+c.url:
    'Gracias. Nuestro equipo continuará personalmente contigo por este chat. Aviso: '+c.url);
}
// Production adapter prepared, deliberately unreachable in TEST. Do not expose a public endpoint
// that calls it until G1/G2, the reviewed notice, handoff and LIVE authorization are recorded.
function waCommercialRow_(lead,mode){
  if(mode!=='LIVE'||!lead||!/^FRACXA-WA-[a-f0-9-]{36}$/i.test(lead.folio))throw Error('Commercial gate');
  const row=[lead.folio,new Date(lead.created),lead.folio,'','','',lead.phone||'','','',
    'Motivo: '+lead.reason+' | '+(lead.context||''),lead.privacy,'Nuevo','PENDIENTE','PENDIENTE','LIVE',lead.project||''];
  return row.map(v=>typeof v==='string'?waSafe_(v):v);
}
function waRegisterCommercial_(lead,c){
  // The current doPost cannot invoke this. A later approved LIVE implementation must
  // call it under the existing script lock, use the SAME folio for retry, and reserve email before sending.
  if(c.p.getProperty('WA_MODE')!=='LIVE'||c.p.getProperty('WA_LIVE_APPROVED')!=='YES')throw Error('Commercial gate');
  const sh=SpreadsheetApp.openById(c.p.getProperty('SPREADSHEET_ID')).getSheetByName('Solicitudes');
  if(!sh||JSON.stringify(sh.getRange(1,1,1,16).getValues()[0])!==JSON.stringify(WA_LEAD_HEADERS))throw Error('Esquema A:P no reconocido');
  const n=sh.getLastRow();
  const prior=n>1?sh.getRange(2,3,n-1,1).createTextFinder(lead.folio).matchEntireCell(true).matchCase(true).findNext():null;
  if(prior)return prior.getRow();
  const row=n+1;sh.getRange(row,1,1,16).setValues([waCommercialRow_(lead,'LIVE')]);SpreadsheetApp.flush();return row;
}
function waAdvance_(z,event,contact,c,save){
  const s=z.s,text=waNorm_(event.value),value=event.value||'';
  const reason=WA_REASONS.find(o=>o.id===value||waNorm_(o.title)===text);
  const human=reason?.id==='motivo_asesor'||['asesor','humano','hablar con asesor','persona'].includes(text);
  const menu=()=>({type:'buttons',body:'¡Bienvenido a FRACXA Ingeniería Civil! Soy el asistente automatizado de recepción. Aviso de privacidad: '+c.url+'\n¿Cómo podemos ayudarte?',options:WA_REASONS});
  const projects=()=>({type:'list',body:'¿Qué tipo de proyecto tienes en mente?',options:WA_OPTIONS});
  if(s.state==='HUMAN_ACTIVE')return null;
  if(human){return waFinish_(z,s.reason||'asesor','',contact,c,save);}
  if(event.type==='unsupported'){return waFinish_(z,s.reason||'asesor','Mensaje requiere atención humana.',contact,c,save);}
  if(s.state==='NEW'){
    s.state='ASK_REASON';s.invalid=0;
    // Allow explicit first-message intent; still include notice before obtaining project data.
    if(reason?.id==='motivo_cotizacion'||text==='cotizacion'){s.reason='cotizacion';s.state='ASK_PROJECT';const a=projects();a.body='Aviso de privacidad: '+c.url+'\n'+a.body;return a;}
    return menu();
  }
  if(s.state==='ASK_REASON'){
    if(reason?.id==='motivo_cotizacion'||text==='cotizacion'){s.reason='cotizacion';s.state='ASK_PROJECT';s.invalid=0;return projects();}
    if(reason?.id==='motivo_informacion'||text==='informacion'){return waFinish_(z,'informacion','',contact,c,save);}
  }
  if(s.state==='ASK_PROJECT'){
    const id=Object.keys(WA_TYPES).find(k=>k===value||waNorm_(WA_TYPES[k])===text);
    if(id){s.project=WA_TYPES[id];s.state='ASK_CONTEXT';s.invalid=0;return waText_('¿Dónde se encuentra tu proyecto y qué servicios necesitas? Cuéntanos brevemente.');}
  }
  if(s.state==='ASK_CONTEXT'&&event.type==='text'&&value.trim().length>=2)return waFinish_(z,s.reason||'cotizacion',value.trim().slice(0,1200),contact,c,save);
  if(s.invalid>=1)return waFinish_(z,s.reason||'asesor','Requiere aclaración del asesor.',contact,c,save);
  s.invalid++;
  return waText_('No pude reconocer la respuesta. Por favor elige una opción válida o escribe ASESOR para continuar con una persona.');
}
// New signed endpoint; verify that the existing project has no other doPost before installing.
function doPost(e){
  let lock;
  try{
    const c=waConfig_();
    if(!e?.postData?.contents||e.postData.contents.length>16000)return waJson_({ok:false});
    const envelope=JSON.parse(e.postData.contents);
    if(typeof envelope.payload!=='string'||!waEqual_(waHmac_(envelope.payload,c.secret),envelope.signature))return waJson_({ok:false});
    const p=JSON.parse(envelope.payload);
    if(p.mode!=='TEST'||!/^\d{7,15}$/.test(p.contact||'')||!Number.isFinite(p.iat)||Math.abs(Date.now()-p.iat)>120000)return waJson_({ok:false});
    lock=LockService.getScriptLock();if(!lock.tryLock(10000))return waJson_({ok:false});
    const sh=waSheet_(c),key=waHmac_('TEST:'+p.contact,c.secret),z=waLoad_(sh,key),s=z.s;
    const save=()=>waSave_(sh,key,z);
    if(p.op==='begin'){
      const v=p.event;
      if(!v||typeof v.id!=='string'||!/^[A-Za-z0-9_.:+\/=\-]{1,256}$/.test(v.id)||!Number.isFinite(v.stamp)||
        v.stamp>Date.now()+120000||Date.now()-v.stamp>600000||!['text','button','list','unsupported'].includes(v.type)||typeof v.value!=='string'||v.value.length>1200)return waJson_({ok:false});
      if(s.events.includes(v.id))return waJson_({ok:true,status:'duplicate'});
      if(s.pending){if(Date.now()-s.pending.started<120000)return waJson_({ok:true,status:'busy'});
        s.pending=null;s.state='HUMAN_ACTIVE';if(s.lead)s.lead.confirmation='REVISAR';save();return waJson_({ok:true,status:'review'});}
      if(s.state==='HUMAN_ACTIVE')return waJson_({ok:true,status:'human'});
      if(s.events.length>=100){s.state='HUMAN_ACTIVE';save();return waJson_({ok:true,status:'human'});}
      s.events.push(v.id);save(); // durable at-most-once claim before processing
      const action=waAdvance_(z,v,p.contact,c,save);
      if(!action){save();return waJson_({ok:true,status:'human'});}
      const claim=Utilities.getUuid();s.pending={id:v.id,claim,started:Date.now(),phase:'reserved'};save();
      return waJson_({ok:true,status:'send',claim,action});
    }
    if(!s.pending||s.pending.id!==p.id||s.pending.claim!==p.claim)return waJson_({ok:true,status:'ignored'});
    if(p.op==='permit'&&s.pending.phase==='reserved'&&Date.now()-s.pending.started<120000){
      s.pending.phase='sending';save();return waJson_({ok:true,status:'permitted'});
    }
    if(p.op==='ack'&&s.pending.phase==='sending'&&['ACEPTADO_API','REVISAR'].includes(p.outcome)){
      s.pending=null;
      if(s.lead)s.lead.confirmation=p.outcome;
      if(p.outcome!=='ACEPTADO_API')s.state='HUMAN_ACTIVE';
      save();return waJson_({ok:true,status:'acknowledged'});
    }
    return waJson_({ok:true,status:'ignored'});
  }catch(_){return waJson_({ok:false});}
  finally{if(lock&&lock.hasLock())lock.releaseLock();}
}
