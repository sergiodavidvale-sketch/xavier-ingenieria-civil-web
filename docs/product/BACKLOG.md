# Backlog inicial — producto digital

**Corte:** 2026-12-12. Propuesta de trabajo, no calendario comprometido. Las prioridades y dependencias se ajustan mediante decisiones documentadas. P0 está cerrado. No marcar DONE sin evidencia.

| ID | Fase | Entregable / criterio de aceptación | Depende de | Estado |
|---|---|---|---|---|
| WEB-001 | P0 | Auditoría V4-B: navegación, hero, oferta, contacto, responsive, accesibilidad básica, rendimiento y honestidad de demo; evidencias y lista de hallazgos | Baseline V4-B | DONE — [QA funcional aceptada](WEB-001-AUDIT-V4B.md) |
| WEB-002 | P0 | Cierre de correcciones críticas/menores acordadas; congelar Demo v1.0 con commit/tag y aprobación | 001 | DONE — Demo v1.0 (`eca456e`), CP-WEB-005 |
| WEB-003 | P1 | [Brief de identidad FRACXA](WEB-003-BRIEF-FRACXA.md) | 002 | DONE |
| WEB-004 | P1 | Sistema visual aprobado: logo/isotipo, paleta, tipografía, componentes, responsive, accesibilidad y aplicaciones | 003 | DONE — v0.2 aceptada, CP-WEB-009 |
| WEB-005 | P2 | Inventario real de fotografías, renders, videos y proyectos; permisos y fichas completas | 003 | PROPOSED |
| WEB-006 | P2 | Arquitectura de información, textos y oferta verificada; mapa de sitio y prototipos | 004,005 | PROPOSED |
| WEB-007 | P2 | Pipeline de contenido: ingesta, clasificación, optimización, revisión, publicación y retiro; evaluar CMS si aporta valor | 005,006 | PROPOSED |
| WEB-008 | P3 | Web corporativa implementada en preview: páginas, navegación, portafolio, recursos reales y CTA; sin falsas atribuciones | 004,006,007 | PROPOSED |
| WEB-009 | P3 | Datos comerciales autorizados, dominio/correo elegidos y plan DNS/hosting/preview; no publicar datos no confirmados | 003,008 | PROPOSED |
| WEB-010 | P4 | Requisitos de captación: formulario, campos mínimos, folio, estados, destinatarios, errores, notificaciones, métricas | 008 (excepto piloto sintético autorizado) | REVIEW — [Lead Capture MVP](WEB-010-LEAD-CAPTURE-MVP.md), v0.3 publicada / E2E v0.4 LIVE de control PASS |
| WEB-011 | P4 | Arquitectura y modelo de datos aprobados: API/DB/autenticación, proveedores, costo, entornos y plan de migración | 010 | PROPOSED — piloto Google autorizado, arquitectura definitiva pendiente |
| WEB-012 | P4 | Gate de privacidad y seguridad: aviso aplicable, acceso, retención, antiabuso, backups y pruebas con datos sintéticos | 011 | IN_PROGRESS — aviso v1.0 aprobado y publicado; permisos finales, proveedor, retención y recuperación pendientes |
| WEB-013 | P5 | Captación operativa en staging: envío validado, persistencia, folio, confirmación y aviso interno, reintentos sin duplicados | 009,010,011,012 (excepto piloto sintético autorizado) | REVIEW — E2E LIVE de control PASS; acceso de terceros, negativos y gate pendientes |
| WEB-014 | P5 | Panel privado de gestión: solicitudes, responsables, estados e historial; acceso autorizado probado | 012,013 | PROPOSED |
| WEB-015 | P6 | Gestión comercial mínima: prospectos, clientes, oportunidades y cotizaciones/referencias; seguimiento y filtros | 014 | PROPOSED |
| WEB-016 | P7 | SEO, accesibilidad, rendimiento, analítica responsable, QA end-to-end, monitoreo y recuperación | 008,012,013,015 | PROPOSED |
| WEB-017 | P7 | Go/no-go Production v1.0: aprobación, dominio/TLS, contacto real, aviso, seguridad, pruebas y rollback; publicación y smoke test | 009,012,016 | PROPOSED |
| WEB-018 | P7 | Operación: responsables de contenido, prospectos, soporte y mantenimiento; revisión de métricas y backups | 017 | PROPOSED |

