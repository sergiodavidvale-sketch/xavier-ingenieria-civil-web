import { useState } from 'react'
import { BrandMark } from './SiteHeader'
import { ProjectAdmin, ProjectLibrary } from './ProjectAdmin'
import './projects.css'
import { adopted, approve, calculateApu, demoDate, groups, initialConcepts, initialServices, newConcept, parameterInfo, restore, revise, saveDraft, sendReview, evaluateAdminDemo, value, type Apu, type Concept, type Resource, type Service, type Unit, type Value } from './adminDemo'

const money=(n:number)=>Number.isFinite(n)?new Intl.NumberFormat('es-MX',{style:'currency',currency:'MXN'}).format(n):'—'
const num=(n:number|null)=>n===null||!Number.isFinite(n)?'—':new Intl.NumberFormat('es-MX',{maximumFractionDigits:6}).format(n)
const modules=['Catálogo de precios','Reglas de cálculo','Configurador de servicios','Proyectos','Biblioteca multimedia'] as const
type Module=typeof modules[number]
const units:Unit[]=['m²','m','pza']
const key=()=>crypto.randomUUID()
function UnitOptions(){return <>{units.map(u=><option key={u}>{u}</option>)}</>}
function Status({c}:{c:Concept}){return <span className={'admin-pill '+(c.phase==='aprobado'?'enabled':c.phase==='revisión'?'reviewing':'draft')}>{c.phase==='aprobado'?'Aprobado':c.phase==='revisión'?'En revisión':c.dirty?'Borrador · sin guardar':'Borrador'}</span>}

function ValueEditor({label,v,onChange,linked}:{label:string;v:Value;onChange:(v:Value)=>void;linked?:number}){
  return <div className="apu-value-grid">
    <span className="apu-reference">{num(v.reference)}</span>
    {linked===undefined?<input type="number" min="0" step="any" aria-label={label+' propuesta'} value={v.proposal} onChange={e=>onChange({...v,proposal:e.target.value})}/>:<span className="apu-reference" title="Calculado a partir de parámetros">{num(linked)}</span>}
    <div className="apu-adjust"><input type="number" min="0" step="any" aria-label={label+' ajuste'} placeholder="Heredar" value={v.adjustment} onChange={e=>onChange({...v,adjustment:e.target.value})}/>{v.adjustment!==''&&<button type="button" className="admin-text-button" onClick={()=>onChange({...v,adjustment:''})} aria-label={'Restaurar '+label}>↺</button>}</div>
    <strong className="apu-adopted">{num(adopted(v,linked))}</strong>
  </div>
}

