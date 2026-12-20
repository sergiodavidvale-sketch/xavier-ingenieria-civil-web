// Exclusivamente datos arbitrarios de ensayo, sin correspondencia con APU reales.
export type Unit = 'm²' | 'm' | 'pza'
export type Concept = { id: string; name: string; unit: Unit; enabled: boolean; materials: number; labor: number; equipment: number; markup: number }
export type Option = { id: string; label: string; mapping: string }
export type Question = { id: string; label: string; options: Option[] }
export type Service = { id: string; name: string; unit: Unit; base: string; questions: Question[] }

export const initialConcepts: Concept[] = [
  { id: 'DEMO-01', name: 'Aplicación de recubrimiento (ejemplo)', unit: 'm²', enabled: true, materials: 70, labor: 40, equipment: 10, markup: 20 },
  { id: 'DEMO-02', name: 'Preparación adicional (ejemplo)', unit: 'm²', enabled: true, materials: 15, labor: 25, equipment: 5, markup: 20 },
  { id: 'DEMO-03', name: 'Reparación por pieza (ejemplo)', unit: 'pza', enabled: false, materials: 35, labor: 20, equipment: 5, markup: 20 },
]
export const initialServices: Service[] = [{
  id: 'SERV-DEMO-01', name: 'Impermeabilización de ejemplo', unit: 'm²', base: 'DEMO-01',
  questions: [{ id: 'Q-1', label: '¿Necesita preparación adicional?', options: [
    { id: 'O-1', label: 'No', mapping: 'none' },
    { id: 'O-2', label: 'Sí', mapping: 'DEMO-02' },
    { id: 'O-3', label: 'No sé', mapping: 'review' },
  ] }],
}]

const round = (v: number) => Math.round((v + Number.EPSILON) * 100) / 100
export function unitPrice(c: Concept) {
  return round((c.materials + c.labor + c.equipment) * (1 + c.markup / 100))
}

export function evaluateAdminDemo(service: Service, concepts: Concept[], amount: number, answers: Record<string, string>) {
  if (!Number.isFinite(amount) || amount < 1 || amount > 1000 || (service.unit === 'pza' && !Number.isInteger(amount))) return { kind: 'invalid' as const, message: 'Cantidad de ensayo fuera del rango de 1 a 1,000 o unidad no válida.' }
  if (!service.name.trim()) return { kind: 'invalid' as const, message: 'Define el nombre del servicio.' }
  const selected = new Set<string>([service.base])
  for (const q of service.questions) {
    if (!q.label.trim() || q.options.some(o => !o.label.trim()) || q.options.length < 2) return { kind: 'invalid' as const, message: 'Completa la pregunta y al menos dos opciones.' }
    const o = q.options.find(o => o.id === answers[q.id])
    if (!o) return { kind: 'invalid' as const, message: 'Selecciona una respuesta para cada pregunta.' }
    if (o.mapping === 'review') return { kind: 'review' as const, message: 'La condición necesita revisión técnica; no se calcula un importe.' }
    if (o.mapping !== 'none') selected.add(o.mapping)
  }
  const rows: { id: string; name: string; price: number; subtotal: number }[] = []
  for (const id of selected) {
    const c = concepts.find(c => c.id === id && c.enabled && c.unit === service.unit)
    if (!c || !c.name.trim() || [c.materials, c.labor, c.equipment, c.markup].some(v => !Number.isFinite(v) || v < 0) || unitPrice(c) <= 0) return { kind: 'review' as const, message: 'Falta un concepto activo, compatible y con precio válido. Revisa la configuración.' }
    const price = unitPrice(c)
    rows.push({ id, name: c.name, price, subtotal: round(price * amount) })
  }
  return { kind: 'total' as const, rows, total: round(rows.reduce((sum, r) => sum + r.subtotal, 0)) }
}