| WEB-019 | P4/P5 piloto WhatsApp | [Viabilidad empresarial Kapso + Coexistence (G1)](WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12): número, API/webhook, eco humano, costos y continuidad | CP-WEB-014, conexión acreditada, validación controlada y autorización específica | IN_PROGRESS — incorporación PASS; Payment issue, G1 pendiente |
| WEB-019-YC | Historial de WEB-019 | YCloud y WA-INC-001 (131031), CP-WEB-016–018 preservados | DEC-WEB-014 | CLOSED — descartado, sin resolución técnica |
| WEB-019-SB | Exploración aislada de WEB-019 | [Kapso Sandbox + Cloudflare](WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12): texto/botón/lista reales y HTTP 200 | No sustituye G1 | DONE — PASS transporte |
| WEB-020 | P4/P5 piloto WhatsApp | Chatbot propio de reglas homologado con Google Forms y registro Sheets/Gmail; QA E2E, regresión y recuperación (G2) | 019 G1 PASS | BLOCKED |
| WEB-021 | P5 piloto WhatsApp | CTA y aviso, seguridad, aceptación visual, build/deploy y operación autorizada Preview v0.4 (G3) | 020 G2 PASS, 012/013, aprobación expresa | BLOCKED |

Fuera de alcance inicial: portal de clientes, gestión integral de obra, ERP/contabilidad, automatizaciones complejas, cobros, adjuntos de clientes sin diseño de seguridad. Registrar nueva decisión si se incorporan.

## Criterio de selección

P1 cerrado; demo v0.2 desplegada (CP-WEB-009/010). Excepción aprobada DEC-WEB-008: adelantar piloto sintético WEB-010 con Google Forms/Sheets/Apps Script/Gmail. Núcleo de registro y dos correos PASS; no cerrar P4/P5 ni alterar gates de privacidad y lanzamiento. Próximo: revisar formulario/automatización y completar prueba restringida con datos sintéticos. P2/P3 siguen pendientes en paralelo; no declarar DONE el inventario ni activar captación real.

