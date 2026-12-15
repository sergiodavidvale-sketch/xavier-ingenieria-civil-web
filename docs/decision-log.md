# XAVA Ingeniería Civil — Decision Log

Este registro conserva las decisiones vigentes de la demo y sus límites de uso.

## DEC — Marca visible XAVA

**Decisión:** La marca visible de la demo se cambia de XAVIER Ingeniería Civil a XAVA Ingeniería Civil.

**Nota:** El repositorio mantiene temporalmente el nombre técnico heredado `xavier-ingenieria-civil-web`.

**Estado:** Approved for demo.

## DEC — Hero secuencial

**Decisión:** El hero utiliza una secuencia conceptual de cuatro imágenes en lugar de un video único.

**Razón:** Mayor variedad visual, mejor storytelling y menor peso.

**Estado:** Approved for demo.

## DEC — Assets conceptuales

**Decisión:** Se permiten assets generados o conceptuales únicamente durante la fase demo.

**Condición:** No deben atribuirse a obras, clientes o resultados reales.

**Estado:** Temporary.

## DEC — Casos reales

**Decisión:** Los casos de éxito reales se incorporarán únicamente cuando exista material validado y autorización de publicación.

**Estado:** Pending.


## DEC-WEB-001 — Programa de evolución del producto (2026-12-09)

**Dirección solicitada:** evolucionar a identidad corporativa, contenido multimedia real, sitio corporativo, captación, gestión comercial y lanzamiento productivo.

**Propuesta documental:** fases P0–P7, tareas WEB-NNN y checkpoints CP-WEB-NNN, con criterios de aceptación por fase. Conservar V4-B como baseline; no alterar publicación en esta sesión. Ver [workspace](product/README.md).

**Estado:** dirección solicitada / organización propuesta; aprobación de cada fase y decisiones específicas pendientes.

## DEC-WEB-002 — Separación de datos y autorización de contenido

**Propuesta:** mantener código/documentación pública, memoria legal privada y futuros datos comerciales en almacenamiento operativo con acceso restringido, no en Git. Solo publicar medios y datos autorizados. Seguridad y privacidad antes de captar datos reales, no al final. Ver [arquitectura](product/ARCHITECTURE.md) y [registro de contenido](product/CONTENT_REGISTER.md).

**Estado:** propuesta de control; implementación técnica y proveedores pendientes.

## DEC-WEB-003 — Identidad y plataforma técnica pendientes

**Estado:** SUPERSEDED_IN_PART. El nombre comercial quedó resuelto por DEC-WEB-005. Logo, sistema visual, hosting, dominio, CMS, backend y correo continúan pendientes. Evaluar en las fases correspondientes y preservar nombre técnico y despliegue existente hasta decisión expresa.

## DEC-WEB-004 — Nombre de trabajo para identidad (2026-12-09)

**Instrucción histórica del usuario:** FRAXA, grafía indicada al iniciar WEB-001. **Estado:** SUPERSEDED por DEC-WEB-005. Se conserva como propuesta anterior; no confundir con la identidad histórica XAVA de la demo ni con la marca definitiva FRACXA. Referencia: [auditoría WEB-001](product/WEB-001-AUDIT-V4B.md).

## DEC-WEB-005 — FRACXA como identidad definitiva (2026-12-09)

**Decisión aprobada por el usuario:** utilizar **FRACXA** como nombre definitivo de la marca corporativa y del producto digital, en correspondencia nominal con **FRACXA, S.A. de C.V.**

**Límites:** XAVA se conserva como identidad histórica visible de V4-B hasta una fase de implementación aprobada. FRAXA queda sustituida como propuesta anterior. Esta decisión no renombra el repositorio, no modifica frontend, logo, dominio ni deployment, no inicia WEB-003 y no acredita constitución, firma, registro o situación fiscal de la sociedad.

**Estado:** APPROVED.

## DEC-WEB-006 — Dirección creativa seleccionada (2026-12-09)

El usuario seleccionó el descriptor Ingeniería Civil y el concepto de precisión estructural y solidez industrial. El [brief WEB-003](product/WEB-003-BRIEF-FRACXA.md) documenta la referencia principal y queda en REVIEW. Los vectores y su aplicación web quedan para WEB-004.

## DEC-WEB-007 — Aceptación visual y demo pública FRACXA (2026-12-09)

**APPROVED:** usuario acepta Preview v0.2 como referencia visual y solicita publicarla para revisión. P1 cerrado; deuda no bloqueante REF-01–04 en [auditoría](product/WEB-004-VISUAL-REVIEW-FRACXA.md). Publicación intermedia estática, sin declarar lanzamiento productivo, sin datos reales, formulario, envío de correo ni nueva infraestructura. Conservar baseline XAVA y v0.1.

**Dirección solicitada para P2:** preparar infraestructura de contenido mientras se recopila material real. Empezar por fichas estructuradas, estados editoriales, derivados optimizados y preview; evaluar CMS/panel de edición si aporta valor. No se seleccionan proveedores ni se modifica arquitectura comercial sin gates. Requisitos de captación, seguridad y automatización permanecen en P4–P5.

## DEC-WEB-008 — Piloto anticipado de captación con Google (2026-12-09)

