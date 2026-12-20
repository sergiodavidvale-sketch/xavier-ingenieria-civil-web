// Ensayo de UX: todas las cifras y límites son arbitrarios y no proceden del catálogo FRACXA.
export const DEMO_MIN_AREA = 1
export const DEMO_MAX_AREA = 1000

export type BudgetInputs = {
  service: 'waterproofing' | 'other'
  area: string
  removal: '' | 'yes' | 'no' | 'unknown'
  system: '' | 'membrane' | 'unknown'
}

export const initialBudget: BudgetInputs = {
  service: 'waterproofing', area: '', removal: '', system: '',
}

export type DemoOutcome =
  | { kind: 'invalid'; message: string }
  | { kind: 'review' }
  | { kind: 'estimate'; area: number; removal: boolean; total: number }

export function evaluateDemo(input: BudgetInputs): DemoOutcome {
  if (input.service === 'other') return { kind: 'review' }
  if (input.service !== 'waterproofing') return { kind: 'invalid', message: 'Selecciona un servicio disponible.' }
  if (input.removal === 'unknown' || input.system === 'unknown') return { kind: 'review' }
  const area = Number(input.area)
  if (!/^\d+(?:\.\d{1,2})?$/.test(input.area) || !Number.isFinite(area) || area < DEMO_MIN_AREA || area > DEMO_MAX_AREA) {
    return { kind: 'invalid', message: 'Indica una superficie de 1 a 1,000 m², con hasta dos decimales.' }
  }
  if (input.removal !== 'yes' && input.removal !== 'no') {
    return { kind: 'invalid', message: 'Selecciona si necesitas retirar el impermeabilizante existente.' }
  }
  if (input.system !== 'membrane') {
    return { kind: 'invalid', message: 'Selecciona el sistema disponible o solicita revisión técnica.' }
  }
  // Valores ficticios deliberadamente simples para comprobar la interacción; no son precios de venta.
  const total = Math.round(area * (100 + (input.removal === 'yes' ? 50 : 0)) * 100) / 100
  return { kind: 'estimate', area, removal: input.removal === 'yes', total }
}