**CP-WEB-011:** sustituye la próxima acción de CP-WEB-010. Formulario aprobado y E2E sintético PASS. Siguiente: [único incremento consolidado](WEB-010-LEAD-CAPTURE-MVP.md#único-incremento-siguiente--preview-v03--captación-mínima) de Apps Script, configuración privada, aviso, integración y QA. Verificar cierre TEST primero. Mantener gates y no habilitar captación real sin aprobación.

**CP-WEB-013:** candidata local v0.3 con CTA habilitado; build público OFF. E2E v0.4 confirmado por el usuario. Revisar candidata y resolver publicación y permisos antes de habilitar solicitudes.

**CP-WEB-014:** v0.3 publicada con aviso; prueba LIVE restringida registrada, notificación comercial recibida. Redeploy del CTA solicitado, no equivale a autorización de recepción pública. Mantener WEB-012/013 abiertos hasta revisar condiciones de proveedores, privacidad y controles pendientes. P2/P3 y restantes fases sin cambios.

**CP-WEB-014 consolidado:** desarrollo funcional del MVP terminado para camino exitoso, sin nuevos módulos. No marcar DONE WEB-010/013 ni cerrar P4/P5 hasta revisar criterios pendientes. Prioridad inmediata: gate WEB-012 y autorización de operación; P2/P3 sin cambios.

**CP-WEB-015 / DEC-WEB-011:** se abre subproyecto [WhatsApp Contact & Lead Capture MVP](WEB-019-WHATSAPP-CAPTURE-MVP.md), sin cambiar prioridades P2/P3 ni cerrar gates del formulario. WEB-019 es la única tarea nueva habilitada para preparación; G1 debe acreditar Coexistence antes del chatbot completo. No activar servicios ni gastar sin aprobación.

**CP-WEB-016 / DEC-WEB-012:** WEB-019 en ejecución. Número conectado en YCloud Free (WABA Pending); siguiente prueba manual bidireccional y sincronización, después API/webhook. Segundo dispositivo pospuesto por el usuario, necesario antes del cierre definitivo de G1. WEB-020/021 BLOCKED; no cambio de alcance ni de publicación.

**CP-WEB-017 / DEC-WEB-013:** [evidencia y recuperación](WEB-019-WHATSAPP-CAPTURE-MVP.md#15-handoff-vigente--cp-web-017-2026-12-11). WEB-019 BLOCKED por 131031 y acceso administrativo sin acreditar. Correo soporte SENT, ticket/respuesta no confirmados. No desconectar, crear otros activos, repetir envío ni iniciar webhook hasta aclarar restricción y acceso. WEB-020/021 BLOCKED; segundo dispositivo sigue diferido; Preview v0.3 y Forms intactos.

**CP-WEB-018:** [diagnóstico ampliado y evaluación sandbox](WEB-019-WHATSAPP-CAPTURE-MVP.md#16-diagnóstico-ampliado-y-prueba-aislada--cp-web-018-2026-12-11). WABA CLIENT_OWNED, APPROVED (valor predeterminado documentado), PENDING y not_verified; método de pago asociado e isOnBizApp True; campos de restricción nulos en proyección, sin diagnóstico causal. WEB-019 continúa BLOCKED. Evaluación independiente SB-01–04 propuesta, NOT_RUN; solo sandbox compartido, sin vincular número FRACXA ni contratar; no sustituye G1. WEB-020/021 BLOCKED.

**CP-WEB-019:** [Kapso Sandbox: resultados y siguiente control](WEB-019-WHATSAPP-CAPTURE-MVP.md#17-resultados-kapso-sandbox--cp-web-019-2026-12-11). SB-01/02 PASS, SB-03 entrega PASS/costo NOT_RUN, SB-04 PARCIAL: texto, botones y lista recibidos; selecciones cotización e industrial visibles en Inbox. Próximo: inspeccionar Integrate → Webhooks y contrastar contrato oficial; sin alta de recursos. WA-INC-001 abierto, WEB-019/020/021 BLOCKED, G1 no cerrado. Sin migración, chatbot, integración Google ni publicación.

**CP-WEB-020 — cierre de jornada:** [handoff Kapso + Cloudflare](WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11). Formulario webhook Sandbox inspeccionado, Message received previsto, Advanced v2 y secreto disponibles; no creado. Cuenta Cloudflare existente abierta, Compute → Workers & Pages pendiente, plan Free por verificar. WEB-019-SB READY para preparación, ejecución condicionada; WEB-019/020/021 BLOCKED. Preservar recursos previos y YCloud; sin despliegue, código ni publicación.

**CP-WEB-021:** [Receptor operativo y simplificación propuesta](WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12). Free confirmado, Worker desplegado, 17 fixtures y 7 HTTP PASS, webhook v2 activo, texto real PASS. Código archivado en rama experimental ec7dc58 sin merge. Próximo: una selección real de botón y lista, comprobar entrega y logs; no ampliar infraestructura. WEB-019-SB IN_PROGRESS; WEB-019/020/021 BLOCKED. No cambios comerciales.

**CP-WEB-022 / DEC-WEB-014 vigente:** WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. CLOSED en WEB-019-YC significa alternativa abandonada, no PASS; etiqueta retrospectiva sin renumerar historia. Costos efectivos e Invocation logs pendientes operativos. No repetir pruebas Sandbox. [Evidencia y handoff](WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12).

**CP-WEB-023 histórico:** WEB-019 BLOCKED por WA-INC-002 (Meta 3441091, facturación de socio anterior); G1 empresarial no aprobado. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED y WA-INC-001 (131031) cerrado sin resolución técnica; WEB-020/021 BLOCKED por gates. Seguimiento: revisar respuestas Kapso/YCloud únicamente para liberar facturación y confirmar continuidad; no reabrir 131031. Tras confirmación y autorización, desconectar socio y reintentar Coexistence según guía. Diseño documental de flujo Forms en paralelo propuesto, sin implementar WEB-020. [Detalle](WEB-019-WHATSAPP-CAPTURE-MVP.md#21-transición-empresarial-y-bloqueo-de-facturación--cp-web-023-2026-12-12).

**Complemento CP-WEB-023 — asistente Kapso:** Respuesta del asistente Kapso aportada por usuario: 3441091 no identifica al proveedor de crédito; YCloud es probable, no acreditado. No hay bypass Kapso para apropiarse de WABA anterior ni revocar crédito de terceros. Esperar confirmación de offboarding y revocación; respaldo, titularidad, autorización y eventual desconexión antes de un único reintento. Si no hay respuesta, solicitar evaluación de escalamiento a Meta por Kapso Support (no garantizada). Nueva WABA bajo portafolio elegido; decisión irreversible de compartir chats según asistente, sin asumir transferencia de registros API. No es respuesta humana, ticket ni liberación confirmada. [Evidencia y seguimiento](WEB-019-WHATSAPP-CAPTURE-MVP.md#215-aclaraciones-del-asistente-kapso--seguimiento-wa-inc-002). Sin cambios de estado.

**CP-WEB-024 histórico:** WEB-019 BLOCKED por WA-INC-003 (Meta 3441112, emparejamiento/finalización Coexistence); G1 no aprobado. WA-INC-002 (3441091) MITIGATED en el último intento, revocación de crédito anterior no acreditada. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Correo Kapso enviado; revisar respuesta humana y estado de la sesión antes de cualquier nueva intervención. Confirmación YCloud aún pendiente, sin reabrir 131031. Comprobar mensajería manual; preservar activos y no repetir B/C ni QR a ciegas. Diseño documental Forms paralelo propuesto. [Detalle](WEB-019-WHATSAPP-CAPTURE-MVP.md#22-control-de-activos-meta-y-vinculación-parcial-kapso--cp-web-024-2026-12-12).

**CP-WEB-025 vigente:** WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Primer control: mensaje sintético iniciado por contacto de prueba, recepción app/Inbox y respuesta Inbox con entrega confirmada. Después API/webhook y eco; segundo dispositivo antes de G1 definitivo. Pago no autorizado; si bloquea pruebas, revisar con usuario. [Detalle](WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12).