**APPROVED para piloto privado:** el usuario autoriza utilizar su cuenta Google personal como administración temporal, Sheets privado, Google Forms y Apps Script/Gmail para probar registro, folio, confirmación y aviso interno. No adquirir dominio ni servicio de pago ahora. Atención comercial posterior por responsable humano; destinatarios finales y Reply-To pendientes de configuración privada. El usuario ejecutó prueba sintética y solicita documentar el resultado.

**Excepción acotada de secuencia:** adelantar WEB-010 y exploración de WEB-011/013 exclusivamente en TEST, sin esperar P2/P3. No equivale a aceptar la arquitectura productiva, cerrar fases, activar un formulario público o enviar a terceros. Mantener gate de privacidad/seguridad WEB-012, pruebas integrales y aprobación expresa de activación. [Evidencia CP-WEB-010](product/WEB-010-LEAD-CAPTURE-MVP.md).

## DEC-WEB-009 — Aprobación de formulario y mínima intervención (2026-12-09)

**APPROVED:** nueve campos y diseño del formulario; piloto E2E TEST satisfactorio (CP-WEB-011). Usuario solicita consolidar pendientes y evitar sobreingeniería. Preservar Forms/Sheets/Gmail y automatización validada; una versión consolidada de Apps Script con configuración privada y modo TEST/comercial, aviso e integración visual en un incremento de trabajo. No crear nuevos recursos/proveedores, CRM o backend propio. Propuesta de integración soportada mediante iframe/enlace, evitando endpoints no documentados. Mantener privacidad, QA, autorización y verificación pública como condiciones de activación, no como ciclos de desarrollo independientes. [Plan](product/WEB-010-LEAD-CAPTURE-MVP.md).

**Aplicación de DEC-WEB-009 (CP-WEB-012):** enlace directo de encuestado como MVP. La preview usa configuración vacía y marcador de aviso hasta las aprobaciones correspondientes.

## DEC-WEB-010 — Publicación de Preview v0.3 y alcance del cierre técnico (2026-12-09)

**APPROVED:** usuario acepta diseño y autoriza publicación del aviso integral v1.0 y despliegue de la web; solicita redeploy del CTA. Se verifica el flujo LIVE mediante controles y se confirma recepción de ambas clases de correo en pruebas distintas. [CP-WEB-014](product/WEB-010-LEAD-CAPTURE-MVP.md). Mantener arquitectura mínima y configuración externa, sin nuevas versiones de Apps Script salvo defecto. **No equivale** a autorización de captación general, validación legal o cierre de P4/P5. Las condiciones de proveedores y controles pendientes permanecen abiertos. Conservar contenido conceptual como demo y datos de control fuera de Git.

## DEC-WEB-011 — WhatsApp: recepción propia basada en reglas (2026-12-11)

**APPROVED — dirección funcional y planificación:** usuario elige chatbot propio determinista, tres preguntas estratégicas, transferencia humana en el mismo hilo y reutilización de Sheets/Gmail. Se añade WhatsApp como canal complementario, sin reemplazar Forms ni usar IA. Autoriza organizar y documentar el subproyecto en el repositorio.

**PROPOSED — implementación condicionada:** número dedicado, YCloud Free + Meta Coexistence, Worker/D1 y TypeScript como candidatos. No comprometer compra, cuenta, suscripción, proveedor definitivo, publicación, tratamiento de datos reales ni implementación completa por esta decisión. WEB-019 G1 primero; WEB-020/021 bloqueados. La excepción al alcance de DEC-WEB-009 aplica exclusivamente a este nuevo módulo y sus gates; no reabrir el código del formulario salvo compatibilidad verificada. [Plan maestro](product/WEB-019-WHATSAPP-CAPTURE-MVP.md).

## DEC-WEB-012 — Secuencia de prueba con un solo equipo (2026-12-11)

**APPROVED:** usuario determina que las pruebas iniciales de WEB-019 se realicen exclusivamente con su Samsung S23+ y la nueva línea dedicada FRACXA, manteniendo su WhatsApp personal separado. Posponer vinculación del equipo de Xavier; validar el segundo dispositivo antes de cierre definitivo G1. No elimina el requisito de handoff multiusuario ni autoriza migración de número, gasto, desarrollo completo o captación pública. La adquisición, activación y conexión inicial Free se registran como evidencia, no como aprobación de la WABA. [CP-WEB-016](product/WEB-019-WHATSAPP-CAPTURE-MVP.md).

## DEC-WEB-013 — Incidente Coexistence y preservación de activos (2026-12-11)

**APPROVED — alcance actual:** usuario autoriza correo de soporte y documentación de incidencia; conservar número, WhatsApp Business y conexión vigente. Correo enviado. No autorización para desconectar, migrar, crear otro portafolio/WABA, pagar, publicar CTA o desarrollar chatbot.

