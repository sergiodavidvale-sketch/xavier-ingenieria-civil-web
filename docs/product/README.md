# Product workspace — evolución de la demo XAVA al producto FRACXA

**Inicio de planificación:** 2026-12-09  
**Estado:** P0/P1 cerrados; Preview v0.3 desplegada; E2E LIVE de control validado / apertura comercial general pendiente  
**Baseline:** V4-B aprobada como Demo v1.0 en CP-WEB-005.

## Objetivo y límites

Transformar la demo XAVA en el producto digital corporativo **FRACXA**, con publicación de fotografías, renders, videos y proyectos reales, captación de oportunidades, gestión comercial y lanzamiento productivo. No se selecciona proveedor de backend, dominio, CMS, correo ni hosting definitivo en este checkpoint. El usuario aprobó FRACXA el 2026-12-09 como marca definitiva y nombre del producto digital, en correspondencia nominal con **FRACXA, S.A. de C.V.**; la ejecución visual v0.2 fue aceptada en CP-WEB-009 y el estado jurídico de la sociedad se verifica por separado.

El repositorio actual es la memoria canónica del producto. El repositorio privado `xava-corporate-memory` conserva la formalización jurídica y datos personales de socios; no es una base de datos comercial. No se incorporan prospectos, clientes, cotizaciones reales ni documentos privados al Git público.

## Mapa de fuentes canónicas

| Pregunta | Fuente |
|---|---|
| ¿Qué versión y fase están activas? | [Project status](../project-status.md) |
| ¿Cuál es la ruta y los gates? | [Product roadmap](../product-roadmap.md) |
| ¿Cómo se trabaja y se acepta cada tarea? | [WORKFLOW](WORKFLOW.md) |
| ¿Qué trabajo falta y qué lo bloquea? | [BACKLOG](BACKLOG.md) |
| ¿Qué se decidió y por qué? | [Decision log](../decision-log.md) |
| ¿Qué material se puede publicar? | [CONTENT_REGISTER](CONTENT_REGISTER.md) |
| ¿Qué arquitectura, requisitos y límites se proponen? | [ARCHITECTURE](ARCHITECTURE.md) |
| ¿Dónde se quedó el trabajo y qué se verificó? | [CHECKPOINTS](CHECKPOINTS.md) |
| ¿Cómo funciona el piloto privado de captación y qué se probó? | [Lead Capture MVP v0.4](WEB-010-LEAD-CAPTURE-MVP.md) |
| ¿Cómo se ejecutará el nuevo canal WhatsApp? | [WhatsApp Contact & Lead Capture MVP — WEB-019/020/021](WEB-019-WHATSAPP-CAPTURE-MVP.md) |

No duplicar estados en múltiples documentos: project-status es el punto de entrada; el backlog contiene tareas; roadmap los gates; decision-log decisiones; checkpoints evidencia cronológica. Si una decisión cambia, registrar la sustitución y actualizar las referencias.

## Recuperación en una sesión nueva

1. Leer AGENTS.md, README raíz, project-status, roadmap y este índice.
2. Leer el último checkpoint y las tareas ACTIVAS/READY del backlog. Revisar rama, diff/PR y código aplicable; si no se puede comprobar, indicarlo.
3. Leer las decisiones pertinentes y el documento de arquitectura/contenido de la fase.
4. Reanudar la tarea seleccionada; no adelantar la fase ni reabrir decisiones aprobadas sin nueva instrucción.
5. Al cerrar la sesión, dejar evidencia, estado, bloqueos y próximo paso. Si se trabajó en una rama no integrada, identificarla y distinguirla del estado publicado.

## Próxima acción

P1 cerrado; Preview v0.3 desplegada y CTA verificado. [Lead Capture MVP v0.4](WEB-010-LEAD-CAPTURE-MVP.md), CP-WEB-014 consolidado: E2E LIVE de control PASS, cerrar gates WEB-012/013 antes de apertura pública.  P2: inventario y flujo editorial en paralelo. La [auditoría de V4-B](WEB-001-AUDIT-V4B.md) conserva las evidencias de P0.

**CP-WEB-015:** nuevo subproyecto WhatsApp, planificación aprobada. Recuperar su plan maestro y WEB-019; no crear código del chatbot hasta G1. Mantener los gates de CP-WEB-014 y la versión pública v0.3.

