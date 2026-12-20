import { useEffect, useRef, useState } from 'react'
import { DEMO_MAX_AREA, DEMO_MIN_AREA, evaluateDemo, initialBudget, type BudgetInputs, type DemoOutcome } from './budgetDemo'

type View = 'service' | 'details' | 'review' | 'result'
const steps = ['Servicio', 'Características', 'Resumen y estimación'] as const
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
  const [confirmed, setConfirmed] = useState(false)
  const heading = useRef<HTMLHeadingElement>(null)
  const interacted = useRef(false)
  const currentStep = view === 'service' ? 0 : view === 'details' ? 1 : 2

  useEffect(() => {
    if (interacted.current) heading.current?.focus()
  }, [view])

  function change<K extends keyof BudgetInputs>(key: K, value: BudgetInputs[K]) {
    setInput(current => ({ ...current, [key]: value }))
    setError('')
    setOutcome(null)
    setConfirmed(false)
  }

  function go(next: View) {
    interacted.current = true
    setError('')
    setConfirmed(false)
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
            <h2 id="budget-title">Simula tu <em>presupuesto.</em></h2>
          </div>
          <p>Selecciona lo que necesitas y conoce el alcance de tu trabajo antes de solicitar una cotización formal.</p>
        </div>
        <div className="budget-demo-note">
          <strong>Entorno de ensayo</strong>
          <span>Importes ficticios. No representa una cotización ni envía solicitudes.</span>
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
                      <span>Importe total ficticio · MXN</span>
                      <strong>{formatMoney(outcome.total)}</strong>
                      <small>Ejemplo de ensayo, no es una cotización. No define impuestos, vigencia ni condiciones comerciales reales.</small>
                    </div>
                    <p className="budget-disclaimer">Estimación preliminar sujeta a revisión técnica y confirmación de las condiciones del inmueble.</p>
                  </>
                ) : (
                  <p className="budget-review-note">Un especialista tendría que revisar el alcance y las condiciones antes de realizar un presupuesto.</p>
                )}
                <div className="budget-actions">
                  <button type="button" className="button budget-back" onClick={() => go(input.service === 'other' ? 'service' : 'details')}>← Editar</button>
                  <button type="button" className="button button--primary" onClick={() => setConfirmed(true)} disabled={confirmed}>Simular solicitud formal</button>
                </div>
                {confirmed && <p className="budget-confirmation" role="status"><strong>Recorrido de prueba completado.</strong> No se han solicitado datos personales, generado folios reales ni enviado información.</p>}
                <button type="button" className="budget-text-button" onClick={restart}>Iniciar una nueva simulación</button>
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
            <div className="budget-summary__foot"><span>Estimación de presupuesto</span><strong>{view === 'result' && outcome?.kind === 'estimate' ? 'Estimación generada' : outcome?.kind === 'review' ? 'Revisión técnica' : 'Pendiente de cálculo'}</strong></div>
            <small>Simulador de prueba · Sin precios reales</small>
          </aside>
        </div>
      </div>
    </section>
  )
}