**PROPOSED — recuperación condicionada:** verificar titularidad y permisos del portafolio, clase de revisión/restricción de Meta, elegibilidad, datos de registro y efectos de cualquier rebind. Para futuro onboarding, preferir Connect with Facebook bajo portafolio administrado por FRACXA, sujeto a confirmación de proveedor y autorización específica. QR probable y causa de 131031 no confirmados; no atribuir causalidad. Si revisión activa, conservar conexión y seguir instrucciones; evaluar rebind solo después de esclarecer restricciones, respaldo, acceso y continuidad. No avanzar G1 a webhook antes de validar entrega API y acceso administrativo. [CP-WEB-017](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#15-handoff-vigente--cp-web-017-2026-12-11). DEC-WEB-011/012 y límites del canal Forms permanecen vigentes.

**Seguimiento de DEC-WEB-013 (CP-WEB-018):** diagnóstico WABA ampliado, sin causa confirmada. PROPOSED — evaluar sandbox de Kapso de forma independiente y sin gasto, sin vincular número FRACXA ni modificar Meta/YCloud, solo contacto voluntario de prueba. No se selecciona otro proveedor, no se autoriza migración, no se relaja G1 ni se inicia desarrollo. [Alcance y criterios SB-01–04](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#16-diagnóstico-ampliado-y-prueba-aislada--cp-web-018-2026-12-11).

**Seguimiento de DEC-WEB-013 (CP-WEB-019):** evaluación aislada Kapso ejecutada por usuario: resultados funcionales favorables para texto y componentes interactivos, sin acreditar Coexistence del número FRACXA. Próxima exploración propuesta: revisión de webhook sandbox; cualquier receptor/despliegue requiere autorización específica. No se adopta Kapso como proveedor definitivo, no se autoriza rebind/migración, gasto ni relajación de G1. [Evidencia §17](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#17-resultados-kapso-sandbox--cp-web-019-2026-12-11).

**Seguimiento de DEC-WEB-013 (CP-WEB-020):** usuario autoriza documentar y organizar la nueva vía experimental y detener trabajo por hoy. WEB-019-SB identifica preparación independiente de receptor Kapso Sandbox en cuenta Cloudflare ya existente. PROPOSED: Worker exclusivo fracxa-whatsapp-sandbox, Free por verificar, workers.dev, recepción firmada sin respuestas ni almacenamiento de conversaciones; despliegue y alta de webhook sujetos a aprobación específica. No modificar infraestructura previa, no seleccionar proveedor definitivo, no alterar G1 ni migrar FRACXA. [Handoff §18](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11).

**Seguimiento DEC-WEB-013 (CP-WEB-021):** usuario ejecutó alta y despliegue de Worker Free y webhook Kapso Sandbox exclusivamente para prueba receptora, con siete controles remotos PASS y texto real recibido. Se preserva código en rama experimental sin merge. PROPOSED — limitar cierre de transporte a una selección real de botón y lista y comprobaciones ya previstas; no añadir infraestructura ni implementar motor hasta resolver G1 o aprobar simulación separada. No sustituir dedup/handoff cuando haya efectos reales. Alternativa manual solo para evaluación, sin apertura comercial autorizada. [Detalle §19](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12).

## DEC-WEB-014 — Cierre de YCloud, adopción de Kapso y homologación Forms (2026-12-12)

**APPROVED:** usuario aprueba cierre de pruebas/documentación, abandonar YCloud y continuar con Kapso + Cloudflare. WA-INC-001 se cierra por descarte, no por corrección del 131031; causa raíz no establecida. DEC-WEB-013 queda histórico para recuperación YCloud; preservar evidencias y salvaguardas de activos. No autoriza migrar, desconectar, contratar ni publicar.

**APPROVED:** Google Forms aprobado CP-WEB-011/014 es referencia funcional: un proceso comercial, dos entradas, una base Sheets. Conservar nueve preguntas como referencia sin exigir todas por chat. Homologar siete categorías y servicios múltiples; comprobar opciones exactas del formulario vigente antes de implementar. Reutilizar lógica Apps Script/Gmail mediante interfaz privada a definir; escritura directa en Sheets no dispara activador Forms. Mantener 16 columnas A:P y revisar propuesta Q/R antes de cambiar. Datos mínimos, aviso, atención humana, motor propio de reglas sin IA; sin otro formulario ni CRM.

WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. No acredita Coexistence FRACXA, eco humano, dedup/replay, costo efectivo ni persistencia de ajuste Invocation logs. No repetir pruebas funcionales ni añadir infraestructura. Preservar número y activos YCloud sin desconexión/rebind automático; no continuar diagnóstico ni soporte. Preparar G1 Kapso: titularidad, elegibilidad, vinculación/desvinculación oficial, entrega API y espejo en app, eco humano en dispositivos, seguridad, continuidad y costos; autorización específica antes de vincular o modificar activos. [CP-WEB-022](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12).

**Seguimiento DEC-WEB-014 — CP-WEB-023 (2026-12-12):** Kapso continúa como proveedor seleccionado. WA-INC-002 identifica conflicto de facturación 3441091, independiente de WA-INC-001 archivado. Usuario autoriza envío de solicitud de liberación a YCloud, ejecutada y confirmada SENT; no autoriza recuperar YCloud ni desconectar/eliminar activos. La transición queda condicionada a confirmación de liberación, titularidad y revisión de impactos. Diseño documental paralelo propuesto, sin abrir WEB-020 ni modificar recursos. [Handoff y evidencias](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#21-transición-empresarial-y-bloqueo-de-facturación--cp-web-023-2026-12-12).

**Complemento DEC-WEB-014 / CP-WEB-023:** Respuesta del asistente Kapso aportada por usuario: 3441091 no identifica al proveedor de crédito; YCloud es probable, no acreditado. No hay bypass Kapso para apropiarse de WABA anterior ni revocar crédito de terceros. Esperar confirmación de offboarding y revocación; respaldo, titularidad, autorización y eventual desconexión antes de un único reintento. Si no hay respuesta, solicitar evaluación de escalamiento a Meta por Kapso Support (no garantizada). Nueva WABA bajo portafolio elegido; decisión irreversible de compartir chats según asistente, sin asumir transferencia de registros API. No es respuesta humana, ticket ni liberación confirmada. [Detalle](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#215-aclaraciones-del-asistente-kapso--seguimiento-wa-inc-002). No constituye decisión adicional sobre historial, alta, baja o migración.

**Seguimiento DEC-WEB-014 — CP-WEB-024 (2026-12-12):** Kapso sigue seleccionado. Usuario ejecutó desconexión B y transición temporal Messenger C; B FAIL 3441091, C PASS parcial al superar esa pantalla, sin confirmación de revocación anterior. Portafolio y activo WhatsApp FRACXA visibles con acceso total; nueva vinculación QR 3441112 no finalizada. WA-INC-003 abierto, WA-INC-002 mitigado no cerrado. Usuario autoriza documentación y correo a soporte Kapso, confirmado SENT; no autoriza nuevas modificaciones de activos. Preservar identidad comercial y control administrativo; no repetir transferencias ni eliminar cuentas. [Detalle y handoff](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#22-control-de-activos-meta-y-vinculación-parcial-kapso--cp-web-024-2026-12-12).

**Seguimiento DEC-WEB-014 — CP-WEB-025 (2026-12-12):** Respuesta Kapso recibida; usuario autorizó un reintento controlado con portafolio y número existentes. Meta y Kapso confirman conexión, usuario acredita visualización de Kapso en app. WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Preferencia propuesta por facturación directa Meta; modalidad efectiva y método de pago pendientes, no autorizar cargos ni crédito intermediado. No repetir incorporación ni borrar activos. [Detalle](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12).

**Seguimiento DEC-WEB-014 — CP-WEB-026 (2026-12-12):** WEB-019 BLOCKED por WA-INC-004 (fallo de envío empresarial Business Account locked en Kapso; código numérico por confirmar); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. WA-INC-003 RESOLVED operativo para incorporación, WA-INC-002 MITIGATED sin revocación anterior acreditada, WA-INC-001 (131031 YCloud) archivado sin resolución causal; WEB-019-SB DONE/PASS, WEB-019-YC CLOSED; WEB-020/021 BLOCKED por gates. Pago directo Meta confirmado en Overview, método válido pendiente. Escalamiento solicitado a Kapso, no acreditado caso Meta. Conservar activos, no repetir incorporación ni activar pagos. Evaluación solicitada: alternativas Forms + atención manual o Forms solo, corte de decisión propuesto, sin aprobación de cambio de alcance. [Detalle](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#24-validación-parcial-y-bloqueo-de-envío--cp-web-026-2026-12-12).

## DEC-WEB-015 — API preferente para futuro CRM y contingencia nativa (2026-12-12)

**APPROVED — dirección estratégica, no implementación:** el usuario confirma el 12/12/2026 intentar la resolución del bloqueo con Meta vía Kapso para conservar la API oficial como canal preferente de conexión con una futura base propia de clientes/CRM. Si no resulta viable, usar WhatsApp Business nativo y registrar solicitudes manualmente, previa validación bidireccional y autorización de operación; si tampoco funciona, mantener Forms/correo. El CRM es independiente del chatbot y de Meta; no se aprueba proveedor de base de datos, backend, nueva interfaz, migración, alta, pago o lanzamiento. Se mantienen DEC-WEB-011/012/014 en su alcance original, salvo la prioridad/contingencia aquí acordada; no ampliar el MVP a CRM.

WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por registro Kapso); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. Solicitud interna de escalamiento abierta; caso Meta Direct Support aún no presentado según última respuesta. Causa y remedio pendientes. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. DEC-WEB-015: intentar recuperar API Kapso como integración preferente con futuro CRM independiente; contingencia WhatsApp Business nativo y registro manual, condicionada a prueba y autorización. Forms/Sheets/Gmail intactos. No construir CRM ni publicar todavía. [Plan maestro v2.2](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#25-escalamiento-y-estrategia-de-integración-comercial--cp-web-027-2026-12-12).

**Complemento DEC-WEB-015 — CP-WEB-028 (2026-12-12):** **APPROVED — alcance documental del Plan A:** WhatsApp Business nativo mínimo + Kapso API como principal plataforma de integración y automatización. El usuario prioriza API y descarta sobredimensionar la app. La aplicación es canal de atención humana y continuidad incluso cuando la API funcione; no es un segundo CRM ni motor conversacional paralelo. Complementa DEC-WEB-015 sin autorizar configuración, pruebas, pagos, publicación o desarrollo de CRM. Nativo mínimo: verificar ida/vuelta manual, perfil (nombre/logotipo/descripción aprobados, solo completar faltantes), bienvenida básica sin conflicto con bot, segundo dispositivo Xavier según DEC-WEB-012 después de primeras pruebas API y antes de G1 definitivo, CTA web en WEB-021/G3; ausencia opcional, catálogo fuera del MVP, biblioteca de respuestas rápidas y etiquetas diferidas. Captura estructurada, bot de reglas, integración de mensajes, clientes/oportunidades y futura base/CRM corresponden a Kapso + integración propia, sujetas a gates y validación; no construir CRM ahora. WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por Kapso); G1 NO-GO temporal. Según última evidencia CP-WEB-027, solicitud interna abierta, caso Meta Direct Support no presentado, causa/remedio pendientes; no se consultó correo nuevamente en este checkpoint. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Forms/Sheets/Gmail y Preview v0.3 intactos. [Plan maestro v2.3](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#26-alcance-mínimo-del-plan-a--cp-web-028-2026-12-12).

## DEC-WEB-016 — CTA nativo independiente (2026-12-12)

**Propuesta histórica — DEC-WEB-016:** separar el CTA nativo de G2/G3 de automatización mediante un incremento mínimo de frontend, sin cambiar Plan A. Enlace oficial wa.me/message aportado por usuario, validado en WhatsApp Web según su reporte. No publicar enlace exacto en Git público hasta autorización expresa. Un botón secundario 'Contactar por WhatsApp' en sección Contacto junto al CTA Forms, con indicación de atención humana y aviso de privacidad aplicable; sin widget, botón flotante, SDK, dependencia, backend, tracking ni API. Reutilizar configuración/estilos existentes, preservar Google Forms y aviso. Proponer WEB-021-NATIVE (PROPOSED, sin rama/PR de implementación) con gate propio: aprobación de alcance/brief y enlace público, revisión WEB-012/013 de aspectos aplicables, responsable y capacidad de atención, pruebas responsive/accesibilidad/enlace/regresión, aprobación explícita antes de merge/publicación. WEB-021/G3 automatizado sigue bloqueado; mismo enlace podrá reutilizarse si se conserva número y enlace activo. No activar B ni renunciar a Kapso. [Plan maestro v2.5](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#28-validación-nativa-y-propuesta-de-cta-independiente--cp-web-030-2026-12-12).

**CP-WEB-031.** El autor autoriza implementar WEB-021-NATIVE en rama independiente para revisión local. La exposición pública del enlace, la fusión y el despliegue requieren autorización expresa.

**APPROVED — DEC-WEB-016 (CP-WEB-034; consolidación CP-WEB-036):** se autorizó y publicó exclusivamente el CTA nativo con aviso v1.1 y atención humana confirmada. PR #27 y ajuste visual PR #28, 381dd0a. WEB-021-NATIVE DONE. Separación de G2/G3 solo para contacto nativo; Plan A y demás gates conservados. No se autoriza automatización, CRM, nuevos pagos o proveedores. [Plan maestro v2.6](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#29-cierre-del-cta-nativo-y-handoff--cp-web-036-2026-12-12).

## DEC-WEB-017 — Paleta XAVA aplicada a FRACXA (2026-12-13)

**APPROVED.** El responsable seleccionó la paleta de la Demo v1.0 XAVA (`demo-v1.0-xava`, `eca456e`) para el frontend FRACXA vigente y confirmó la conformidad visual del portal publicado. Sustituye únicamente la elección cromática anterior de WEB-004; mantiene la marca FRACXA, geometría y acentos naranjas del logotipo, tipografías, composición, contenidos, funcionalidades y contraste de CTA.

**Paleta:** Azules `#041426`, `#071D35`, `#0B2A49`; turquesas `#10B9BD`, `#63D5D5`, oscuro accesible `#00676B`; amarillo `#F3C63B` (hover `#FFD44D`); grises `#435465`, `#71808E`, `#AEB9C1`, `#DBE1E5`, `#E9EDEF`; blancos `#F6F8F8`, `#FFFFFF`; WhatsApp `#25D366`.

**Evidencia:** [CP-WEB-037](product/CHECKPOINTS.md#cp-web-037--paleta-xava-en-fracxa), publicación `37f40d8`, Actions 49132551427 SUCCESS. Sin cambio de alcance comercial, arquitectura o gates.

## DEC-WEB-018 — Control de riesgo y reversibilidad (2026-12-13)

**Directriz operativa registrada tras inconformidad del responsable:** prioridad a retirar método de pago y gestionar las dos incidencias por soporte, sin cambios experimentales. Antes de proponer acciones críticas, documentar evidencia, costo, riesgo, requisitos, reversión verificada y autorización específica; si no se acredita reversibilidad, no presentar la acción como prueba inocua. No agregar métodos de pago, verificar empresa, cambiar activos, repetir altas o envíos, eliminar cuentas ni contratar servicios para diagnosticar. No inferir recuperación de Health, conexión o recepción; acreditar entrega real desde API/Inbox. Los dos casos Meta siguen pendientes de referencia. [Plan maestro v2.7](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#30-auditoría-y-reclamación-financiera--cp-web-038-2026-12-13).

## DEC-WEB-019 — Pausa operativa y revisión financiera (2026-12-13)

**Acuerdo operativo:** suspender temporalmente trabajo de integración Kapso, preservar Coexistence y activos, mantener Forms y WhatsApp nativo en alcance autorizado. Priorizar WA-INC-005 y continuar escalamiento por soporte de ambas incidencias. Revisión manual prevista para 20/12/2026 tras fecha de expiración estimada 19/12 reportada por asistente Meta; plazo no corroborado ni garantía. No verificar empresa, alterar permisos, sustituir tarjeta, eliminar activos, realizar nuevos envíos ni cambios experimentales. Consultar al banco por cargos/posibles restricciones, sin afirmar acción realizada. Cierre WA-INC-005 solo tras comprobar retirada y estado de cargos/autorizaciones; G1 sigue NO-GO. No se cancela Plan A. [Plan maestro v2.8](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#31-pausa-operativa-y-revisión-financiera--cp-web-039-2026-12-13).

## DEC-WEB-020 — Logotipo FRACXA en azul marino y turquesa (2026-12-14)

**APPROVED — dirección cromática y preparación de handoff:** eliminar naranja y amarillo del logo y reutilizar los turquesas XAVA. Mantener geometría y marca FRACXA. Mapeo HEX propuesto en [Especificación WEB-040](product/WEB-040-LOGOTIPO-TURQUESA.md) para revisión visual, no aprobación de implementación ni despliegue. Complementa DEC-WEB-017 y sustituye su conservación de naranja exclusivamente para WEB-040. No cambia colores de la web fuera de logo ni gates comerciales.

**Seguimiento DEC-WEB-019 — CP-WEB-041 (2026-12-14):** CP-WEB-041 — Kapso confirma por correo del 14/12/2026, 12:34:03 Monterrey, que Meta Direct Support recibió un caso combinado para WA-INC-004 (131031) y WA-INC-005 (retirada del último método de pago). Referencia única custodiada en Gmail privado; no hay casos separados. Pendiente respuesta de Meta, causa de bloqueo, restricción de siete días, cargos/autorizaciones y procedimiento de retirada. WEB-019 BLOCKED, G1 NO-GO; ambas incidencias OPEN; WA-INC-005 prioritaria. Pausa y revisión manual 20/12 vigentes salvo solución segura anterior. Sin nuevas pruebas ni cambios de activos/pagos. Recepción y envío nativo operativos según Kapso; envío Inbox no revalidado. No se adopta nueva decisión ni se cancela Plan A. [Plan maestro v2.9](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#32-caso-combinado-ante-meta--cp-web-041-2026-12-14).

## DEC-WEB-021 — Dominio corporativo y organización WEB-009 (2026-12-15)

**APPROVED — adquisición reportada y organización documental únicamente.** WEB-009 IN_PROGRESS (solo planificación documental), CP-WEB-043 / DEC-WEB-021. Dominio fracxa.com adquirido en Spaceship el 2026-12-15 según confirmación del responsable y visto bueno de su hermano; USD 3.80 cotizados con ICANN, renovación anunciada USD 10.68 más posibles cuotas/impuestos. Compra final, titularidad efectiva y fecha de vencimiento pendientes de evidencia privada. Cloudflare es candidato, no proveedor definitivo aprobado. Próxima acción WEB-009-A: corroborar registro y gobernanza por lectura; B: evaluar alternativas y aprobar arquitectura antes de configurar. DNS, hosting y activación NO-GO; sin nuevo gasto ni cambio de publicación. WEB-008, WEB-012/013, WEB-016/017 y gates originales conservados; correo corporativo diferido de la intervención inmediata, cierre WEB-009 condicionado a resolución o aplazamiento formal. WEB-019 sigue BLOCKED; no se modifica su alcance.

El responsable aprueba conservar el repositorio y utilizar WEB-009 existente, con paquetes A–G y un plan maestro, sin sistema de registro paralelo. Anticipación de A y B documental respecto a WEB-008, no excepción para publicación. No autoriza contratar hosting, cambiar DNS, conectar cuentas, activar correo o migrar portal; decisión de arquitectura y gate de activación separados. Cloudflare candidato, objetivo sin costo adicional condicionado a evaluación. Mantener titularidad y evidencia privadas, separación del laboratorio personal, canales actuales y DEC-WEB-018/019. [Plan maestro WEB-009 v1.0](product/WEB-009-DOMAIN-HOSTING.md).

**Seguimiento DEC-WEB-021 — CP-WEB-044 (2026-12-15):** WEB-009-A IN_PROGRESS: compra de fracxa.com acreditada por recibo Spaceship del 15/12/2026, USD 3.80 por un año; vencimiento 15/12/2027, auto-renovación ON por USD 10.88 según panel (tarifa futura no garantizada), privacidad WHOIS privada, registrante individual y contactos configurados; 0 productos conectados. Nameservers launch1.spaceship.net / launch2.spaceship.net, propagación ONLINE según panel, 0 registros DNS personalizados visibles. Pendientes: verificación del contacto, bloqueo de transferencia, DNSSEC/DS y verificación DNS independiente, seguridad/recuperación, responsables y custodia privada del recibo. B–G PROPOSED; configuración, DNS y activación NO-GO. Cloudflare candidato, no seleccionado; primero completar A, evaluar B y aprobar arquitectura, preparar preview independiente antes del cambio efectivo de DNS. Sin cambio de código, servicio, gastos ni alcance comercial; CP-WEB-042 preservado, WEB-019 BLOCKED sin cambios de estado en este checkpoint. [Plan maestro WEB-009 v1.1](product/WEB-009-DOMAIN-HOSTING.md). Se autoriza persistencia documental exclusivamente. No se selecciona proveedor, no se aprueba delegación, integración Git, cambio de titularidad, gasto ni publicación. La ruta propone preview antes de cambio efectivo de DNS, sujeta a evaluación y autorización. No se altera DEC-WEB-018/019.

**Seguimiento DEC-WEB-021 — CP-WEB-045 (2026-12-15):** WEB-009-A IN_PROGRESS (CP-WEB-045): DNSSEC activo en Spaceship; NS y DS contrastados mediante consultas dig de solo lectura desde equipo del responsable a 1.1.1.1 y 8.8.8.8, NOERROR y AD en las tres respuestas. DS coincidente con panel; TTL observados 86400 y 21600 s, no TTL autoritativo confirmado. Fortalecimiento de seguridad realizado por el responsable: 2FA activo según panel, custodia privada de material de recuperación confirmada por declaración, sin inspeccionar ni publicar credenciales. Controles administrativos y revisión de recuperación pendientes antes de cambios críticos. B–G PROPOSED; se puede preparar evaluación B exclusivamente documental sin cerrar A. C/D/F y cualquier cambio de DNS, permisos, proveedor o publicación NO-GO hasta sus gates. Cloudflare sigue candidato. Sin cambios de código, DNS, hosting, alcance comercial ni gastos reportados; último despliegue acreditado CP-WEB-042 preservado. WEB-019 fuera del alcance. [Plan maestro WEB-009 v1.2](product/WEB-009-DOMAIN-HOSTING.md). El responsable autorizó persistencia documental y confirmó custodia privada. No se crea decisión de proveedor ni se acepta excepción de publicación; revisión de recuperación y pendientes A antes de cambios críticos. Investigación B puede prepararse sin acciones externas. Se mantienen DEC-WEB-018/019.

## DEC-WEB-022 — Infraestructura estática y publicación controlada con Codex (2026-12-15)

**APPROVED — arquitectura objetivo y estrategia, no ejecución.** CP-WEB-046 / DEC-WEB-022: arquitectura objetivo aprobada por responsable el 15/12/2026: Spaceship registrador, Cloudflare DNS Free y Workers Static Assets Free, GitHub Actions como compilador y Codex como ejecutor de implementación/publicación controlada; www.fracxa.com canónico propuesto y apex redirigido tras validación. Workers Builds diferido. Herramientas interactivas en navegador como requisito futuro, sin autorizar desarrollo ni tarifas reales. B: selección documental aprobada; preflight de cuenta, permisos, condiciones, artefacto y recuperación pendiente. A IN_PROGRESS; C–G PROPOSED y NO-GO hasta gates. Sin cambios externos, frontend, DNS, gastos o publicación. Mantener último despliegue CP-WEB-042 y alcance comercial existente; WEB-019 fuera de alcance.

El responsable acepta la propuesta y que Codex prepare/ejecute publicación adecuada según gates y aprobación expresa. Se incorpora requisito de interactividad futura en navegador, sin desarrollo autorizado. No se aprueba migración, creación de recursos, conexión Git, emisión de tokens, contratación, cambios de workflow ni publicación. Se conserva DEC-WEB-021 y las restricciones de DEC-WEB-018/019. [Plan maestro WEB-009 v1.3](product/WEB-009-DOMAIN-HOSTING.md); [evaluación y estrategia](product/references/web-009/WEB-009-B-HOSTING-PUBLICATION.md).

**Seguimiento DEC-WEB-022 — CP-WEB-047 (2026-12-15):** CP-WEB-047: preflight técnico de Codex favorable condicionado para D (preview aislada), NO-GO operativo hasta autorización específica y cierre de controles A/B; publicación y DNS NO-GO. Snapshot remoto 824b027, npm run check PASS reportado con datos sintéticos, 14 archivos/4,079,623 bytes, mayor 1,402,089 bytes; guardas negativas PASS reportado. Código, lockfile y workflow corroborados por revisión remota; build/hash no reproducidos por agente. Arquitectura DEC-WEB-022 sin cambio; B sigue IN_PROGRESS por cuenta, plan, permisos y segregación pendientes. D–G y C no ejecutados. Herramientas interactivas solo capacidad general futura. Sin nuevos servicios, costos, DNS, código ni publicación; CP-WEB-042 preservado, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.4](product/WEB-009-DOMAIN-HOSTING.md). [Evidencia técnica Codex](product/references/web-009/WEB-009-B-PREFLIGHT-CODEX.md). No se crea nueva decisión ni se presume autorización D/C/F. Mantener DEC-WEB-018/019/021/022.

**Seguimiento DEC-WEB-022 — CP-WEB-048 (2026-12-15):** CP-WEB-048: cuenta Cloudflare FRACXA diferenciada de la cuenta del laboratorio, bajo mismo perfil de usuario; Workers Free y Observability Free activos, USD 0 base, sin suscripción de pago ni método de pago visible en Billing. Perfil verificado, administrador autorizado activo y 2FA TOTP observado; custodia redundante de recuperación declarada por responsable, no auditada. Account home muestra pantalla inicial sin recursos visibles; inventario de dominios y Workers por listas específicas aún no corroborado. B: preflight técnico favorable CP-WEB-047 y controles de cuenta principales acreditados por capturas; confirmar inventario específico, alcance efectivo de permisos de despliegue y condiciones antes de D. A IN_PROGRESS con pendientes de Spaceship. D GO técnico condicionado, NO-GO operativo hasta gates A/B y autorización expresa. C/F y publicación NO-GO. Sin cambios DNS, código, publicación ni nuevos cargos reportados; cuenta separada preparada por responsable, sin creación de recursos por agente. DEC-WEB-022 vigente; laboratorio y sandbox previo sin intervención; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.5](product/WEB-009-DOMAIN-HOSTING.md). Separación por cuenta acreditada mediante capturas; identidad compartida, permisos de ejecución pendientes. No se crea nueva decisión ni autorización D/C/F; mantener DEC-WEB-018/019/021/022.

**Seguimiento DEC-WEB-021/022 — CP-WEB-049 (2026-12-15):** CP-WEB-049: WEB-009-A DONE para los controles administrativos acordados. Consulta ICANN/RDAP aportada por responsable: fracxa.com, clientTransferProhibited, NS de Spaceship concordantes, registro 15/12/2026 y vencimiento 15/12/2027, privacidad pública corroborada. Soporte humano de Spaceship confirmó el 15/12/2026 que la información de contacto ya está verificada y no requiere acción adicional. Responsable confirmó custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación. No se auditó almacén, no se ensayó recuperación completa ni se designó segundo responsable; continuidad y recuperación operativa deberán revisarse antes de cambios críticos y en G. B IN_PROGRESS: cuenta FRACXA Free segregada y preflight técnico favorable condicionado; inventario específico Domains y Workers & Pages, permisos efectivos y condiciones pendientes. D GO técnico condicionado, NO-GO operativo hasta cierre B, comprobación de gates y autorización expresa; C/F y publicación NO-GO. Sin cambios de infraestructura, DNS, código, costos, permisos ni canales comerciales; CP-WEB-042 y DEC-WEB-022 preservados, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.6](product/WEB-009-DOMAIN-HOSTING.md). No se crea nueva decisión de arquitectura ni se infiere autorización de D/C/F o cambio de titularidad.

**Seguimiento DEC-WEB-022 — CP-WEB-050 (2026-12-15):** CP-WEB-050: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Capturas del responsable en cuenta FRACXA: Domains sin zonas visibles, Workers & Pages (Show all) sin proyectos, subdominio fracxa.workers.dev asignado, consumo diario mostrado 0/100000 solicitudes y 0/200000 eventos de observabilidad; Cloudflare Access requiere configuración Zero Trust, no activada. Plan Free y facturación CP-WEB-048 preservados. Documentación oficial consultada 15/12/2026: assets estáticos sin cargo ni límite de solicitudes, 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día Free, no límite de visitas estáticas. Objetivo USD 0 adicionales, condicionado al alcance estático y condiciones efectivas. Propuesta: responsable crea Worker aislado fracxa-preview tras autorización específica; token Editor de Worker individual existente para Codex si disponible, sin permisos globales, DNS o facturación. Creación exige Admin de producto; sin recurso/token creado ni prueba de permisos efectivos. B no cerrado; GO técnico condicionado para D, NO-GO operativo hasta verificar permisos/recuperación aplicable y autorización específica. Handoff Codex exclusivamente preparatorio; no cambios externos, código, workflows, gastos, DNS ni publicación. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.7](product/WEB-009-DOMAIN-HOSTING.md). Estrategia de permisos y nombre de Worker propuestos, no decisión de ejecución; no se crea nueva DEC.

## DEC-WEB-023 — Preview pública de ensayo sin captación (2026-12-15)

**Estado:** APPROVED — CP-WEB-051; autorización expresa del responsable para adecuación local, no infraestructura ni despliegue.

**Decisión:** adoptar fixture público con Google Forms y WhatsApp inactivos, conservar apariencia e identificar ensayo; noindex no es control de acceso. Alternativa protegida/Zero Trust diferida. Paquete anterior con WhatsApp real solo loopback. Generar nuevo paquete/hash/manifiesto, validar ausencia de captación y custodia privada recuperable. Preservar canales del portal vigente y validar candidato productivo separado en E.

**Límites:** B IN_PROGRESS; D GO técnico local, NO-GO remoto hasta controles y autorización específica; no crear Worker/token, Zero Trust, DNS ni publicar. C/F gates intactos; DEC-WEB-022 se conserva. [Plan v1.8](product/WEB-009-DOMAIN-HOSTING.md), [informe](product/references/web-009/WEB-009-D-LOCAL-VALIDATION.md) y [handoff](product/references/web-009/WEB-009-D-FIXTURE-CODEX.md).
