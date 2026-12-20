import { useEffect, useRef, useState } from 'react'
import { DEMO_MAX_AREA, DEMO_MIN_AREA, evaluateDemo, initialBudget, type BudgetInputs, type DemoOutcome } from './budgetDemo'

type View = 'service' | 'details' | 'review' | 'result' | 'contact' | 'complete'
const steps = ['Servicio', 'Características', 'Estimación', 'Contacto (opcional)'] as const
const formatArea = (area: number) => new Intl.NumberFormat('es-MX', { maximumFractionDigits: 2 }).format(area)
const formatMoney = (amount: number) => new Intl.NumberFormat('es-MX', { style: 'currency', currency: 'MXN' }).format(amount)

function ScopeSummary({ outcome }: { outcome: Extract<DemoOutcome, { kind: 'estimate' }> }) {
  return (
    <div className="budget-scope">
      <p>Alcance de los trabajos</p>
      {outcome.removal && <div><span>Retiro de impermeabilización existente</span><strong>{formatArea(outcome.area)} m²</strong></div>}
      <div><span>Suministro e instalación de membrana prefabricada</span><strong>{formatArea(outcome.area)} m²</strong></div>
    </div>
  )
}

export function BudgetSimulator() {
  const [input, setInput] = useState<BudgetInputs>(initialBudget)
  const [view, setView] = useState<View>('service')
  const [error, setError] = useState('')
  const [outcome, setOutcome] = useState<Exclude<DemoOutcome, { kind: 'invalid' }> | null>(null)
  const heading = useRef<HTMLHeadingElement>(null)
  const interacted = useRef(false)
  const currentStep = view === 'service' ? 0 : view === 'details' ? 1 : view === 'contact' || view === 'complete' ? 3 : 2

  useEffect(() => {
    if (interacted.current) heading.current?.focus()
  }, [view])

  function change<K extends keyof BudgetInputs>(key: K, value: BudgetInputs[K]) {
    setInput(current => ({ ...current, [key]: value }))
    setError('')
    setOutcome(null)
  }

  function go(next: View) {
    interacted.current = true
    setError('')
    setView(next)
  }

  function reviewDetails() {
    const next = evaluateDemo(input)
    if (next.kind === 'invalid') {
      setError(next.message)
      return
    }
    setOutcome(next)
    go('review')
  }

  function showResult() {
    const next = evaluateDemo(input)
    if (next.kind === 'invalid') {
      setError(next.message)
      return
    }
    setOutcome(next)
    go('result')
  }

  function restart() {
    setInput(initialBudget)
    setOutcome(null)
    go('service')
  }

  const serviceName = input.service === 'waterproofing' ? 'Impermeabilización' : 'Otro servicio'
  const removalName = input.removal === 'yes' ? 'Sí, requiere retiro' : input.removal === 'no' ? 'No requiere retiro' : input.removal === 'unknown' ? 'Por confirmar' : 'Sin seleccionar'
  const systemName = input.system === 'membrane' ? 'Membrana prefabricada de 5 años' : input.system === 'unknown' ? 'Por confirmar' : 'Sin seleccionar'

  return (
    <section className="budget-simulator section" id="simulador" aria-labelledby="budget-title">
      <div className="container">
        <div className="budget-simulator__intro">
          <div>
            <p className="eyebrow"><span /> Estimación de obra</p>
            <h1 id="budget-title">Simula tu <em>presupuesto.</em></h1>
          </div>
          <p>Selecciona lo que necesitas y conoce el alcance de tu trabajo antes de solicitar una cotización formal.</p>
        </div>
        <div className="budget-demo-note">
          <strong>Entorno de ensayo</strong>
          <span>Importes ficticios. No es una cotización y no se envían ni almacenan solicitudes. Usa únicamente datos de ejemplo.</span>
        </div>
        <div className="budget-layout">
          <div className="budget-panel">
            <ol className="budget-steps" aria-label="Progreso de la simulación">
              {steps.map((step, index) => (
                <li key={step} className={index <= currentStep ? 'budget-steps__active' : ''} aria-current={index === currentStep ? 'step' : undefined}>
                  <span>{index < currentStep ? '✓' : index + 1}</span>{step}
                </li>
              ))}
            </ol>

            {view === 'service' && (
              <form className="budget-form" onSubmit={event => { event.preventDefault(); if (input.service === 'other') reviewDetails(); else go('details') }}>
                <h3 ref={heading} tabIndex={-1}>¿Qué trabajo necesitas?</h3>
                <fieldset>
                  <legend className="sr-only">Servicio</legend>
                  <label className="budget-option">
                    <input type="radio" name="budget-service" checked={input.service === 'waterproofing'} onChange={() => change('service', 'waterproofing')} />
                    <span><strong>Impermeabilización</strong><small>Protección de cubiertas y azoteas frente a filtraciones.</small></span>
                  </label>
                  <label className="budget-option">
                    <input type="radio" name="budget-service" checked={input.service === 'other'} onChange={() => change('service', 'other')} />
                    <span><strong>Otro servicio</strong><small>Requiere revisión técnica; no genera un importe automático.</small></span>
                  </label>
                </fieldset>
                <div className="budget-actions"><button type="submit" className="button button--primary">Continuar <span aria-hidden="true">→</span></button></div>
              </form>
            )}

            {view === 'details' && (
              <form className="budget-form" noValidate onSubmit={event => { event.preventDefault(); reviewDetails() }}>
                <h3 ref={heading} tabIndex={-1}>Configura tu impermeabilización</h3>
                <div className="budget-field">
                  <label htmlFor="budget-area">Superficie a impermeabilizar</label>
                  <div className="budget-quantity">
                    <input id="budget-area" type="number" inputMode="decimal" min={DEMO_MIN_AREA} max={DEMO_MAX_AREA} step="0.01" value={input.area} onChange={event => change('area', event.target.value)} placeholder="Ej. 100" aria-describedby="budget-area-hint" />
                    <span>m²</span>
                  </div>
                  <small id="budget-area-hint">Rango de ensayo: 1 a 1,000 m².</small>
                </div>
                <fieldset>
                  <legend>¿Se requiere retirar impermeabilizante existente?</legend>
                  <div className="budget-radio-row">
                    {([['no', 'No'], ['yes', 'Sí'], ['unknown', 'No sé']] as const).map(([value, label]) => (
                      <label key={value} className="budget-radio">
                        <input type="radio" name="budget-removal" checked={input.removal === value} onChange={() => change('removal', value)} />
                        {label}
                      </label>
                    ))}
                  </div>
                </fieldset>
                <div className="budget-field">
                  <label htmlFor="budget-system">Sistema de impermeabilización</label>
                  <select id="budget-system" value={input.system} onChange={event => change('system', event.target.value as BudgetInputs['system'])}>
                    <option value="">Selecciona una opción</option>
                    <option value="membrane">Membrana prefabricada de 5 años</option>
                    <option value="unknown">Otro sistema / no estoy seguro</option>
                  </select>
                </div>
                {error && <p className="budget-error" role="alert">{error}</p>}
                <div className="budget-actions">
                  <button type="button" className="button budget-back" onClick={() => go('service')}>← Volver</button>
                  <button type="submit" className="button button--primary">Revisar alcance <span aria-hidden="true">→</span></button>
                </div>
                <button type="button" className="budget-text-button" onClick={() => { setInput(current => ({ ...current, system: 'unknown' })); setOutcome({ kind: 'review' }); go('review') }}>No conozco las condiciones de la cubierta</button>
              </form>
            )}

            {view === 'review' && outcome && (
              <div className="budget-form">
                <h3 ref={heading} tabIndex={-1}>Revisa tu selección</h3>
                {outcome.kind === 'estimate' ? (
                  <ScopeSummary outcome={outcome} />
                ) : (
                  <p className="budget-review-note">Tu necesidad requiere revisión técnica. No generaremos un importe automático para un trabajo no contemplado o sin condiciones confirmadas.</p>
                )}
                {error && <p className="budget-error" role="alert">{error}</p>}
                <div className="budget-actions">
                  <button type="button" className="button budget-back" onClick={() => go(input.service === 'other' ? 'service' : 'details')}>← Editar</button>
                  <button type="button" className="button button--primary" onClick={showResult}>{outcome.kind === 'estimate' ? 'Ver estimación' : 'Ver siguiente paso'} <span aria-hidden="true">→</span></button>
                </div>
              </div>
            )}

            {view === 'result' && outcome && (
              <div className="budget-form">
                <h3 ref={heading} tabIndex={-1}>{outcome.kind === 'estimate' ? 'Tu estimación preliminar' : 'Revisión técnica necesaria'}</h3>
                {outcome.kind === 'estimate' ? (
                  <>
                    <ScopeSummary outcome={outcome} />
                    <div className="budget-result">
                      <span>Importe estimado sin IVA · MXN</span>
                      <strong>{formatMoney(outcome.total)}</strong>
                      <small>Importe ficticio de ensayo. No es una oferta comercial.</small>
                    </div>
                    <div className="budget-inclusions">
                      <div>
                        <h4>Incluye</h4>
                        <ul>
                          <li>Materiales del alcance seleccionado.</li>
                          <li>Mano de obra.</li>
                          <li>Herramienta y equipo aplicables.</li>
                        </ul>
                      </div>
                      <div>
                        <h4>No incluye</h4>
                        <ul>
                          <li>IVA.</li>
                          <li>Trabajos adicionales no contemplados.</li>
                          <li>Adecuaciones por condiciones especiales del inmueble.</li>
                        </ul>
                      </div>
                    </div>
                    <p className="budget-disclaimer">Esta estimación es orientativa. El importe definitivo se determina mediante una revisión técnica, cuantificación y cotización formal del trabajo por FRACXA. Alcance e inclusiones sujetos a confirmación.</p>
                  </>
                ) : (
                  <p className="budget-review-note">Un especialista tendría que revisar el alcance y las condiciones antes de realizar un presupuesto.</p>
                )}
                <div className="budget-request-prompt">
                  <h4>¿Quieres recibir una cotización detallada?</h4>
                  <p>Comparte tus datos de contacto después de revisar la estimación. No tendrás que repetir las características del trabajo.</p>
                </div>
                <div className="budget-actions">
                  <button type="button" className="button budget-back" onClick={() => go(input.service === 'other' ? 'service' : 'details')}>← Editar</button>
                  <button type="button" className="button button--primary" onClick={() => go('contact')}>Solicitar cotización detallada <span aria-hidden="true">→</span></button>
                </div>
                <div className="budget-end-actions">
                  <a className="budget-text-button" href="../">Finalizar sin solicitar</a>
                  <button type="button" className="budget-text-button" onClick={restart}>Iniciar otra simulación</button>
                </div>
              </div>
            )}
            {view === 'contact' && outcome && (
              <form className="budget-form" autoComplete="off" onSubmit={event => { event.preventDefault(); go('complete') }}>
                <h3 ref={heading} tabIndex={-1}>Solicita tu cotización detallada</h3>
                <p className="budget-review-note">Solo para probar el recorrido. Ingresa datos ficticios; no se enviarán ni guardarán. Utiliza una dirección de ejemplo como cliente@example.com.</p>
                <p className="budget-contact-intro">El alcance y la estimación seleccionados se incorporarán a la futura solicitud automáticamente.</p>
                <div className="budget-contact-grid">
                  <div className="budget-field">
                    <label htmlFor="budget-name">Nombre completo *</label>
                    <input id="budget-name" type="text" required minLength={2} maxLength={120} pattern=".*[^ ].*" placeholder="Nombre de ejemplo" />
                  </div>
                  <div className="budget-field">
                    <label htmlFor="budget-phone">Teléfono de contacto *</label>
                    <input id="budget-phone" type="tel" required maxLength={25} pattern={String.raw`\+?(?:[ \-\(\)]*[0-9]){10,15}[ \-\(\)]*`} title="Teléfono de 10 a 15 dígitos; puede incluir +, espacios, guiones y paréntesis." placeholder="Ej. 000 000 0000" aria-describedby="budget-phone-hint" />
                    <small id="budget-phone-hint">De 10 a 15 dígitos (usa un número ficticio).</small>
                  </div>
                  <div className="budget-field">
                    <label htmlFor="budget-email">Correo electrónico *</label>
                    <input id="budget-email" type="email" required maxLength={160} placeholder="cliente@example.com" />
                  </div>
                  <div className="budget-field">
                    <label htmlFor="budget-location">Ciudad / estado *</label>
                    <input id="budget-location" type="text" required maxLength={120} pattern=".*[^ ].*" placeholder="Ej. Monterrey, NL" />
                  </div>
                  <div className="budget-field budget-contact-grid__wide">
                    <label htmlFor="budget-project-type">Tipo de proyecto *</label>
                    <select id="budget-project-type" required defaultValue="">
                      <option value="">Selecciona una opción</option>
                      {['Industrial', 'Comercial', 'Residencial', 'Edificación', 'Remodelación', 'Urbanización e infraestructura', 'Otro'].map(type => <option key={type}>{type}</option>)}
                    </select>
                  </div>
                  <div className="budget-field budget-contact-grid__wide">
                    <label htmlFor="budget-extra">Información adicional (opcional)</label>
                    <textarea id="budget-extra" rows={3} maxLength={500} placeholder="Condiciones particulares del proyecto que debamos conocer" />
                  </div>
                </div>
                <div className="budget-consent">
                  <label><input type="checkbox" required /> He leído el aviso de privacidad de ejemplo (simulación). *</label>
                  <a href="../#aviso-de-privacidad" target="_blank" rel="noopener noreferrer">Consultar aviso de ensayo (abre otra pestaña)</a>
                </div>
                <small className="budget-disclaimer">* Campos obligatorios para probar el recorrido.</small>
                <div className="budget-actions">
                  <button type="button" className="button budget-back" onClick={() => go('result')}>← Volver a estimación</button>
                  <button type="submit" className="button button--primary">Completar solicitud simulada</button>
                </div>
              </form>
            )}

            {view === 'complete' && outcome && (
              <div className="budget-form">
                <h3 ref={heading} tabIndex={-1}>Solicitud de ensayo completada</h3>
                <div className="budget-confirmation" role="status">
                  <strong>Folio de ejemplo: DEMO-0001</strong>
                  <p>Así se confirmaría una futura solicitud comercial. Los datos del formulario se han descartado; no se ha enviado información, generado un folio real ni registrado una solicitud.</p>
                </div>
                <div className="budget-actions">
                  <a className="button budget-back" href="../">Volver al portal</a>
                  <button type="button" className="button button--primary" onClick={restart}>Nueva simulación</button>
                </div>
              </div>
            )}
          </div>

          <aside className="budget-summary" aria-label="Resumen de selección">
            <p className="budget-summary__label">Tu proyecto</p>
            <h3>{serviceName}</h3>
            {input.service === 'waterproofing' && (
              <dl>
                <div><dt>Superficie</dt><dd>{/^\d+(?:\.\d{1,2})?$/.test(input.area) && Number(input.area) >= DEMO_MIN_AREA && Number(input.area) <= DEMO_MAX_AREA ? formatArea(Number(input.area)) + ' m²' : 'Por definir'}</dd></div>
                <div><dt>Retiro existente</dt><dd>{removalName}</dd></div>
                <div><dt>Sistema</dt><dd>{systemName}</dd></div>
              </dl>
            )}
            <div className="budget-summary__foot"><span>Estimación de presupuesto</span><strong>{(view === 'contact' || view === 'complete') && outcome?.kind === 'estimate' ? formatMoney(outcome.total) + ' MXN sin IVA (ficticio)' : view === 'result' && outcome?.kind === 'estimate' ? 'Estimación generada' : outcome?.kind === 'review' ? 'Revisión técnica' : 'Pendiente de cálculo'}</strong></div>
            <small>Simulador de prueba · Sin precios reales</small>
          </aside>
        </div>
      </div>
    </section>
  )
}
