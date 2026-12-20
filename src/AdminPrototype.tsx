import { useState } from 'react'
import { BrandMark } from './SiteHeader'
import { evaluateAdminDemo, initialConcepts, initialServices, unitPrice, type Concept, type Service, type Unit } from './adminDemo'

const money = (value: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(value)
const modules = ['Catálogo de precios', 'Reglas de cálculo', 'Configurador de servicios'] as const
type Module = typeof modules[number]
const units: Unit[] = ['m²', 'm', 'pza']
const makeKey = () => crypto.randomUUID()

function UnitOptions() { return <>{units.map(u => <option key={u}>{u}</option>)}</> }

export function AdminPrototype() {
  const [concepts, setConcepts] = useState(initialConcepts)
  const [services, setServices] = useState(initialServices)
  const [section, setSection] = useState<Module>(modules[0])
  const [conceptId, setConceptId] = useState(initialConcepts[0].id)
  const [serviceId, setServiceId] = useState(initialServices[0].id)
  const [amount, setAmount] = useState('100')
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [status, setStatus] = useState('')
  const concept = concepts.find(c => c.id === conceptId)!
  const service = services.find(s => s.id === serviceId)!
  const result = evaluateAdminDemo(service, concepts, Number(amount), answers)

  const go = (next: Module) => { setSection(next); setStatus('') }
  const updateConcept = (patch: Partial<Concept>) => { setConcepts(list => list.map(c => c.id === conceptId ? { ...c, ...patch } : c)); setStatus('Cambios aplicados en esta sesión.') }
  const updateService = (patch: Partial<Service>) => { setServices(list => list.map(s => s.id === serviceId ? { ...s, ...patch } : s)); setStatus('Cambios aplicados en esta sesión.') }
  const addConcept = () => {
    const id = 'DEMO-' + String(concepts.length + 1).padStart(2, '0')
    setConcepts(list => [...list, { id, name: 'Nuevo concepto de ejemplo', unit: 'm²', enabled: false, materials: 0, labor: 0, equipment: 0, markup: 0 }])
    setConceptId(id); setStatus('Concepto de ejemplo agregado; completa sus datos.')
  }
  const addService = () => {
    const id = 'SERV-DEMO-' + String(services.length + 1).padStart(2, '0')
    setServices(list => [...list, { id, name: 'Nuevo servicio de ejemplo', unit: 'm²', base: '', questions: [] }])
    setServiceId(id); setAnswers({}); setStatus('Servicio agregado; selecciona su concepto base.')
  }
  const addQuestion = () => updateService({ questions: [...service.questions, { id: makeKey(), label: 'Nueva pregunta', options: [{ id: makeKey(), label: 'No', mapping: 'none' }, { id: makeKey(), label: 'Sí', mapping: 'review' }] }] })
  const compatible = concepts.filter(c => c.unit === service.unit)
  const reset = () => {
    setConcepts(initialConcepts); setServices(initialServices); setConceptId(initialConcepts[0].id); setServiceId(initialServices[0].id); setAmount('100'); setAnswers({}); setStatus('Datos ficticios restablecidos.')
  }

  return <div className="admin-demo">
    <header className="admin-header">
      <a href="../" className="admin-brand" aria-label="FRACXA, volver al portal"><BrandMark /></a>
      <div className="admin-header-links"><a href="../presupuestos/">Ver simulador público</a><a href="../">Volver al portal</a></div>
    </header>
    <div className="admin-shell">
      <aside className="admin-sidebar">
        <p className="admin-sidebar-title">Presupuestos</p>
        <nav aria-label="Módulos administrativos">
          {modules.map((m, i) => <button key={m} className={section === m ? 'admin-nav active' : 'admin-nav'} aria-current={section === m ? 'page' : undefined} onClick={() => go(m)}><span>{['▤', 'ƒ', '≡'][i]}</span>{m}</button>)}
        </nav>
        <div className="admin-sidebar-note">Gestión comercial<br/><strong>Google Sheets existente</strong><small>Sin conexión en este ensayo.</small></div>
      </aside>
      <main className="admin-main">
        <div className="admin-page-heading"><div><p className="admin-eyebrow">Administración de presupuestos</p><h1>{section}</h1></div><button className="admin-secondary" onClick={reset}>Restablecer ejemplo</button></div>
        <div className="admin-notice"><strong>Prototipo de ensayo · acceso por enlace</strong><span>No es un área privada autenticada. Todos los datos y precios son ficticios; los cambios se pierden al recargar. No introducir información real.</span></div>
        <p className="admin-status" role="status">{status}</p>

        {section === modules[0] && <>
          <div className="admin-metrics"><div><span>Conceptos de ejemplo</span><strong>{concepts.length}</strong></div><div><span>Activos</span><strong>{concepts.filter(c => c.enabled).length}</strong></div><div><span>Servicios configurados</span><strong>{services.length}</strong></div></div>
          <div className="admin-split">
            <section className="admin-panel">
              <div className="admin-panel-head"><h2>Catálogo</h2><button className="admin-primary" onClick={addConcept}>+ Agregar concepto</button></div>
              <div className="admin-table-scroll"><table className="admin-table"><thead><tr><th>Clave y concepto</th><th>Precio unitario</th><th>Estado</th></tr></thead><tbody>
                {concepts.map(c => <tr key={c.id} className={c.id === conceptId ? 'selected' : ''}><td><button className="admin-table-link" onClick={() => { setConceptId(c.id); setStatus('') }}><small>{c.id} · {c.unit}</small><strong>{c.name || 'Sin nombre'}</strong></button></td><td>{money(unitPrice(c))}</td><td><span className={c.enabled ? 'admin-pill enabled' : 'admin-pill'}>{c.enabled ? 'Activo' : 'Inactivo'}</span></td></tr>)}
              </tbody></table></div>
            </section>
            <section className="admin-panel">
              <div className="admin-panel-head"><h2>Editar concepto</h2><span className="admin-code">{concept.id}</span></div>
              <label>Nombre <input value={concept.name} maxLength={100} onChange={e => updateConcept({ name: e.target.value })} /></label>
              <div className="admin-fields"><label>Unidad<select value={concept.unit} onChange={e => updateConcept({ unit: e.target.value as Unit })}><UnitOptions /></select></label><label>Disponibilidad<select value={concept.enabled ? 'yes' : 'no'} onChange={e => updateConcept({ enabled: e.target.value === 'yes' })}><option value="yes">Activo</option><option value="no">Inactivo</option></select></label></div>
              <div className="admin-total"><span>Precio de ejemplo por {concept.unit}</span><strong>{money(unitPrice(concept))}</strong><small>MXN sin IVA · ficticio</small></div>
              <button className="admin-primary" onClick={() => go(modules[1])}>Editar regla de cálculo</button>
            </section>
          </div>
        </>}

        {section === modules[1] && <div className="admin-split rules">
          <section className="admin-panel"><h2>Parámetros del concepto</h2><p>Ejercicio simplificado; no representa un análisis de precios unitarios aprobado.</p>
            <label>Concepto<select value={conceptId} onChange={e => setConceptId(e.target.value)}>{concepts.map(c => <option key={c.id} value={c.id}>{c.id} · {c.name}</option>)}</select></label>
            <div className="admin-fields">
              {([['materials', 'Materiales'], ['labor', 'Mano de obra'], ['equipment', 'Herramienta y equipo'], ['markup', 'Recargo de ejemplo (%)']] as const).map(([key, label]) => <label key={key}>{label}<input type="number" min="0" max={key === 'markup' ? 1000 : 1000000} step="0.01" value={concept[key]} onChange={e => { const v = Number(e.target.value); if (Number.isFinite(v)) updateConcept({ [key]: Math.max(0, Math.min(key === 'markup' ? 1000 : 1000000, v)) }) }} /></label>)}
            </div>
            <button className="admin-primary" onClick={() => go(modules[2])}>Probar en configurador</button>
          </section>
          <section className="admin-panel"><h2>Resultado de la regla</h2>
            <div className="admin-receipt"><div><span>Materiales</span><strong>{money(concept.materials)}</strong></div><div><span>Mano de obra</span><strong>{money(concept.labor)}</strong></div><div><span>Herramienta y equipo</span><strong>{money(concept.equipment)}</strong></div><div><span>Base de ejemplo</span><strong>{money(concept.materials + concept.labor + concept.equipment)}</strong></div><div><span>Recargo de ejemplo ({concept.markup} %)</span><strong>{money(unitPrice(concept) - concept.materials - concept.labor - concept.equipment)}</strong></div></div>
            <div className="admin-total"><span>Precio unitario resultante</span><strong>{money(unitPrice(concept))}</strong><small>MXN / {concept.unit} · sin IVA · ficticio</small></div>
            <p>Los cambios se reflejan en el catálogo y en la vista de prueba de los servicios de esta sesión.</p>
          </section>
        </div>}

        {section === modules[2] && <div className="admin-split service">
          <section className="admin-panel"><div className="admin-panel-head"><h2>Definir servicio y opciones</h2><button className="admin-secondary" onClick={addService}>+ Servicio</button></div>
            <label>Servicio<select value={serviceId} onChange={e => { setServiceId(e.target.value); setAnswers({}) }}>{services.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}</select></label>
            <label>Nombre del servicio<input value={service.name} maxLength={100} onChange={e => updateService({ name: e.target.value })} /></label>
            <div className="admin-fields"><label>Unidad de cantidad<select value={service.unit} onChange={e => { updateService({ unit: e.target.value as Unit, base: '' }); setAnswers({}) }}><UnitOptions /></select></label><label>Concepto base<select value={service.base} onChange={e => updateService({ base: e.target.value })}><option value="">Seleccionar</option>{compatible.map(c => <option key={c.id} value={c.id}>{c.id} · {c.name}{c.enabled ? '' : ' (inactivo)'}</option>)}</select></label></div>
            <div className="admin-panel-head question-heading"><h2>Preguntas y opciones</h2><button className="admin-secondary" onClick={addQuestion}>+ Pregunta</button></div>
            {service.questions.map(q => {
              const patch = (change: Partial<typeof q>) => updateService({ questions: service.questions.map(item => item.id === q.id ? { ...item, ...change } : item) })
              return <fieldset key={q.id} className="admin-question">
                <div className="admin-panel-head"><label>Pregunta<input value={q.label} maxLength={120} onChange={e => patch({ label: e.target.value })} /></label><button className="admin-text-button" onClick={() => updateService({ questions: service.questions.filter(x => x.id !== q.id) })}>Quitar</button></div>
                <div className="admin-option-head"><span>Respuesta visible</span><span>Regla asociada</span></div>
                {q.options.map(o => <div className="admin-option" key={o.id}>
                  <input aria-label="Texto de respuesta" value={o.label} maxLength={60} onChange={e => patch({ options: q.options.map(x => x.id === o.id ? { ...x, label: e.target.value } : x) })}/>
                  <select aria-label={'Regla para ' + o.label} value={o.mapping} onChange={e => patch({ options: q.options.map(x => x.id === o.id ? { ...x, mapping: e.target.value } : x) })}><option value="none">Sin concepto extra</option><option value="review">Revisión técnica</option>{compatible.map(c => <option key={c.id} value={c.id}>{c.id}{c.enabled ? '' : ' (inactivo)'}</option>)}{!['none','review',...compatible.map(c => c.id)].includes(o.mapping) && <option value={o.mapping}>No compatible</option>}</select>
                  <button className="admin-text-button" aria-label={'Quitar respuesta ' + o.label} disabled={q.options.length <= 2} onClick={() => patch({ options: q.options.filter(x => x.id !== o.id) })}>×</button>
                </div>)}
                <button className="admin-secondary" onClick={() => patch({ options: [...q.options, { id: makeKey(), label: 'Otra opción', mapping: 'review' }] })}>+ Opción</button>
              </fieldset>
            })}
          </section>
          <section className="admin-panel admin-test"><p className="admin-eyebrow">Vista de prueba</p><h2>{service.name || 'Servicio sin nombre'}</h2><p>Así se presentarán las opciones cerradas. No se modifica el simulador público.</p>
            <label>Cantidad ({service.unit})<input type="number" min="1" max="1000" step={service.unit === 'pza' ? 1 : 0.01} value={amount} onChange={e => setAmount(e.target.value)} /></label>
            {service.questions.map(q => <label key={q.id}>{q.label || 'Pregunta sin nombre'}<select value={answers[q.id] ?? ''} onChange={e => setAnswers(a => ({ ...a, [q.id]: e.target.value }))}><option value="">Selecciona una opción</option>{q.options.map(o => <option key={o.id} value={o.id}>{o.label || 'Sin etiqueta'}</option>)}</select></label>)}
            {result.kind === 'total' ? <><div className="admin-receipt">{result.rows.map(r => <div key={r.id}><span>{r.name}</span><strong>{money(r.subtotal)}</strong></div>)}</div><div className="admin-total"><span>Estimación de prueba sin IVA</span><strong>{money(result.total)}</strong><small>Importe ficticio, no cotización</small></div></> : <div className="admin-review">{result.message}</div>}
            <p>Únicamente se envían solicitudes comerciales cuando el cliente decide pedir una cotización formal. No hay envío en este prototipo.</p>
          </section>
        </div>}
      </main>
    </div>
  </div>
}