**CP-WEB-016 histórico (sustituido por CP-WEB-017):** WEB-019 en ejecución, eSIM y WhatsApp Business preparados, número Connected en YCloud Free, WABA Pending. Consultar [handoff vigente](WEB-019-WHATSAPP-CAPTURE-MVP.md#14-handoff-vigente--cp-web-016-2026-12-11). Próximo: prueba manual y sincronización; segundo teléfono pospuesto, sin G1 PASS.

**CP-WEB-017 — evidencia de incidencia (ampliada en CP-WEB-018):** WEB-019 BLOCKED: manual/sync y autenticación API PASS; entrega API FAIL 131031, acceso a Meta no acreditado. Correo soporte SENT, respuesta pendiente de comprobar. [Handoff vigente](WEB-019-WHATSAPP-CAPTURE-MVP.md#15-handoff-vigente--cp-web-017-2026-12-11). Conservar vínculo y número; no rebind, webhook ni chatbot hasta resolver controles. WEB-020/021 BLOCKED; Preview v0.3 permanece publicada.

**CP-WEB-018 — diagnóstico ampliado (resultados en CP-WEB-019):** [diagnóstico ampliado y sandbox propuesto](WEB-019-WHATSAPP-CAPTURE-MVP.md#16-diagnóstico-ampliado-y-prueba-aislada--cp-web-018-2026-12-11). WABA CLIENT_OWNED/PENDING, empresa not_verified; 131031 sigue sin causa confirmada. Preservar línea y esperar soporte, evaluar entorno compartido sin conectar activos propios. WEB-019/020/021 BLOCKED; sin código ni publicación.

**CP-WEB-019 — resultados funcionales (continuación CP-WEB-020):** [Kapso Sandbox, evidencia y próxima acción](WEB-019-WHATSAPP-CAPTURE-MVP.md#17-resultados-kapso-sandbox--cp-web-019-2026-12-11). Texto y componentes interactivos entregados, selección visible en Inbox; recepción programática pendiente. Inspeccionar Webhooks sin crear infraestructura. WEB-019/020/021 BLOCKED, YCloud/FRACXA preservado y WA-INC-001 abierto; no migración ni cambios de publicación.

**CP-WEB-020 — cierre histórico:** [cierre de jornada y secuencia exacta](WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11). WEB-019-SB READY para preparación de receptor; Kapso formulario webhook inspeccionado, no guardado; Cloudflare cuenta existente abierta, Compute → Workers & Pages siguiente. Plan Free por comprobar. WEB-019/020/021 BLOCKED, sin despliegue ni cambios a activos previos. Revisar soporte YCloud si hay respuesta.

**CP-WEB-021 histórico (sustituido por CP-WEB-022):** [receptor operativo y alcance mínimo](WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12). WEB-019-SB IN_PROGRESS; Free confirmado, Worker y webhook activos, texto real PASS, botón/lista pendientes. [Código experimental y tests](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e) sin merge. No más infraestructura por ahora; WEB-019/020/021 BLOCKED.

**CP-WEB-022 histórico (sustituido por CP-WEB-023):** [plan maestro v1.7](WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12). WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. DEC-WEB-014: Forms referencia funcional, código [ec7dc58](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e) preservado. No más pruebas Sandbox ni diagnóstico YCloud; preparar G1 Kapso sin vincular hasta aprobación. Preview v0.3 intacta.

**CP-WEB-023 histórico (sustituido por CP-WEB-024):** [plan maestro v1.8](WEB-019-WHATSAPP-CAPTURE-MVP.md#21-transición-empresarial-y-bloqueo-de-facturación--cp-web-023-2026-12-12). WEB-019 BLOCKED por WA-INC-002 (Meta 3441091, facturación de socio anterior); G1 empresarial no aprobado. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED y WA-INC-001 (131031) cerrado sin resolución técnica; WEB-020/021 BLOCKED por gates. Reporte Kapso enviado según usuario; solicitud de liberación YCloud confirmada SENT en Gmail. Próximo: revisar respuestas y confirmar titularidad/impactos antes de desconectar socio, luego Coexistence Kapso. Diseño documental Forms paralelo propuesto; no código ni recursos nuevos. Preview v0.3 intacta.

**Complemento histórico CP-WEB-023:** Respuesta del asistente Kapso aportada por usuario: 3441091 no identifica al proveedor de crédito; YCloud es probable, no acreditado. No hay bypass Kapso para apropiarse de WABA anterior ni revocar crédito de terceros. Esperar confirmación de offboarding y revocación; respaldo, titularidad, autorización y eventual desconexión antes de un único reintento. Si no hay respuesta, solicitar evaluación de escalamiento a Meta por Kapso Support (no garantizada). Nueva WABA bajo portafolio elegido; decisión irreversible de compartir chats según asistente, sin asumir transferencia de registros API. No es respuesta humana, ticket ni liberación confirmada. [Detalle](WEB-019-WHATSAPP-CAPTURE-MVP.md#215-aclaraciones-del-asistente-kapso--seguimiento-wa-inc-002).

**CP-WEB-024 histórico (sustituido por CP-WEB-025):** [plan maestro v1.9](WEB-019-WHATSAPP-CAPTURE-MVP.md#22-control-de-activos-meta-y-vinculación-parcial-kapso--cp-web-024-2026-12-12). WEB-019 BLOCKED por WA-INC-003 (Meta 3441112, emparejamiento/finalización Coexistence); G1 no aprobado. WA-INC-002 (3441091) MITIGATED en el último intento, revocación de crédito anterior no acreditada. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Portafolio y activo WhatsApp accesibles con control total; número Conectado en Meta, Kapso 0/1. Soporte Kapso SENT, sin resolución. Próximo: verificar respuesta y mensajería manual, conservar activos y reanudar solo con instrucciones específicas. Diseño documental Forms paralelo propuesto; Preview v0.3 intacta.

**CP-WEB-025 histórico (sustituido por CP-WEB-026):** [plan maestro v2.0](WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12). WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Respuesta Kapso y reintento exitoso acreditados; Meta y Kapso confirman conexión, app confirmada por usuario. 1/1 y Payment issue/Issues. Próximo: prueba entrante y respuesta Inbox sin pagos, luego controles G1. No repetir alta ni enviar nuevo correo sin aprobación. Preview v0.3 intacta.

**CP-WEB-026 histórico (sustituido por CP-WEB-027):** [plan maestro v2.1](WEB-019-WHATSAPP-CAPTURE-MVP.md#24-validación-parcial-y-bloqueo-de-envío--cp-web-026-2026-12-12). WEB-019 BLOCKED por WA-INC-004 (fallo de envío empresarial Business Account locked en Kapso; código numérico por confirmar); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. WA-INC-003 RESOLVED operativo para incorporación, WA-INC-002 MITIGATED sin revocación anterior acreditada, WA-INC-001 (131031 YCloud) archivado sin resolución causal; WEB-019-SB DONE/PASS, WEB-019-YC CLOSED; WEB-020/021 BLOCKED por gates. Diagnóstico y escalamiento solicitados, preservar número y activos. Health actualizado, WABA/número LIMITED, app AVAILABLE; Support Home 0 cuentas de mensajes, causa no acreditada. Próximo: revisar respuesta y evaluar continuidad vs MVP simplificado sin chatbot. Sin nuevos pagos, pruebas ni cambios de alcance aprobados. Preview v0.3 intacta.

**CP-WEB-027 histórico (alcance precisado por CP-WEB-028):** WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por registro Kapso); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. Solicitud interna de escalamiento abierta; caso Meta Direct Support aún no presentado según última respuesta. Causa y remedio pendientes. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. DEC-WEB-015: intentar recuperar API Kapso como integración preferente con futuro CRM independiente; contingencia WhatsApp Business nativo y registro manual, condicionada a prueba y autorización. Forms/Sheets/Gmail intactos. No construir CRM ni publicar todavía. [Plan maestro v2.2](WEB-019-WHATSAPP-CAPTURE-MVP.md#25-escalamiento-y-estrategia-de-integración-comercial--cp-web-027-2026-12-12). Próxima acción: revisar confirmación de caso Meta y remedio, no repetir pruebas ni altas mientras soporte tenga evidencia suficiente.

**CP-WEB-028 vigente:** **APPROVED — alcance documental del Plan A:** WhatsApp Business nativo mínimo + Kapso API como principal plataforma de integración y automatización. El usuario prioriza API y descarta sobredimensionar la app. La aplicación es canal de atención humana y continuidad incluso cuando la API funcione; no es un segundo CRM ni motor conversacional paralelo. Complementa DEC-WEB-015 sin autorizar configuración, pruebas, pagos, publicación o desarrollo de CRM. Nativo mínimo: verificar ida/vuelta manual, perfil (nombre/logotipo/descripción aprobados, solo completar faltantes), bienvenida básica sin conflicto con bot, segundo dispositivo Xavier según DEC-WEB-012 después de primeras pruebas API y antes de G1 definitivo, CTA web en WEB-021/G3; ausencia opcional, catálogo fuera del MVP, biblioteca de respuestas rápidas y etiquetas diferidas. Captura estructurada, bot de reglas, integración de mensajes, clientes/oportunidades y futura base/CRM corresponden a Kapso + integración propia, sujetas a gates y validación; no construir CRM ahora. WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por Kapso); G1 NO-GO temporal. Según última evidencia CP-WEB-027, solicitud interna abierta, caso Meta Direct Support no presentado, causa/remedio pendientes; no se consultó correo nuevamente en este checkpoint. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Forms/Sheets/Gmail y Preview v0.3 intactos. [Plan maestro v2.3](WEB-019-WHATSAPP-CAPTURE-MVP.md#26-alcance-mínimo-del-plan-a--cp-web-028-2026-12-12).
