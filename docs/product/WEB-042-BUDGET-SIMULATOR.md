# WEB-042 — Simulador guiado de presupuestos FRACXA

**Plan v1.0 · CP-WEB-083 · 2026-12-20.** Estrategia documentada a solicitud del responsable; requisitos y diseño inicial en REVIEW. Prototipo de ensayo propuesto, sin autorización implícita de publicación productiva, precios reales, captación o backend. [DEC-WEB-032](../decision-log.md#dec-web-032--simulador-guiado-y-ensayo-primero-2026-12-20).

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

**Siguiente acción:** revisar este brief y autorizar B; preparar rama desde canónica, diseñar e implementar mock, validar, promover deliberadamente a preview y compartir URL para aceptación. No iniciar C–F simultáneamente. WEB-041-D diferida y CP-WEB-081 pendientes intactos; PR #67 borrador fuera del alcance.
