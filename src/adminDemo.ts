// Datos de ensayo arbitrarios. No hay datos, precios ni fórmulas del catálogo privado.
export type Unit = 'm²' | 'm' | 'pza'
export type Group = 'Materiales' | 'Mano de obra' | 'Herramienta y equipo'
export type Value = { reference: number | null; proposal: string; adjustment: string }
export type ParameterKey = 'consumption' | 'waste' | 'yield' | 'markup'
export type Link = 'fixed' | 'consumption' | 'yield'
export type Resource = { id: string; name: string; group: Group; unit: string; link: Link; coefficient: Value; cost: Value; source: string; date: string }
export type Apu = { name: string; family: string; unit: Unit; enabled: boolean; scope: string; exclusions: string; source: string; date: string; params: Record<ParameterKey, Value>; resources: Resource[] }
export type Version = { number: number; apu: Apu; date: string; reason: string }
export type Concept = { id: string; draft: Apu; phase: 'borrador' | 'revisión' | 'aprobado'; dirty: boolean; published?: Version; history: Version[] }
export type Option = { id: string; label: string; mapping: string }
export type Question = { id: string; label: string; options: Option[] }
export type Service = { id: string; name: string; unit: Unit; base: string; questions: Question[] }
export const groups: Group[] = ['Materiales','Mano de obra','Herramienta y equipo']
export const demoDate = '2026-12-20'
const fixture = 'Referencia ficticia · lote DEMO V02'
export const value = (n: number, original: number | null = n): Value => ({reference:original, proposal:String(n), adjustment:''})
const resource = (id:string, name:string, group:Group, unit:string, coefficient:number, cost:number, link:Link='fixed'): Resource => ({id,name,group,unit,link,coefficient:value(coefficient),cost:value(cost),source:fixture,date:demoDate})
const apu = (name:string,unit:Unit,enabled:boolean,resources:Resource[], family='Impermeabilización de ejemplo'): Apu => ({
  name,family,unit,enabled,scope:'Suministro y ejecución de ejemplo en condiciones ordinarias.',exclusions:'Condiciones especiales, trabajos adicionales e IVA.',source:fixture,date:demoDate,
  params:{consumption:value(1.2),waste:value(0),yield:value(10),markup:value(10)},resources,
})
const initial = (id:string, draft:Apu): Concept => ({id,draft,phase:'aprobado',dirty:false,published:{number:1,apu:draft,date:demoDate,reason:'Versión inicial ficticia'},history:[]})
export const initialConcepts: Concept[] = [
  initial('DEMO-01',apu('Aplicación de recubrimiento (ejemplo)','m²',true,[
    resource('R-1','Material A','Materiales','kg',1.2,50,'consumption'),
    resource('R-2','Cuadrilla de ejemplo','Mano de obra','jornal',0.1,500,'yield'),
    resource('R-3','Equipo de ejemplo','Herramienta y equipo','jornal',0.05,100),
  ])),
  initial('DEMO-02',apu('Preparación adicional (ejemplo)','m²',true,[
    resource('R-1','Insumo B','Materiales','kg',0.5,24),
    resource('R-2','Cuadrilla auxiliar','Mano de obra','jornal',0.075,400),
  ])),
  initial('DEMO-03',apu('Reparación por pieza (ejemplo)','pza',false,[resource('R-1','Insumo C','Materiales','pza',1,60)],'Reparaciones de ejemplo')),
]
export const initialServices: Service[] = [{
  id:'SERV-DEMO-01',name:'Impermeabilización de ejemplo',unit:'m²',base:'DEMO-01',
  questions:[{id:'Q-1',label:'¿Necesita preparación adicional?',options:[
    {id:'O-1',label:'No',mapping:'none'}, {id:'O-2',label:'Sí',mapping:'DEMO-02'}, {id:'O-3',label:'No sé',mapping:'review'},
  ]}],
}]
export function newConcept(id:string, imported=false): Concept {
  const draft=apu(imported?'Concepto de lote ficticio':'Nuevo concepto de ejemplo','m²',false,imported?[resource('R-1','Recurso importado ficticio','Materiales','kg',0.8,30)]:[])
  return {id,draft:{...draft,source:imported?'Carga de lote DEMO (no Excel real)':'Captura manual de ensayo'},phase:'borrador',dirty:true,history:[]}
}
const number = (s:string) => s.trim()===''?NaN:Number(s)
export function adopted(v:Value, linked?:number) { return v.adjustment.trim()==='' ? linked??number(v.proposal) : number(v.adjustment) }
const round=(n:number)=>Math.round((n+Number.EPSILON)*100)/100
export const parameterInfo: {key:ParameterKey;label:string;unit:string;help:string;positive?:boolean}[] = [
  {key:'consumption',label:'Consumo de material',unit:'kg / unidad de obra',help:'Cantidad teórica antes de merma.'},
  {key:'waste',label:'Merma',unit:'%',help:'Incrementa el consumo teórico.'},
  {key:'yield',label:'Rendimiento de cuadrilla',unit:'unidades de obra / jornal',help:'El coeficiente de mano de obra es 1 ÷ rendimiento.',positive:true},
  {key:'markup',label:'Utilidad de ejemplo',unit:'%',help:'Se aplica una sola vez al costo directo.'},
]
export function coefficientProposal(r:Resource,a:Apu) {
  if(r.link==='consumption') return adopted(a.params.consumption)*(1+adopted(a.params.waste)/100)
  if(r.link==='yield') return 1/adopted(a.params.yield)
  return number(r.coefficient.proposal)
}
export function calculateApu(a:Apu) {
  const params=parameterInfo.map(p=>({value:adopted(a.params[p.key]),positive:p.positive}))
  const validNumber=(n:number)=>Number.isFinite(n)&&n>=0&&n<=1e8
  const rows=a.resources.map(r=>{
    const proposal=coefficientProposal(r,a),coefficient=adopted(r.coefficient,proposal),cost=adopted(r.cost)
    return {...r,calculatedProposal:proposal,adoptedCoefficient:coefficient,adoptedCost:cost,subtotal:round(coefficient*cost)}
  })
  const validParams=params.every(p=>validNumber(p.value)&&(!p.positive||p.value>0))
  const validRows=rows.length>0&&rows.every(r=>r.name.trim()&&r.unit.trim()&&r.source.trim()&&r.date.trim()&&validNumber(r.adoptedCoefficient)&&validNumber(r.adoptedCost)&&Number.isFinite(r.subtotal))
  const totals=Object.fromEntries(groups.map(g=>[g,round(rows.filter(r=>r.group===g).reduce((s,r)=>s+r.subtotal,0))])) as Record<Group,number>
  const direct=round(Object.values(totals).reduce((s,n)=>s+n,0)),markup=round(direct*adopted(a.params.markup)/100),price=round(direct+markup)
  const valid=!!(a.name.trim()&&a.family.trim()&&a.scope.trim()&&a.exclusions.trim()&&a.source.trim()&&a.date.trim()&&validParams&&validRows&&Number.isFinite(price)&&price>0)
  return {rows,totals,direct,markup,price,valid}
}
export function revise(c:Concept, patch:Partial<Apu>):Concept { return {...c,draft:{...c.draft,...patch},phase:'borrador',dirty:true} }
export function saveDraft(c:Concept):Concept {return c.phase==='borrador'&&calculateApu(c.draft).valid?{...c,dirty:false}:c}
export function sendReview(c:Concept):Concept {return c.phase==='borrador'&&!c.dirty&&calculateApu(c.draft).valid?{...c,phase:'revisión'}:c}
export function approve(c:Concept,reason:string,date:string):Concept {
  if(c.phase!=='revisión'||c.dirty||!calculateApu(c.draft).valid||!reason.trim()) return c
  const number=Math.max(c.published?.number??0,...c.history.map(v=>v.number),0)+1
  return {...c,phase:'aprobado',published:{number,apu:structuredClone(c.draft),reason:reason.trim(),date},history:c.published?[...c.history,c.published]:c.history}
}
export function restore(c:Concept, version:number):Concept {
  const old=c.history.find(v=>v.number===version)
  return old?{...c,draft:structuredClone(old.apu),phase:'borrador',dirty:true}:c
}
export function evaluateAdminDemo(service: Service, concepts: Concept[], amount: number, answers: Record<string, string>) {
  if(!Number.isFinite(amount)||amount<1||amount>1000||(service.unit==='pza'&&!Number.isInteger(amount))) return {kind:'invalid' as const,message:'Cantidad de ensayo fuera del rango de 1 a 1,000 o unidad no válida.'}
  if(!service.name.trim())return {kind:'invalid' as const,message:'Define el nombre del servicio.'}
  const selected=new Set<string>([service.base])
  for(const q of service.questions){
    if(!q.label.trim()||q.options.some(o=>!o.label.trim())||q.options.length<2)return {kind:'invalid' as const,message:'Completa la pregunta y al menos dos opciones.'}
    const o=q.options.find(o=>o.id===answers[q.id])
    if(!o)return {kind:'invalid' as const,message:'Selecciona una respuesta para cada pregunta.'}
    if(o.mapping==='review')return {kind:'review' as const,message:'La condición necesita revisión técnica; no se calcula un importe.'}
    if(o.mapping!=='none')selected.add(o.mapping)
  }
  const rows:{id:string;name:string;version:number;price:number;subtotal:number}[]=[]
  for(const id of selected){
    const c=concepts.find(c=>c.id===id),v=c?.published
    if(!v||!v.apu.enabled||v.apu.unit!==service.unit)return {kind:'review' as const,message:'Falta un concepto aprobado, activo y compatible. Revisa la configuración.'}
    const calc=calculateApu(v.apu)
    if(!calc.valid)return {kind:'review' as const,message:'Falta un precio válido aprobado.'}
    rows.push({id,name:v.apu.name,version:v.number,price:calc.price,subtotal:round(calc.price*amount)})
  }
  return {kind:'total' as const,rows,total:round(rows.reduce((s,r)=>s+r.subtotal,0))}
}
