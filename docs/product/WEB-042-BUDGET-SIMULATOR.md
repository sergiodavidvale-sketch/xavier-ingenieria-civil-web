# WEB-042 — Simulador guiado de presupuestos FRACXA

**Plan v1.2 · CP-WEB-085 · 2026-12-20.** Prototipo B V02 autorizado y publicado en ensayo, técnicamente validado; B REVIEW pendiente de aceptación visual/funcional. [Abrir simulador](https://prueba.fracxa.com/presupuestos/). C–F siguen PROPOSED; sin autorización de publicación productiva, precios reales, captación o backend. [DEC-WEB-032](../decision-log.md#dec-web-032--simulador-guiado-y-ensayo-primero-2026-12-20).

## 1. Objetivo y alcance

El visitante estima el presupuesto de una necesidad constructiva mediante opciones cerradas que FRACXA configura previamente. Primero aprobar qué ve, qué selecciona y qué recibe; después conectar el cálculo privado. FRACXA conserva el control del catálogo, alcances, unidades, reglas, costos y condiciones comerciales. No ofrecer cotizaciones de trabajos no parametrizados ni convertir el simulador en un presupuesto de obra libre. El formulario general Google Forms y WhatsApp siguen operando sin cambios para solicitudes no cubiertas.

## 2. Experiencia del visitante (propuesta para validar)

Una sección o vista nativa del portal React/TypeScript/Vite, accesible desde un CTA «Simular presupuesto» solo en ensayo inicial. Conservar identidad aprobada WEB-040, navegación, colores, tipografía y componentes del portal; priorizar claridad, móvil y accesibilidad. No añadir un sitio independiente ni un nuevo proveedor.

| Paso | Pantalla / acción | Resultado |
|---|---|---|
| 1 | Seleccionar servicio; inicialmente solo impermeabilización habilitada | Servicio seleccionado |
| 2 | Configurar superficie (m²), retiro de impermeabilización existente (sí/no) y sistema predefinido disponible | Alcance y cantidades estructurados |
| 3 | Revisar selección; editar/volver sin perder entradas | Resumen del trabajo solicitado |
| 4 | Obtener una estimación preliminar | Descripción, cantidades/unidades, importe total comercial o mensaje de revisión humana |
| 5 | Solicitar cotización formal | En ensayo, confirmación ficticia sin envío; en futura integración autorizada, datos mínimos, aviso, folio y seguimiento por canal existente |

Las opciones del piloto son una hipótesis de UX, no una oferta comercial aprobada. Antes de programar reglas reales, validar con responsable técnico cobertura, diferencias de sustrato/condición, alcances y unidades, límites de área, combinaciones válidas y exclusiones. «No sé» o condición no contemplada deriva a revisión humana, sin inventar equivalencias ni importes. El usuario no puede añadir conceptos, elegir rendimientos o modificar especificaciones/precios; únicamente seleccionar y capturar cantidades válidas. No habilitar servicios sin catálogo validado.

### Salida que debe revisarse primero

Tarjeta/resumen comercial con marca FRACXA, servicio, alcance, cantidades, total estimado en MXN, condición y advertencia «Estimación preliminar, sujeta a revisión técnica y confirmación de condiciones del inmueble»; CTA «Solicitar cotización formal». El prototipo mostrará exclusivamente importe ficticio rotulado «Ejemplo de ensayo — no es una cotización» o marcador sin precio. No se muestra desglose interno, recursos, rendimientos, cálculo, margen ni importe unitario de costo. Definir junto al responsable impuestos, vigencia, inclusiones/exclusiones y si se muestra cifra total o intervalo antes de usar valores reales. No PDF, pagos, contratación, CRM ni contacto real en esta fase.

## 3. Entorno de trabajo existente

| Elemento | Referencia |
|---|---|
| Rama canónica | `agent/initial-mvp` |
| Rama de implementación futura | `agent/web-042-budget-simulator`, desde canónica revisada |
| Rama de publicación de ensayo | `agent/preview` |
| Entorno de revisión | [prueba.fracxa.com](https://prueba.fracxa.com/) · Pages `fracxa-acceso-01` |
| Automatización existente | [FRACXA - Cloudflare preview](../../.github/workflows/cloudflare-preview.yml), push deliberado a `agent/preview`, build staging, contacto deshabilitado, version.json/noindex |
| Producción (sin intervención) | [www.fracxa.com](https://www.fracxa.com/) · Pages `fracxa-www`, workflow manual y aprobación explícita |

Reutilizar CP-WEB-076/077/078/080 de [WEB-009](WEB-009-DOMAIN-HOSTING.md); no reconstruir infraestructura ni reabrir DNS/hosting. La rama de ensayo era `2f174bb520608fc2d19a498aab917b108a57fe6b`, divergente de la canónica `7338234566fa8340440903aa034e2cf55ccbb515` (1 commit propio, 9 detrás al consultar el 20/12). Antes de promover el candidato, comprobar base y diff, integrar sin perder la configuración de ensayo ni trabajo pendiente; no hacer force-push ni promover código no revisado. Reconfirmar revisión publicada mediante Actions y version.json al desplegar el candidato. La rama y el workflow existen; no se comprobó en vivo la disponibilidad actual ni se realizó despliegue en este checkpoint. El ensayo es accesible por URL pública: noindex no equivale a autenticación.

## 4. Separación funcional y de datos

```mermaid
flowchart TD
    A["Portal / opciones cerradas"] --> B["Validación de entradas"]
    B --> C["Cálculo privado (futuro)"]
    D["Catálogo privado aprobado"] --> C
    C --> E["Estimación comercial"]
    E --> F["Solicitud formal (opcional)"]
    F --> G["Registro comercial existente"]
```

En ensayo, sustituir C, D y G por comportamiento sintético sin red a servicios comerciales, almacenamiento ni datos reales. El frontend y los assets públicos no contienen catálogo interno, reglas económicas sensibles, márgenes, credenciales o datos de clientes. No basta ocultar campos con CSS, ofuscación o variables de compilación: el cálculo real se ejecutará en un backend que valide de nuevo lista de servicios, combinaciones y cantidades, y que nunca acepte precios/costos enviados por el navegador. Respuesta mínima con el resultado comercial aprobado; considerar inferencia del precio comercial por consultas repetidas, control de abuso y límites sin afirmar secreto del precio de venta. Control de administración y trazabilidad/versión del catálogo privados. Cualquier mapeo interno y valores se conservan exclusivamente en el repositorio privado de costos.

Arquitectura posterior pendiente: evaluar Google Sheets + Apps Script independiente como opción inicial por compatibilidad con operación actual, o Cloudflare Workers con almacenamiento privado; servidor local solo si requisitos lo justifican (disponibilidad, mantenimiento, protección y respaldo). No elegir por anticipado backend, sincronización, credenciales o servicio. Google Forms continúa como contacto general; no alterar Apps Script v6, disparadores, Sheets ni flujos WhatsApp. Para el futuro registro formal, reutilizar el contrato de folio/notificación de WEB-010 cuando se autorice e implementar ruta validada, idempotencia y tratamiento de errores sin asumir que una escritura directa en Sheets activa notificaciones.

## 5. Ruta y puertas de aceptación

| Etapa | Entregable | Puerta para avanzar |
|---|---|---|
| A — Experiencia y salida | Este brief v1.0; selección/estructura y mock de resultado | Responsable confirma alcance del piloto y salida; ajustes de diseño |
| B — Prototipo navegable | Implementación aislada, opciones sintéticas, sin servicios reales; preview en Cloudflare | Build/QA y aceptación del responsable en prueba.fracxa.com, escritorio/móvil |
| C — Reglas y catálogo | Mapeo privado por servicio y opción, validación técnica/comercial de precios, unidades, rangos, exclusiones, impuestos y revisión humana | Aprobación del responsable técnico/comercial; ninguna publicación de datos internos |
| D — Motor privado | Selección de arquitectura y contrato mínimo de API, cálculo reproducible y validación de entradas, acceso y versiones | WEB-011/012 y pruebas sintéticas; autorización específica de infraestructura/seguridad |
| E — Integración en ensayo | Cálculo y solicitud de prueba aislados, respuesta/folio y regresión de canales | WEB-010/012/013, privacidad, idempotencia, antiabuso, revisión comercial; no datos reales en ensayo público |
| F — Publicación controlada | Versión aprobada integrada a canónica, workflow productivo manual, rollback | Aceptación técnica/comercial y autorización explícita de lanzamiento; verificar revisión oficial |

**Primer entregable ejecutable:** B, un solo servicio (impermeabilización), sin cálculo real. Revisión visual: CTA discreto y claro, recorrido desde inicio, seleccionar/cambiar opciones, cantidad obligatoria positiva con límites sintéticos explícitos, combinación inválida bloqueada, resumen coherente, retorno a edición y salida de revisión humana. No aceptar solicitudes ni enviar comunicaciones. Comprobar navegación por teclado, móvil/escritorio, regresión del portal y contacto inactivo en staging, ausencia de datos sensibles en bundle, npm run check, git diff --check y verificaciones automáticas de ensayo ya existentes. No duplicar controles WEB-009 superados. Si falla, corregir candidato o volver al despliegue anterior del proyecto de ensayo sin tocar producción.

**Siguiente acción vigente:** responsable revisa el prototipo V02 publicado (CP-WEB-085, sección 7); acordar ajustes y aceptar B antes de pasar a C. No iniciar C–F simultáneamente. WEB-041-D diferida y CP-WEB-081 pendientes intactos; PR #67 borrador fuera del alcance.

## 6. CP-WEB-084 — Prototipo en ensayo (2026-12-20)

- Alcance: el responsable autoriza ejecutar B. Interfaz integrada a React/Vite con CTA «Simular presupuesto» en hero y sección #simulador exclusivamente en staging. Flujo de servicio → características (superficie, retiro, membrana de 5 años o incertidumbre) → revisión del alcance → total ficticio o revisión técnica → confirmación simulada, sin contacto real. Límites y valores explícitamente arbitrarios; no son precios FRACXA ni decisión de catálogo. No hay datos personales, llamadas API, persistencia ni folio real. Google Forms/WhatsApp inactivos en staging. Diseño corporativo vigente conservado. Sin nuevas dependencias en el proyecto.
- Código candidato `2d4a74e171c17987344e753c0c31186cb5f39037`, rama `agent/web-042-budget-simulator`, [PR #88](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/88) borrador, no merge. Se comprobó que los archivos de código/configuración propios de la rama de ensayo preexistente tenían blobs iguales en canónica; se integró con commit de dos padres `344d550c7611af848537fa4cd6a1fbe82c90aaeb` (preview anterior `2f174bb520608fc2d19a498aab917b108a57fe6b`, candidato) sin force-push ni edición de workflow. [Actions 50673317540](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50673317540) SUCCESS, publicación y verificación version.json/noindex en el proyecto dedicado. [Prototipo activo](https://prueba.fracxa.com/#simulador). No publicar en www.
- QA: fuente/activos necesarios recuperados y hashes de blobs cotejados con canónica. `npm run check`, build staging, `git diff --check`, `node --test tests/budget-demo.test.mjs` (3 pruebas PASS), ausencia de CTA/importe ficticio en JS productivo y de enlaces comerciales en staging. Chromium local PASS 1440×900, 820×1024, 390×844: flujo, teclado/foco, validación de área y selección, cálculo ficticio variable, alcance, edición, revisión humana, confirmación simulada, contacto inactivo, sin tráfico externo, JS errors ni overflow; capturas revisadas visualmente. Revisión remota en navegador: 100 m², retiro sí, membrana de 5 años, alcance y total expresamente ficticio visibles; no envío. Validación humana y condiciones/precios comerciales reales aún NOT_RUN.
- Estado: B REVIEW. Próximo: Sergio prueba y aprueba o solicita ajustes de UX; después C (mapeo privado y validación técnica/comercial). No integrar PR #88 ni publicar producción antes de aceptación y gates. Retorno en ensayo: despliegue Pages anterior o revert candidato de ensayo, sin tocar www; rollback NOT_RUN. CP-WEB-081/082, WEB-009, PR #67 y repositorio privado de costos intactos. Globales Lenovo no accesibles; reglas versionadas aplicadas.

## 7. CP-WEB-085 — V02: página dedicada y solicitud detallada (2026-12-20)

- El responsable considera V01 adecuada como prueba de concepto y solicita/autoriza V02: la CTA «Simular presupuesto» del portal de ensayo dirige en la misma pestaña a [`/presupuestos/`](https://prueba.fracxa.com/presupuestos/), página HTML propia con marca y navegación de retorno. Ya no hay formulario inline; ancla anterior conduce a CTA. Entrada Vite multipágina solo en build staging, sin página ni CTA de simulador en build de producción. No cambia infraestructura, workflow, dependencias o captación existente.
- Salida: alcance, total ficticio MXN expresamente sin IVA, materiales, mano de obra y herramienta/equipo aplicables; excluye IVA, adicionales y adecuaciones especiales. Advertencia de estimación orientativa y valor definitivo sujeto a cuantificación, revisión técnica y cotización formal. Inclusiones no equivalen a aprobación de la metodología económica; pendiente C. Tras resultado el visitante elige editar, finalizar sin solicitud o solicitar cotización detallada; casos no parametrizados requieren revisión humana y no generan importe. No se pide contacto antes del resultado.
- Formulario final opcional alineado con campos WEB-010/CP-WEB-011 vigentes: nombre y correo obligatorios, teléfono opcional, ciudad/estado y tipo de proyecto (siete opciones cerradas) obligatorios; información adicional opcional, lectura de aviso de ensayo requerida. En V02 no se solicita empresa (opcional en Forms); no se repiten servicio, superficie, retiro/sistema o alcance/estimación. Resumen de selección permanece visible. Usar exclusivamente datos ficticios; validación nativa de requeridos/correo/checkbox; confirmación fija DEMO-0001 sin transmisión, almacenamiento, correo, datos personales reales ni folio operativo. No es un registro ni consentimiento productivo. La integración futura con Forms/Sheets/Apps Script queda pendiente de C–E y gates WEB-010/011/012/013; no se modificaron.
- Código `aa3c4baca30bf0e52de190e38da75a068981d3e5` en rama `agent/web-042-budget-simulator`, [PR #88](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/88) borrador. Preview `b7439967cf73c88934a5ddc96194a8a8a859f50a`, integración de dos padres sin force push desde `344d550c7611af848537fa4cd6a1fbe82c90aaeb`. [Actions 50675400346](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50675400346) SUCCESS; publicación verificada por workflow y apertura directa en navegador de /presupuestos/: alcance de 100 m², retiro, total ficticio sin IVA e inclusiones; formulario y total preservados visibles, sin envío remoto. Revisión local: fuentes V01 coherentes con blobs remotos, `npm run check`, 3 pruebas unitarias preexistentes, build staging, `git diff --check` PASS; no ruta/importe en build normal, noindex ambas HTML, sin enlaces comerciales en staging. Chromium 1440×900, 820×1024, 390×844 PASS: navegación/retorno, teclado, estimación, validación de campos y consentimiento, contacto posterior, folio demo, descarte de campos, sin tráfico externo/POST, storage, overflow o JS errors, revisión humana sin precio. Capturas locales inspeccionadas. No prueba de IVA/precios reales ni producción; rollback previsto al despliegue V01, NOT_RUN.
- Estado B REVIEW. Próximo: Sergio prueba V02 y solicita ajustes o acepta B; luego C, mapeo privado y validación técnica/comercial, antes de seleccionar motor. No merge del código a canónica ni cambio productivo. CP-WEB-081/082, WEB-009, PR #67, costos privados intactos. Globales Lenovo no disponibles, reglas versionadas aplicadas.