export function AdminPrototype(){
  const [concepts,setConcepts]=useState(initialConcepts)
  const [services,setServices]=useState(initialServices)
  const [section,setSection]=useState<Module>(modules[0])
  const [projectReturn,setProjectReturn]=useState<string|null>(null)
  const [conceptId,setConceptId]=useState(initialConcepts[0].id)
  const [serviceId,setServiceId]=useState(initialServices[0].id)
  const [amount,setAmount]=useState('100')
  const [answers,setAnswers]=useState<Record<string,string>>({})
  const [status,setStatus]=useState('')
  const [query,setQuery]=useState('')
  const [filter,setFilter]=useState('all')
  const [reason,setReason]=useState('')
  const [importOpen,setImportOpen]=useState(false)
  const concept=concepts.find(c=>c.id===conceptId)!
  const a=concept.draft
  const calc=calculateApu(a)
  const published=concept.published
  const approvedPrice=published?calculateApu(published.apu).price:undefined
  const service=services.find(s=>s.id===serviceId)!
  const result=evaluateAdminDemo(service,concepts,Number(amount),answers)
  const go=(m:Module)=>{setSection(m);setStatus('');setProjectReturn(null)}
  const selectConcept=(id:string)=>{setConceptId(id);setReason('');setStatus('')}
  const setConcept=(next:Concept,msg:string)=>{setConcepts(list=>list.map(c=>c.id===next.id?next:c));setStatus(msg)}
  const updateApu=(patch:Partial<Apu>)=>setConcept(revise(concept,patch),'Cambio en borrador; la versión aprobada permanece intacta.')
  const updateResource=(id:string,patch:Partial<Resource>)=>updateApu({resources:a.resources.map(r=>r.id===id?{...r,...patch}:r)})
  const updateService=(patch:Partial<Service>)=>{setServices(list=>list.map(s=>s.id===serviceId?{...s,...patch}:s));setStatus('Configuración de ensayo actualizada.')}
  const addConcept=(imported=false)=>{
    const id='DEMO-'+String(concepts.length+1).padStart(2,'0')
    setConcepts(list=>[...list,newConcept(id,imported)]);selectConcept(id);setQuery('');setFilter('all');setImportOpen(false);setStatus(imported?'Lote ficticio incorporado como borrador, no aprobado.':'Concepto agregado como borrador.')
  }
  const addService=()=>{const id='SERV-DEMO-'+String(services.length+1).padStart(2,'0');setServices(list=>[...list,{id,name:'Nuevo servicio de ejemplo',unit:'m²',base:'',questions:[]}]);setServiceId(id);setAnswers({});setStatus('Servicio de ejemplo agregado; selecciona su concepto base.')}
  const addQuestion=()=>updateService({questions:[...service.questions,{id:key(),label:'Nueva pregunta',options:[{id:key(),label:'No',mapping:'none'},{id:key(),label:'Sí',mapping:'review'}]}]})
  const compatible=concepts.filter(c=>c.published?.apu.unit===service.unit||c.draft.unit===service.unit)
  const selectLabel=(c:Concept)=>c.id+' · '+(c.published?.apu.name??c.draft.name)+(c.published?' · V'+c.published.number+' '+(c.published.apu.enabled?'':'(inactivo)'):' (sin versión aprobada)')
  const reset=()=>{setConcepts(initialConcepts);setServices(initialServices);setConceptId(initialConcepts[0].id);setServiceId(initialServices[0].id);setAmount('100');setAnswers({});setStatus('Datos ficticios restablecidos.');setReason('');setQuery('');setFilter('all');setImportOpen(false)}
  const date=()=>new Date().toLocaleString('es-MX',{timeZone:'America/Mexico_City'})
  const visible=concepts.filter(c=>(filter==='all'||c.phase===filter)&&[c.id,c.draft.name,c.draft.family].some(v=>v.toLowerCase().includes(query.toLowerCase())))
  return <div className="admin-demo">
    <header className="admin-header"><a href="../" className="admin-brand" aria-label="FRACXA, volver al portal"><BrandMark/></a><div className="admin-header-links"><a href="../presupuestos/">Ver simulador público</a><a href="../">Volver al portal</a></div></header>
    <div className="admin-shell">
      <aside className="admin-sidebar"><p className="admin-sidebar-title">Administración FRACXA</p><nav aria-label="Módulos administrativos">{modules.map((m,i)=><button key={m} className={section===m?'admin-nav active':'admin-nav'} aria-current={section===m?'page':undefined} onClick={()=>go(m)}><span>{['▤','ƒ','≡','▣','▧'][i]}</span>{m}</button>)}</nav><div className="admin-sidebar-note">Gestión comercial<br/><strong>Google Sheets existente</strong><small>Sin conexión en este ensayo.</small></div></aside>
      <main className="admin-main">
        <div className="admin-page-heading"><div><p className="admin-eyebrow">Administración unificada · Ensayo</p><h1>{section}</h1></div>{section!==modules[3]&&section!==modules[4]&&<button className="admin-secondary" onClick={reset}>Restablecer ejemplo</button>}</div>
        <div className="admin-notice"><strong>Prototipo de ensayo · acceso por enlace</strong><span>Sin autenticación. Solo datos ficticios. {section===modules[3]||section===modules[4]?"Proyectos: administrador único de ensayo. Guardado local; no publicar datos reales.":"Presupuestos: los cambios se pierden al recargar."}</span></div>
        <p className="admin-status" role="status">{status}</p>
        {section===modules[3]&&<ProjectAdmin resumeId={projectReturn} onOpenLibrary={id=>{setProjectReturn(id);setSection(modules[4]);setStatus('')}}/>}
        {section===modules[4]&&<ProjectLibrary resumeId={projectReturn} onReturn={projectReturn?()=>{setSection(modules[3]);setStatus('')}:undefined}/>}
        {section===modules[0]&&<>
          <div className="admin-metrics"><div><span>Conceptos de ejemplo</span><strong>{concepts.length}</strong></div><div><span>Vigentes y activos</span><strong>{concepts.filter(c=>c.published?.apu.enabled).length}</strong></div><div><span>Borradores / revisión</span><strong>{concepts.filter(c=>c.phase!=='aprobado').length}</strong></div></div>
          <section className="admin-panel">
            <div className="admin-panel-head"><h2>Catálogo</h2><div className="apu-actions"><button className="admin-secondary" onClick={()=>setImportOpen(!importOpen)}>{importOpen?'Cerrar carga de prueba':'Simular carga de lote'}</button><button className="admin-primary" onClick={()=>addConcept()}>+ Agregar concepto</button></div></div>
            {importOpen&&<div className="apu-import"><h3>Vista previa de carga ficticia</h3><p>Un concepto nuevo, un recurso. No se lee ni carga el Excel real; la futura importación deberá validar claves, unidades, recursos y conciliar precios.</p><div className="apu-actions"><button className="admin-primary" onClick={()=>addConcept(true)}>Añadir lote ficticio como borrador</button><button className="admin-secondary" onClick={()=>setImportOpen(false)}>Cancelar</button></div></div>}
            <div className="apu-search"><label>Buscar clave, concepto o familia<input value={query} onChange={e=>setQuery(e.target.value)} placeholder="Ej. DEMO-01"/></label><label>Estado<select value={filter} onChange={e=>setFilter(e.target.value)}><option value="all">Todos</option><option value="borrador">Borrador</option><option value="revisión">En revisión</option><option value="aprobado">Aprobado</option></select></label></div>
            <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Clave / concepto</th><th>Familia / unidad</th><th>PU borrador</th><th>PU vigente</th><th>Estado</th></tr></thead><tbody>{visible.map(c=>{const d=calculateApu(c.draft);return <tr key={c.id} className={c.id===conceptId?'selected':''}><td><button className="admin-table-link" onClick={()=>selectConcept(c.id)}><small>{c.id}</small><strong>{c.draft.name||'Sin nombre'}</strong></button></td><td>{c.draft.family}<br/><small>{c.draft.unit}</small></td><td>{d.valid?money(d.price):'Revisar'}</td><td>{c.published?money(calculateApu(c.published.apu).price)+' · V'+c.published.number:'—'}</td><td><Status c={c}/></td></tr>})}</tbody></table>{visible.length===0&&<p>No hay conceptos que coincidan.</p>}</div>
          </section>
          <section className="admin-panel apu-detail"><div className="admin-panel-head"><h2>Ficha del concepto · {concept.id}</h2><Status c={concept}/></div>
            <div className="apu-detail-grid"><label>Nombre<input value={a.name} maxLength={100} onChange={e=>updateApu({name:e.target.value})}/></label><label>Familia<input value={a.family} onChange={e=>updateApu({family:e.target.value})}/></label><label>Unidad de obra<select value={a.unit} onChange={e=>updateApu({unit:e.target.value as Unit})}><UnitOptions/></select></label><label>Disponibilidad propuesta<select value={a.enabled?'yes':'no'} onChange={e=>updateApu({enabled:e.target.value==='yes'})}><option value="yes">Activo</option><option value="no">Inactivo</option></select></label><label>Origen / versión fuente<input value={a.source} onChange={e=>updateApu({source:e.target.value})}/></label><label>Fecha de referencia<input type="date" value={a.date} onChange={e=>updateApu({date:e.target.value})}/></label><label className="apu-wide">Alcance<textarea rows={2} value={a.scope} onChange={e=>updateApu({scope:e.target.value})}/></label><label className="apu-wide">Exclusiones<textarea rows={2} value={a.exclusions} onChange={e=>updateApu({exclusions:e.target.value})}/></label></div>
            <div className="apu-summary"><div><span>Recursos</span><strong>{a.resources.length}</strong></div><div><span>Precio vigente</span><strong>{approvedPrice===undefined?'Sin aprobar':money(approvedPrice)}</strong></div><div><span>Precio calculado de ensayo</span><strong>{calc.valid?money(calc.price):'Revisar'}</strong></div></div>
            <div className="apu-actions"><button className="admin-primary" onClick={()=>go(modules[1])}>Ver recursos y reglas de cálculo</button></div>
          </section>
        </>}
        {section===modules[1]&&<>
          <section className="admin-panel"><div className="admin-panel-head"><h2>Ficha de análisis unitario</h2><Status c={concept}/></div>
            <label>Concepto<select value={conceptId} onChange={e=>selectConcept(e.target.value)}>{concepts.map(c=><option key={c.id} value={c.id}>{c.id} · {c.draft.name}</option>)}</select></label>
            <div className="apu-legend"><span>Referencia original = solo lectura</span><span>Propuesta/ajuste = editable</span><span>Adoptado e importe = calculado</span></div>
            <p>Deja el ajuste vacío para heredar la propuesta. Un cero explícito no equivale a un campo vacío. El ajuste tiene prioridad sobre la regla vinculada.</p>
            <div className="apu-overflow"><table className="apu-params"><thead><tr><th>Parámetro y explicación</th><th><div className="apu-value-grid apu-head"><span>Referencia</span><span>Propuesta</span><span>Ajuste manual</span><span>Adoptado</span></div></th></tr></thead><tbody>{parameterInfo.map(p=><tr key={p.key}><td><strong>{p.label}</strong><small>{p.unit} · {p.help}</small></td><td><ValueEditor label={p.label} v={a.params[p.key]} onChange={v=>updateApu({params:{...a.params,[p.key]:v}})}/></td></tr>)}</tbody></table></div>
          </section>
          <section className="admin-panel apu-detail">
            <div className="admin-panel-head"><h2>Recursos del concepto</h2><button className="admin-primary" onClick={()=>updateApu({resources:[...a.resources,{id:key(),name:'Nuevo recurso de ejemplo',group:'Materiales',unit:'kg',link:'fixed',coefficient:value(1,null),cost:value(0,null),source:'Captura manual ficticia',date:demoDate}]})}>+ Recurso</button></div>
            <p>Cada importe es coeficiente por costo adoptado, redondeado a centavos. Los enlaces a consumo y rendimiento se recalculan salvo ajuste manual.</p>
            {calc.rows.map(r=><fieldset key={r.id} className="apu-resource"><legend>{r.name||'Recurso sin nombre'} · {r.group}</legend>
              <div className="apu-resource-fields"><label>Recurso<input value={r.name} onChange={e=>updateResource(r.id,{name:e.target.value})}/></label><label>Grupo<select value={r.group} onChange={e=>updateResource(r.id,{group:e.target.value as Resource['group']})}>{groups.map(g=><option key={g}>{g}</option>)}</select></label><label>Unidad del recurso<input value={r.unit} onChange={e=>updateResource(r.id,{unit:e.target.value})}/></label><label>Origen / referencia<input value={r.source} onChange={e=>updateResource(r.id,{source:e.target.value})}/></label><label>Fecha<input type="date" value={r.date} onChange={e=>updateResource(r.id,{date:e.target.value})}/></label><label>Cálculo de coeficiente<select value={r.link} onChange={e=>updateResource(r.id,{link:e.target.value as Resource['link']})}><option value="fixed">Cantidad fija</option><option value="consumption">Consumo × (1 + merma)</option><option value="yield">1 ÷ rendimiento</option></select></label></div>
              <div className="apu-overflow"><table className="apu-params"><thead><tr><th>Variable</th><th><div className="apu-value-grid apu-head"><span>Referencia</span><span>Propuesta</span><span>Ajuste manual</span><span>Adoptado</span></div></th></tr></thead><tbody><tr><td>Coeficiente<br/><small>{r.unit} / {a.unit}</small></td><td><ValueEditor label={r.name+' coeficiente'} v={r.coefficient} linked={r.link==='fixed'?undefined:r.calculatedProposal} onChange={v=>updateResource(r.id,{coefficient:v})}/></td></tr><tr><td>Costo unitario<br/><small>MXN / {r.unit}</small></td><td><ValueEditor label={r.name+' costo'} v={r.cost} onChange={v=>updateResource(r.id,{cost:v})}/></td></tr></tbody></table></div>
              <div className="admin-panel-head"><button className="admin-text-button" onClick={()=>updateApu({resources:a.resources.filter(x=>x.id!==r.id)})}>Quitar recurso del borrador</button><strong>Importe: {money(r.subtotal)}</strong></div>
            </fieldset>)}
          </section>
          <div className="admin-split rules apu-detail"><section className="admin-panel"><h2>Resultado del borrador</h2><div className="admin-receipt">{groups.map(g=><div key={g}><span>{g}</span><strong>{money(calc.totals[g])}</strong></div>)}<div><span>Costo directo</span><strong>{money(calc.direct)}</strong></div><div><span>Utilidad de ejemplo ({num(adopted(a.params.markup))} %)</span><strong>{money(calc.markup)}</strong></div></div><div className="admin-total"><span>Precio unitario calculado · MXN / {a.unit} · sin IVA</span><strong>{calc.valid?money(calc.price):'Revisar datos'}</strong><small>{approvedPrice===undefined?'No hay precio vigente': 'Vigente '+money(approvedPrice)+' · variación '+money(calc.price-approvedPrice)}</small></div>{!calc.valid&&<p className="admin-review">Completa alcance, fuentes y recursos; verifica valores no negativos, rendimiento positivo y precio mayor a cero.</p>}</section>
          <section className="admin-panel"><h2>Control de aprobación</h2><Status c={concept}/><p>Una modificación no cambia la versión vigente. Estas acciones son simuladas y no publican al portal.</p>
            <label>Motivo de aprobación / cambio<input value={reason} onChange={e=>setReason(e.target.value)} placeholder="Ej. Ajuste de rendimiento de prueba"/></label>
            <div className="apu-actions"><button className="admin-secondary" disabled={!calc.valid||concept.phase!=='borrador'||!concept.dirty} onClick={()=>setConcept(saveDraft(concept),'Borrador guardado en esta sesión.')}>Guardar borrador</button><button className="admin-secondary" disabled={!calc.valid||concept.phase!=='borrador'||concept.dirty} onClick={()=>setConcept(sendReview(concept),'Versión enviada a revisión de ensayo.')}>Enviar a revisión</button><button className="admin-primary" disabled={concept.phase!=='revisión'||!reason.trim()||!calc.valid} onClick={()=>{setConcept(approve(concept,reason,date()),'Versión aprobada de ensayo; el configurador utiliza ahora este precio.');setReason('')}}>Aprobar versión de ensayo</button></div>
            <h3>Versiones de la sesión</h3>
            {[...(published?[published]:[]),...concept.history.slice().reverse()].map(v=><div className="apu-history" key={v.number}><div><strong>V{v.number} · {money(calculateApu(v.apu).price)} {v.number===published?.number?'· Vigente':''}</strong><small>{v.date} · {v.reason} · Responsable de ensayo</small></div>{v.number!==published?.number&&<button className="admin-text-button" onClick={()=>setConcept(restore(concept,v.number),'Versión anterior recuperada como borrador; vigente intacta.')}>Recuperar como borrador</button>}</div>)}
            {!published&&<p>Sin versión aprobada.</p>}
            <button className="admin-primary" onClick={()=>go(modules[2])}>Probar versión vigente en configurador</button>
          </section></div>
        </>}
        {section===modules[2]&&<div className="admin-split service">
          <section className="admin-panel"><div className="admin-panel-head"><h2>Definir servicio y opciones</h2><button className="admin-secondary" onClick={addService}>+ Servicio</button></div>
            <label>Servicio<select value={serviceId} onChange={e=>{setServiceId(e.target.value);setAnswers({})}}>{services.map(s=><option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
            <label>Nombre del servicio<input value={service.name} maxLength={100} onChange={e=>updateService({name:e.target.value})}/></label>
            <div className="admin-fields"><label>Unidad de cantidad<select value={service.unit} onChange={e=>{updateService({unit:e.target.value as Unit,base:''});setAnswers({})}}><UnitOptions/></select></label><label>Concepto base<select value={service.base} onChange={e=>updateService({base:e.target.value})}><option value="">Seleccionar</option>{compatible.map(c=><option key={c.id} value={c.id}>{selectLabel(c)}</option>)}{service.base&&!compatible.some(c=>c.id===service.base)&&<option value={service.base}>No compatible</option>}</select></label></div>
            <div className="admin-panel-head question-heading"><h2>Preguntas y opciones</h2><button className="admin-secondary" onClick={addQuestion}>+ Pregunta</button></div>
            {service.questions.map(q=>{const patch=(change:Partial<typeof q>)=>updateService({questions:service.questions.map(item=>item.id===q.id?{...item,...change}:item)});return <fieldset key={q.id} className="admin-question"><div className="admin-panel-head"><label>Pregunta<input value={q.label} maxLength={120} onChange={e=>patch({label:e.target.value})}/></label><button className="admin-text-button" onClick={()=>updateService({questions:service.questions.filter(x=>x.id!==q.id)})}>Quitar</button></div><div className="admin-option-head"><span>Respuesta visible</span><span>Regla asociada</span></div>{q.options.map(o=><div className="admin-option" key={o.id}><input aria-label="Texto de respuesta" value={o.label} maxLength={60} onChange={e=>patch({options:q.options.map(x=>x.id===o.id?{...x,label:e.target.value}:x)})}/><select aria-label={'Regla para '+o.label} value={o.mapping} onChange={e=>patch({options:q.options.map(x=>x.id===o.id?{...x,mapping:e.target.value}:x)})}><option value="none">Sin concepto extra</option><option value="review">Revisión técnica</option>{compatible.map(c=><option key={c.id} value={c.id}>{c.id}{c.published?' · V'+c.published.number:' · Sin aprobar'}</option>)}{!['none','review',...compatible.map(c=>c.id)].includes(o.mapping)&&<option value={o.mapping}>No compatible</option>}</select><button className="admin-text-button" aria-label={'Quitar respuesta '+o.label} disabled={q.options.length<=2} onClick={()=>patch({options:q.options.filter(x=>x.id!==o.id)})}>×</button></div>)}<button className="admin-secondary" onClick={()=>patch({options:[...q.options,{id:key(),label:'Otra opción',mapping:'review'}]})}>+ Opción</button></fieldset>})}
          </section>
          <section className="admin-panel admin-test"><p className="admin-eyebrow">Vista de prueba · versiones aprobadas</p><h2>{service.name||'Servicio sin nombre'}</h2><p>Solo utiliza conceptos con una versión vigente aprobada y activa. Los borradores no cambian esta estimación. El prototipo utiliza una cantidad común por servicio.</p><label>Cantidad ({service.unit})<input type="number" min="1" max="1000" step={service.unit==='pza'?1:0.01} value={amount} onChange={e=>setAmount(e.target.value)}/></label>{service.questions.map(q=><label key={q.id}>{q.label||'Pregunta sin nombre'}<select value={answers[q.id]??''} onChange={e=>setAnswers(x=>({...x,[q.id]:e.target.value}))}><option value="">Selecciona una opción</option>{q.options.map(o=><option key={o.id} value={o.id}>{o.label||'Sin etiqueta'}</option>)}</select></label>)}{result.kind==='total'?<><div className="admin-receipt">{result.rows.map(r=><div key={r.id}><span>{r.name}<br/><small>{r.id} · V{r.version} · cantidad × {money(r.price)}</small></span><strong>{money(r.subtotal)}</strong></div>)}</div><div className="admin-total"><span>Estimación de prueba sin IVA</span><strong>{money(result.total)}</strong><small>Importe ficticio, no cotización</small></div></>:<div className="admin-review">{result.message}</div>}<p>No hay envío de solicitudes ni conexión al simulador público.</p></section>
        </div>}
      </main>
    </div>
  </div>
}



