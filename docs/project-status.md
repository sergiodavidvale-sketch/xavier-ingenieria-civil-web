# FRACXA — Project Status (CP-WEB-042 visual / CP-WEB-053 documental)

## P1 cerrado / demo pública autorizada — 2026-12-09

- Programa: identidad corporativa, contenido real, sitio, captación, gestión comercial y lanzamiento.
- **P0 cerrado. WEB-001 y WEB-002 DONE.** El usuario acepta V4-B como Demo v1.0 con las limitaciones documentadas en la [auditoría](product/WEB-001-AUDIT-V4B.md). FRACXA es el nombre definitivo aprobado.
- Propuesta de organización: [product workspace](product/README.md), [backlog](product/BACKLOG.md) y [checkpoints](product/CHECKPOINTS.md).
- FRACXA Preview v0.2 aceptada (a59aec0), PR #25 integrado en 86e2ec1; Actions run 48403920591 build y deploy SUCCESS. Smoke test público directo pendiente.
- Sistema visual aprobado; proveedores, dominio, canales comerciales y arquitectura productiva pendientes. La situación jurídica vigente se consulta en la memoria privada; no se publica automáticamente.

## Current version

FRACXA Preview v0.3 — publicada, identidad y encabezado CP-WEB-042 aceptados, CTA habilitado y aviso colapsable. Lead Capture MVP v0.4 en LIVE para pruebas de control: E2E funcional desde web PASS. Publicación de captación general no acreditada; no Production v1.0. V4-B recuperable como Demo v1.0.

## Current deployment

<https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/>

## Current branch

`agent/initial-mvp` es la rama canónica de deployment.

## Current status

P0 y P1 cerrados. WEB-004 DONE. WEB-010 REVIEW (MVP funcional, requisitos restantes por cerrar), WEB-012 IN_PROGRESS y WEB-013 REVIEW (camino exitoso verificado, gate y pruebas negativas abiertos). P2/P3 siguen pendientes en paralelo. Baseline histórica: `eca456e658e3e27e987fe1c4c1eb6edd5ac7a45e`.

## What works

- Branding FRACXA Ingeniería Civil; ocho recursos conceptuales WebP, variantes de marca, tipografías locales y secuencia plano–modelo–obra.
- Hero secuencial con cuatro escenas conceptuales y fallback estático para móvil y movimiento reducido.
- Servicios y capacidades técnicas complementarias.
- Proyectos destacados demostrativos.
- Storytelling de concepto, visualización y ejecución.
- Visualización y planeación técnica.
- Secciones corporativas, proceso y contacto mediante Google Forms; aviso integral v1.1 colapsable.
- Navegación y layout responsive en desktop, tablet y móvil.
- Build y publicación estática mediante GitHub Pages.
- Registro de solicitudes, folio, confirmación al solicitante y aviso al responsable comercial, validados en pruebas de control LIVE.

## What is still demo

- Escenas del hero.
- Proyectos destacados y render conceptual.
- Fotografías, levantamientos y material de obra.
- Textos comerciales, cobertura y datos de contacto.
- Casos, clientes, métricas y resultados verificables.

Ningún recurso conceptual debe atribuirse a una obra, cliente, ubicación o resultado real de FRACXA.

## Known pending decisions

- datos de contacto;
- cobertura;
- contenido comercial definitivo;
- video y fotografías reales;
- renders reales;
- casos de éxito;
- permisos de publicación.

## Product roadmap

La ruta acordada desde la demo actual hasta un sitio corporativo productivo y una futura capa de captación/gestión comercial está documentada en [`product-roadmap.md`](product-roadmap.md).

Incluye como etapas posteriores: identidad final, material real, casos verificados, dominio y correo corporativo, formulario funcional, base de solicitudes/clientes, generación de folios, confirmación automática por correo, privacidad/seguridad, SEO, analytics y QA de producción.

## Next session

CP-WEB-014 consolidado: [evidencias, configuración, límites y recuperación](product/WEB-010-LEAD-CAPTURE-MVP.md#consolidación-cp-web-014--cierre-técnico-y-handoff-2026-12-09). Despliegue vigente: [Actions 48429461847](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/48429461847), commit `328ad50`, build/deploy SUCCESS. CTA y enlace verificados por captura del usuario, aviso publicado; ambas clases de correo recibidas en pruebas de control distintas. No se confirma acceso anónimo, apertura comercial general ni cumplimiento de proveedores. Resolver WEB-012/013 y autorización de operación, sin más programación salvo defecto. Los recursos gráficos siguen conceptuales y el sitio sigue en condición de demo. La documentación posterior no implica un nuevo despliegue.

## Subproyecto activo de planificación — CP-WEB-015 (2026-12-11)

Nueva línea de trabajo: [WhatsApp Contact & Lead Capture MVP](product/WEB-019-WHATSAPP-CAPTURE-MVP.md), objetivo Preview v0.4. DEC-WEB-011: recepción automatizada con reglas propias, sin IA; atención humana y base comercial reutilizada. Próxima tarea WEB-019 READY: comprobar número dedicado y YCloud Free/Coexistence, mensaje entrante, respuesta API y eco manual antes de programar flujo completo. WEB-020/021 BLOCKED. Cloudflare Workers/D1 son candidatos; no cuentas, compras, implementaciones ni publicación. CP-WEB-014 y WEB-012/013 permanecen vigentes; Preview v0.3 sigue siendo la versión publicada.

## Estado vigente del subproyecto WhatsApp — CP-WEB-016

WEB-019 IN_PROGRESS: línea exclusiva activada y registrada en WhatsApp Business del S23+ del administrador; YCloud Free y número Connected observados, WABA Pending. [Handoff vigente](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#14-handoff-vigente--cp-web-016-2026-12-11). Próximo paso: prueba manual de ida/vuelta y sincronización; luego API/webhook firmado y echo humano. Vinculación del segundo teléfono diferida por DEC-WEB-012; G1 no cerrado. WEB-020/021 BLOCKED. No cambios a código, Google ni publicación v0.3. No repetir adquisición o registro salvo defecto.

## Estado vigente del subproyecto WhatsApp — CP-WEB-017 (sustituye CP-WEB-016)

WEB-019 **BLOCKED**: Coexistence manual y sincronización PASS, GET API autenticado y POST accepted PASS, entrega FAIL 131031. WABA Pending, empresa unverified, acceso administrativo al portafolio no acreditado. Correo a soporte enviado, ticket/respuesta no confirmados. [Handoff vigente y recuperación](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#15-handoff-vigente--cp-web-017-2026-12-11). Método QR probable, no causa demostrada. Próximo paso: revisar respuesta de YCloud, aclarar restricción y acceso, y preservar conexión; no rebind ni nueva cuenta sin autorización. WEB-020/021 BLOCKED, G1 NO-GO temporal. Segundo equipo diferido; webhook, Worker/D1 y bot no implementados. Preview v0.3 y flujo Forms sin cambios; CP-WEB-014 sigue vigente.

## Actualización vigente — CP-WEB-018

[Diagnóstico ampliado y prueba aislada propuesta](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#16-diagnóstico-ampliado-y-prueba-aislada--cp-web-018-2026-12-11): GET WABA PASS; CLIENT_OWNED, APPROVED, PENDING, not_verified, paymentMethodAttached True, isOnBizApp True. Campos de restricciones null en proyección, causa no aclarada. WEB-019 sigue BLOCKED y DEC-WEB-013 vigente; correo enviado, respuesta no comprobada. Kapso sandbox candidato para explorar transporte sin línea propia, sin migración ni cuenta creada; pruebas SB-01–04 NOT_RUN. Próximo: revisar registro sandbox con límites y preservar YCloud. No abrir WEB-020/021, no cambiar Preview v0.3 ni Forms.

## Actualización vigente — CP-WEB-019

[Kapso Sandbox: resultados y siguiente control](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#17-resultados-kapso-sandbox--cp-web-019-2026-12-11): cuenta Free aislada, texto enviado por API y recibido, botones de motivo y lista de siete proyectos entregados; selección cotización e industrial visibles en Inbox. Recepción programática, costos, firma, dedup y Coexistence con FRACXA sin probar. SB-04 PARCIAL. Próxima acción: revisar Integrate → Webhooks sin crear recurso ni activar destino; preservar YCloud y revisar soporte. WEB-019 BLOCKED por 131031, WEB-020/021 BLOCKED; no migración ni implementación completa. Preview v0.3 y Forms intactos.

## Cierre histórico — CP-WEB-020 (retomado 2026-12-12)

[Handoff exacto de Kapso y Cloudflare](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11). Vía A WEB-019 BLOCKED por 131031, soporte enviado y respuesta no acreditada; conservar número y socio. Vía B WEB-019-SB READY para preparación aislada: texto/botones/lista PASS, formulario webhook Sandbox v2 inspeccionado pero no guardado; cuenta Cloudflare existente en Account home, Compute → Workers & Pages pendiente y plan Free sin verificar. Próximo: abrir Workers & Pages, revisar inventario/plan y preparar receptor seguro antes de aprobación de despliegue. Nombre propuesto fracxa-whatsapp-sandbox; sin Worker, endpoint, secreto ni D1 creado. No cambiar dominio/infraestructura previos, no conectar GitHub, no integrar Google. WEB-020/021 BLOCKED, Preview v0.3 y Forms intactos.

## Estado histórico — CP-WEB-021

[Receptor operativo y handoff](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12). WEB-019-SB IN_PROGRESS: Cloudflare Free, Worker desplegado y webhook Kapso v2 activo; 17 pruebas sintéticas y siete HTTP PASS, registro text real confirmado. Código y tests conservados en rama experimental ec7dc58. Siguiente: botón/lista reales y comprobación de entrega/logs; no añadir infraestructura. WEB-019/020/021 BLOCKED, bloqueo 131031 sin resolver, proveedor definitivo no seleccionado. Sin cambio a Preview v0.3 ni Forms.

## Estado histórico — CP-WEB-022

[Plan maestro v1.7](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12). WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. Kapso + Cloudflare seleccionado por DEC-WEB-014; Forms referencia funcional, Sheets/Gmail comunes. No continuar YCloud; preservar activos sin desconectar/rebind. Preparar G1 Kapso antes de solicitar autorización de vinculación. No Coexistence empresarial ni costo efectivo acreditados; Preview v0.3 y Forms intactos, WEB-012/013 abiertos.

## Estado histórico — CP-WEB-023

[Plan maestro v1.8 / seguimiento](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#21-transición-empresarial-y-bloqueo-de-facturación--cp-web-023-2026-12-12). WEB-019 BLOCKED por WA-INC-002 (Meta 3441091, facturación de socio anterior); G1 empresarial no aprobado. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED y WA-INC-001 (131031) cerrado sin resolución técnica; WEB-020/021 BLOCKED por gates. Informe a Kapso enviado según usuario y correo de liberación a YCloud confirmado SENT. No se ha liberado facturación ni completado incorporación. Próxima acción: verificar respuesta y titularidad/impactos; autorización antes de desconectar/reintentar. Diseño documental Forms paralelo propuesto, sin implementación. Preview v0.3 y recursos existentes intactos; WEB-012/013 abiertos.

**Seguimiento WA-INC-002:** Respuesta del asistente Kapso aportada por usuario: 3441091 no identifica al proveedor de crédito; YCloud es probable, no acreditado. No hay bypass Kapso para apropiarse de WABA anterior ni revocar crédito de terceros. Esperar confirmación de offboarding y revocación; respaldo, titularidad, autorización y eventual desconexión antes de un único reintento. Si no hay respuesta, solicitar evaluación de escalamiento a Meta por Kapso Support (no garantizada). Nueva WABA bajo portafolio elegido; decisión irreversible de compartir chats según asistente, sin asumir transferencia de registros API. No es respuesta humana, ticket ni liberación confirmada. [Detalle](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#215-aclaraciones-del-asistente-kapso--seguimiento-wa-inc-002). No cambia estado BLOCKED ni propuesta de diseño paralelo.

## Estado histórico — CP-WEB-024

[Plan maestro v1.9 / seguimiento](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#22-control-de-activos-meta-y-vinculación-parcial-kapso--cp-web-024-2026-12-12). WEB-019 BLOCKED por WA-INC-003 (Meta 3441112, emparejamiento/finalización Coexistence); G1 no aprobado. WA-INC-002 (3441091) MITIGATED en el último intento, revocación de crédito anterior no acreditada. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Control total del portafolio y activo WhatsApp visibles, número Conectado en Meta; Kapso sin número propio. Correo a soporte Kapso confirmado SENT; verificar respuestas de Kapso y YCloud, no repetir transferencia ni eliminar activos. Mensajería manual por comprobar; diseño documental Forms paralelo propuesto, sin implementación. Preview v0.3 conservada; WEB-012/013 abiertos.

## Estado histórico — CP-WEB-025

[Plan maestro v2.0 / incorporación confirmada](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12). WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Meta confirma conexión, Kapso 1/1 y app conectada según usuario; Sandbox conservado. Payment issue pendiente. Próximo: mensaje sintético entrante y respuesta Inbox, verificar entrega; después controles G1 con autorización específica. No nuevos pagos, alta, cambios de código ni publicación. Preview v0.3 intacta; WEB-012/013 abiertos.

## Estado histórico — CP-WEB-026

[Plan maestro v2.1 / viabilidad](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#24-validación-parcial-y-bloqueo-de-envío--cp-web-026-2026-12-12). WEB-019 BLOCKED por WA-INC-004 (fallo de envío empresarial Business Account locked en Kapso; código numérico por confirmar); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. WA-INC-003 RESOLVED operativo para incorporación, WA-INC-002 MITIGATED sin revocación anterior acreditada, WA-INC-001 (131031 YCloud) archivado sin resolución causal; WEB-019-SB DONE/PASS, WEB-019-YC CLOSED; WEB-020/021 BLOCKED por gates. Correo de seguimiento Kapso SENT; diagnóstico/código y caso Meta pendientes. Conservar activos, no repetir envíos ni alta. Decisión propuesta: esperar diagnóstico acotado, valorar Forms + atención manual o Forms solo si no hay solución. Sin cambio de alcance aprobado. Preview v0.3 intacta; WEB-012/013 abiertos.

## Estado histórico — CP-WEB-027

WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por registro Kapso); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. Solicitud interna de escalamiento abierta; caso Meta Direct Support aún no presentado según última respuesta. Causa y remedio pendientes. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. DEC-WEB-015: intentar recuperar API Kapso como integración preferente con futuro CRM independiente; contingencia WhatsApp Business nativo y registro manual, condicionada a prueba y autorización. Forms/Sheets/Gmail intactos. No construir CRM ni publicar todavía. [Plan maestro v2.2](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#25-escalamiento-y-estrategia-de-integración-comercial--cp-web-027-2026-12-12). No hay nuevo despliegue ni aprobación G1. Próxima sesión: recuperar §25 y DEC-WEB-015, consultar correo de Kapso, verificar caso y remedio Meta; no repetir pruebas ni construir CRM hasta decisión específica.

## Estado histórico — CP-WEB-028

**APPROVED — alcance documental del Plan A:** WhatsApp Business nativo mínimo + Kapso API como principal plataforma de integración y automatización. El usuario prioriza API y descarta sobredimensionar la app. La aplicación es canal de atención humana y continuidad incluso cuando la API funcione; no es un segundo CRM ni motor conversacional paralelo. Complementa DEC-WEB-015 sin autorizar configuración, pruebas, pagos, publicación o desarrollo de CRM. Nativo mínimo: verificar ida/vuelta manual, perfil (nombre/logotipo/descripción aprobados, solo completar faltantes), bienvenida básica sin conflicto con bot, segundo dispositivo Xavier según DEC-WEB-012 después de primeras pruebas API y antes de G1 definitivo, CTA web en WEB-021/G3; ausencia opcional, catálogo fuera del MVP, biblioteca de respuestas rápidas y etiquetas diferidas. Captura estructurada, bot de reglas, integración de mensajes, clientes/oportunidades y futura base/CRM corresponden a Kapso + integración propia, sujetas a gates y validación; no construir CRM ahora. WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por Kapso); G1 NO-GO temporal. Según última evidencia CP-WEB-027, solicitud interna abierta, caso Meta Direct Support no presentado, causa/remedio pendientes; no se consultó correo nuevamente en este checkpoint. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Forms/Sheets/Gmail y Preview v0.3 intactos. [Plan maestro v2.3](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#26-alcance-mínimo-del-plan-a--cp-web-028-2026-12-12). Próxima sesión: consultar soporte y recuperar §26, sin ampliar alcance ni implementar hasta autorización.

## Estado histórico — CP-WEB-029

Plan A / DEC-WEB-015 y CP-WEB-028 sin cambio de alcance. Usuario confirma logo, descripción y bienvenida guardados en app empresarial; perfil mínimo parcialmente configurado, funcionamiento NOT_RUN. WEB-019 BLOCKED / WA-INC-004 OPEN, 131031 confirmado; G1 NO-GO temporal. Hilo Kapso releído, última respuesta 18:27:21 Monterrey del 12/12: evidencia suficiente, escalamiento interno abierto, caso Meta Direct Support aún no presentado según ese correo. No repetir pruebas/envíos ni alterar vinculación, nombre o facturación mientras se investiga. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Segundo dispositivo y CTA diferidos según gates. Forms/Sheets/Gmail y Preview v0.3 intactos. [Plan maestro v2.4](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#27-configuración-nativa-mínima--cp-web-029-2026-12-12).

## Estado histórico — CP-WEB-030

Plan A / DEC-WEB-015 vigente. Usuario confirma actualización del mensaje prellenado, apertura de enlace oficial desde WhatsApp Web y recepción/respuesta manual PASS reportado; bienvenida automática, eco Kapso y segundo dispositivo NOT_RUN. WEB-019 sigue BLOCKED / WA-INC-004 OPEN (131031); G1 NO-GO temporal, WEB-020/021 BLOCKED. No nueva consulta de soporte en este checkpoint. Propuesta de CTA nativo independiente en sección Contacto, no aprobado para implementación/publicación; preservar Forms, Sandbox y Preview v0.3. [Plan maestro v2.5](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#28-validación-nativa-y-propuesta-de-cta-independiente--cp-web-030-2026-12-12).

**CP-WEB-031.** WEB-021-NATIVE en revisión local. [Resultados y pendientes](product/CHECKPOINTS.md#cp-web-031--web-021-native-en-revisión-local).

**CP-WEB-032.** Pendiente de aprobación el ajuste de tres apartados del aviso integral para atención por WhatsApp. Las cinco validaciones del canal nativo constan como confirmaciones del usuario. [Texto propuesto y evidencia](product/CHECKPOINTS.md#cp-web-032--cobertura-del-aviso-y-validaciones-del-canal-nativo).

**CP-WEB-033.** Aviso integral v1.1 con Meta y Kapso listo para aprobación. [Candidata y condiciones de publicación](product/CHECKPOINTS.md#cp-web-033--aviso-integral-v11-listo-para-aprobación).

**CP-WEB-034.** WEB-021-NATIVE y el aviso v1.1 aprobados para publicación por el responsable. [Registro de aprobación](product/CHECKPOINTS.md#cp-web-034--aprobación-de-web-021-native-y-del-aviso-v11).

**CP-WEB-035.** Ajuste visual del botón secundario de WhatsApp. [Medidas y contraste verificados](product/CHECKPOINTS.md#cp-web-035--identidad-visual-del-botón-de-whatsapp).

## Estado comercial vigente — CP-WEB-036 (2026-12-12)

WEB-021-NATIVE DONE — CTA nativo y aviso integral v1.1 autorizados, publicados y verificados por Codex (CP-WEB-034/035; PR #27/#28). Publicación de ese checkpoint 381dd0a, Actions 49053271089 SUCCESS; sustituida cromáticamente por CP-WEB-037. Forms sigue principal, WhatsApp secundario con atención humana, bienvenida nativa y enlace oficial. Plan A/DEC-WEB-015 vigente; DEC-WEB-016 APPROVED para CTA nativo exclusivamente. WEB-019 BLOCKED / WA-INC-004 OPEN (131031), G1 NO-GO temporal; WEB-020 y WEB-021 automatizado BLOCKED. WEB-019-SB DONE/PASS y WEB-019-YC CLOSED. No declarar Preview v0.4 automatizada ni Production v1.0; WEB-012/013 generales siguen abiertos.

Hilo Kapso releído: última respuesta disponible del 12/12 a las 18:27:21 Monterrey confirma 131031 y evidencia suficiente; solicitud interna abierta, sin confirmación de presentación ni referencia de Meta Direct Support. No se ha confirmado causa o remedio; no repetir envíos API, rebind, cambios de nombre o facturación mientras se investiga. [PR #27 / CP-WEB-034](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/27#issuecomment-7663845132) y [PR #28 / CP-WEB-035](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/28#issuecomment-7663949499). [Plan maestro v2.6](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#29-cierre-del-cta-nativo-y-handoff--cp-web-036-2026-12-12). No más desarrollo hasta respuesta de soporte y autorización; caché observada, causa no comprobada, sin cambio técnico.

## Publicación de la paleta — CP-WEB-037

WEB-037 DONE. Con autorización del responsable, `agent/initial-mvp` integró el commit `37f40d8`. GitHub Pages lo publicó y se verificaron los doce fondos en el portal público. [Evidencia de CP-WEB-037](product/CHECKPOINTS.md#cp-web-037--paleta-xava-en-fracxa).

CP-WEB-037 publicado y aceptado visualmente por el responsable el 2026-12-13. WEB-037 DONE; commit desplegado `37f40d8`, [Actions 49132551427](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/49132551427) SUCCESS. Identidad FRACXA conservada, con paleta original de XAVA; Forms principal, WhatsApp nativo secundario y aviso v1.1 sin cambio funcional. No se cierran otros gates. Próxima acción: preservar el portal aprobado y retomar Kapso únicamente tras respuesta de soporte y autorización. No hay nueva consulta de soporte en este cierre.

## Estado comercial vigente — CP-WEB-038

CP-WEB-038 — WEB-019 BLOCKED / WA-INC-004 OPEN (131031 reproducido con WABA AVAILABLE); G1 NO-GO. WA-INC-005 OPEN: método de pago añadido en prueba autorizada, Meta rechazó retirarlo; saldo visible 0 MXN, cargos/autorizaciones pendientes no descartados. BUSINESS LIMITED / 141010 según correo Kapso; causalidad del 131031 no demostrada. Solicitudes técnica y financiera separadas, autorización de escalamiento enviada; no hay casos Meta acreditados. Prioridad: retirada segura del método de pago, preservar activos y no repetir pruebas ni cambios financieros. Portal CP-WEB-037 (`37f40d8`), Forms y canal nativo conservados; WEB-020/021 automatizado BLOCKED. [Plan maestro v2.7](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#30-auditoría-y-reclamación-financiera--cp-web-038-2026-12-13).

## Estado operativo vigente — CP-WEB-039

CP-WEB-039 — pausa operativa acordada; WEB-019 BLOCKED, G1 NO-GO, WA-INC-004/005 OPEN. Asistente automatizado de Meta reporta restricción de antigüedad de administrador desde 2026-12-12, fin estimado 2026-12-19; diagnóstico no corroborado, no garantiza retirada. Revisión manual el 2026-12-20 (Monterrey), previa consulta de soporte, saldo/autorizaciones y estado de restricción. Prioridad WA-INC-005; mantener casos solicitados a Kapso, sin referencias Meta acreditadas al corte. Sin nuevas pruebas de envío, verificación empresarial, cambios de permisos, pagos, reemplazo de método, eliminación de activos ni desconexión. Portal y captación nativa autorizada intactos. [Plan maestro v2.8](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#31-pausa-operativa-y-revisión-financiera--cp-web-039-2026-12-13).

**WEB-040 — DONE (CP-WEB-042).** Encabezado aprobado, publicado en Pages y comprobado en móvil, tablet y escritorio. [Especificación WEB-040](product/WEB-040-LOGOTIPO-TURQUESA.md).

**CP-WEB-041 — estado comercial vigente:** CP-WEB-041 — Kapso confirma por correo del 14/12/2026, 12:34:03 Monterrey, que Meta Direct Support recibió un caso combinado para WA-INC-004 (131031) y WA-INC-005 (retirada del último método de pago). Referencia única custodiada en Gmail privado; no hay casos separados. Pendiente respuesta de Meta, causa de bloqueo, restricción de siete días, cargos/autorizaciones y procedimiento de retirada. WEB-019 BLOCKED, G1 NO-GO; ambas incidencias OPEN; WA-INC-005 prioritaria. Pausa y revisión manual 20/12 vigentes salvo solución segura anterior. Sin nuevas pruebas ni cambios de activos/pagos. Recepción y envío nativo operativos según Kapso; envío Inbox no revalidado. [Plan maestro v2.9](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#32-caso-combinado-ante-meta--cp-web-041-2026-12-14).

**CP-WEB-043 — dominio corporativo (histórico; actualizado en CP-WEB-044):** WEB-009 IN_PROGRESS (solo planificación documental), CP-WEB-043 / DEC-WEB-021. Dominio fracxa.com adquirido en Spaceship el 2026-12-15 según confirmación del responsable y visto bueno de su hermano; USD 3.80 cotizados con ICANN, renovación anunciada USD 10.68 más posibles cuotas/impuestos. Compra final, titularidad efectiva y fecha de vencimiento pendientes de evidencia privada. Cloudflare es candidato, no proveedor definitivo aprobado. Próxima acción WEB-009-A: corroborar registro y gobernanza por lectura; B: evaluar alternativas y aprobar arquitectura antes de configurar. DNS, hosting y activación NO-GO; sin nuevo gasto ni cambio de publicación. WEB-008, WEB-012/013, WEB-016/017 y gates originales conservados; correo corporativo diferido de la intervención inmediata, cierre WEB-009 condicionado a resolución o aplazamiento formal. WEB-019 sigue BLOCKED; no se modifica su alcance. [Plan maestro WEB-009 v1.0](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-044 — dominio corporativo (histórico; actualizado en CP-WEB-045):** WEB-009-A IN_PROGRESS: compra de fracxa.com acreditada por recibo Spaceship del 15/12/2026, USD 3.80 por un año; vencimiento 15/12/2027, auto-renovación ON por USD 10.88 según panel (tarifa futura no garantizada), privacidad WHOIS privada, registrante individual y contactos configurados; 0 productos conectados. Nameservers launch1.spaceship.net / launch2.spaceship.net, propagación ONLINE según panel, 0 registros DNS personalizados visibles. Pendientes: verificación del contacto, bloqueo de transferencia, DNSSEC/DS y verificación DNS independiente, seguridad/recuperación, responsables y custodia privada del recibo. B–G PROPOSED; configuración, DNS y activación NO-GO. Cloudflare candidato, no seleccionado; primero completar A, evaluar B y aprobar arquitectura, preparar preview independiente antes del cambio efectivo de DNS. Sin cambio de código, servicio, gastos ni alcance comercial; CP-WEB-042 preservado, WEB-019 BLOCKED sin cambios de estado en este checkpoint. [Plan maestro WEB-009 v1.1](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-045 — dominio corporativo (histórico; actualizado en CP-WEB-046):** WEB-009-A IN_PROGRESS (CP-WEB-045): DNSSEC activo en Spaceship; NS y DS contrastados mediante consultas dig de solo lectura desde equipo del responsable a 1.1.1.1 y 8.8.8.8, NOERROR y AD en las tres respuestas. DS coincidente con panel; TTL observados 86400 y 21600 s, no TTL autoritativo confirmado. Fortalecimiento de seguridad realizado por el responsable: 2FA activo según panel, custodia privada de material de recuperación confirmada por declaración, sin inspeccionar ni publicar credenciales. Controles administrativos y revisión de recuperación pendientes antes de cambios críticos. B–G PROPOSED; se puede preparar evaluación B exclusivamente documental sin cerrar A. C/D/F y cualquier cambio de DNS, permisos, proveedor o publicación NO-GO hasta sus gates. Cloudflare sigue candidato. Sin cambios de código, DNS, hosting, alcance comercial ni gastos reportados; último despliegue acreditado CP-WEB-042 preservado. WEB-019 fuera del alcance. [Plan maestro WEB-009 v1.2](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-046 — dominio corporativo (histórico; actualizado en CP-WEB-047):** CP-WEB-046 / DEC-WEB-022: arquitectura objetivo aprobada por responsable el 15/12/2026: Spaceship registrador, Cloudflare DNS Free y Workers Static Assets Free, GitHub Actions como compilador y Codex como ejecutor de implementación/publicación controlada; www.fracxa.com canónico propuesto y apex redirigido tras validación. Workers Builds diferido. Herramientas interactivas en navegador como requisito futuro, sin autorizar desarrollo ni tarifas reales. B: selección documental aprobada; preflight de cuenta, permisos, condiciones, artefacto y recuperación pendiente. A IN_PROGRESS; C–G PROPOSED y NO-GO hasta gates. Sin cambios externos, frontend, DNS, gastos o publicación. Mantener último despliegue CP-WEB-042 y alcance comercial existente; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.3](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-047 — dominio corporativo (histórico; actualizado en CP-WEB-048):** CP-WEB-047: preflight técnico de Codex favorable condicionado para D (preview aislada), NO-GO operativo hasta autorización específica y cierre de controles A/B; publicación y DNS NO-GO. Snapshot remoto 824b027, npm run check PASS reportado con datos sintéticos, 14 archivos/4,079,623 bytes, mayor 1,402,089 bytes; guardas negativas PASS reportado. Código, lockfile y workflow corroborados por revisión remota; build/hash no reproducidos por agente. Arquitectura DEC-WEB-022 sin cambio; B sigue IN_PROGRESS por cuenta, plan, permisos y segregación pendientes. D–G y C no ejecutados. Herramientas interactivas solo capacidad general futura. Sin nuevos servicios, costos, DNS, código ni publicación; CP-WEB-042 preservado, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.4](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-048 — dominio corporativo (histórico; actualizado en CP-WEB-049):** CP-WEB-048: cuenta Cloudflare FRACXA diferenciada de la cuenta del laboratorio, bajo mismo perfil de usuario; Workers Free y Observability Free activos, USD 0 base, sin suscripción de pago ni método de pago visible en Billing. Perfil verificado, administrador autorizado activo y 2FA TOTP observado; custodia redundante de recuperación declarada por responsable, no auditada. Account home muestra pantalla inicial sin recursos visibles; inventario de dominios y Workers por listas específicas aún no corroborado. B: preflight técnico favorable CP-WEB-047 y controles de cuenta principales acreditados por capturas; confirmar inventario específico, alcance efectivo de permisos de despliegue y condiciones antes de D. A IN_PROGRESS con pendientes de Spaceship. D GO técnico condicionado, NO-GO operativo hasta gates A/B y autorización expresa. C/F y publicación NO-GO. Sin cambios DNS, código, publicación ni nuevos cargos reportados; cuenta separada preparada por responsable, sin creación de recursos por agente. DEC-WEB-022 vigente; laboratorio y sandbox previo sin intervención; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.5](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-049 — dominio corporativo (histórico; actualizado en CP-WEB-050):** CP-WEB-049: WEB-009-A DONE para los controles administrativos acordados. Consulta ICANN/RDAP aportada por responsable: fracxa.com, clientTransferProhibited, NS de Spaceship concordantes, registro 15/12/2026 y vencimiento 15/12/2027, privacidad pública corroborada. Soporte humano de Spaceship confirmó el 15/12/2026 que la información de contacto ya está verificada y no requiere acción adicional. Responsable confirmó custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación. No se auditó almacén, no se ensayó recuperación completa ni se designó segundo responsable; continuidad y recuperación operativa deberán revisarse antes de cambios críticos y en G. B IN_PROGRESS: cuenta FRACXA Free segregada y preflight técnico favorable condicionado; inventario específico Domains y Workers & Pages, permisos efectivos y condiciones pendientes. D GO técnico condicionado, NO-GO operativo hasta cierre B, comprobación de gates y autorización expresa; C/F y publicación NO-GO. Sin cambios de infraestructura, DNS, código, costos, permisos ni canales comerciales; CP-WEB-042 y DEC-WEB-022 preservados, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.6](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-050 — dominio corporativo (histórico; actualizado en CP-WEB-051):** CP-WEB-050: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Capturas del responsable en cuenta FRACXA: Domains sin zonas visibles, Workers & Pages (Show all) sin proyectos, subdominio fracxa.workers.dev asignado, consumo diario mostrado 0/100000 solicitudes y 0/200000 eventos de observabilidad; Cloudflare Access requiere configuración Zero Trust, no activada. Plan Free y facturación CP-WEB-048 preservados. Documentación oficial consultada 15/12/2026: assets estáticos sin cargo ni límite de solicitudes, 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día Free, no límite de visitas estáticas. Objetivo USD 0 adicionales, condicionado al alcance estático y condiciones efectivas. Propuesta: responsable crea Worker aislado fracxa-preview tras autorización específica; token Editor de Worker individual existente para Codex si disponible, sin permisos globales, DNS o facturación. Creación exige Admin de producto; sin recurso/token creado ni prueba de permisos efectivos. B no cerrado; GO técnico condicionado para D, NO-GO operativo hasta verificar permisos/recuperación aplicable y autorización específica. Handoff Codex exclusivamente preparatorio; no cambios externos, código, workflows, gastos, DNS ni publicación. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.7](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-051 — dominio corporativo (histórico; actualizado en CP-WEB-052):** CP-WEB-051 / DEC-WEB-023: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Codex reportó GO técnico local con Wrangler 4.173.1 y Node 22.23.5, clon aislado de 28361af, build/check, HTTP e integridad de 14 recursos, noindex, 404, Chrome y recuperación local PASS. Artefacto sintético anterior: 15 archivos (incluido _headers), 4,079,809 bytes; TAR 4,096,000 bytes, SHA-256 reportado dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03. Solo loopback: WhatsApp real, Forms ficticio, aviso sintético; no apto para Internet. El responsable aprueba preview pública de ensayo con ambos CTA inactivos, preservando apariencia, identificación de ensayo/noindex y sin captación; autoriza adecuación local y nuevo paquete, no creación de Worker/token ni despliegue remoto. Nuevo hash/manifiesto, custodia privada recuperable fuera de /tmp, revisión visual y permisos efectivos pendientes. No se encontró credencial disponible para comprobar acceso. Creación neutra y token individual requieren autorización posterior y comprobación efectiva antes de desplegar; B no cerrado. D GO técnico local, NO-GO remoto; C/F y publicación NO-GO. Sin cambios de infraestructura, código canónico, workflows, DNS, costos ni canales comerciales. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.8](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-052 — dominio corporativo (histórico; actualizado en CP-WEB-053):** CP-WEB-052: A DONE para controles acordados; B IN_PROGRESS. Codex reporta fixture definitivo sin captación conforme DEC-WEB-023, compilado desde cfa062b en copia aislada con Node 22.23.5 y Wrangler 4.173.1; 6 grupos de pruebas PASS: compilación, ausencia de destinos Forms/WhatsApp incluso variantes codificadas, botones nativos inactivos y cero solicitudes externas/ventanas en pruebas 390/820/1440, navegación y aviso sintético identificado, HTTP/integridad/noindex/noarchive/404, recuperación local. TAR fracxa-CP051-fixture.tar de 4,096,000 bytes; 15 entradas (14 públicas y _headers), 4,079,131 bytes; SHA-256 reportado 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052. El responsable confirmó aceptación visual y aprobó guardar el kit en carpeta privada del servidor personal, fuera de Git público; ruta concreta, copia y verificación de hash persistente aún pendientes. No recompilar ni modificar el artefacto aceptado. Permisos efectivos, creación neutra y rollback remoto NOT_RUN. D GO técnico para solicitar creación futura del Worker neutro fracxa-preview; NO-GO operativo remoto hasta custodia y autorización específica de creación, comprobación de permisos y autorización de despliegue. C/F y publicación no autorizadas; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. Sin cambios de infraestructura ni código. [Plan maestro WEB-009 v1.9](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-053 — dominio corporativo, estado vigente:** CP-WEB-053: el responsable autoriza reutilizar el repositorio privado corporativo existente xava-corporate-memory para custodia del kit técnico sanitizado CP-WEB-052, en subárbol separado technical-archive/WEB-009/CP-WEB-052. Sustituye la propuesta de carpeta privada del servidor como destino remoto; conservar copia local persistente controlada. Visibilidad privada y acceso autorizado corroborados, excepción acotada de binarios y destino documental preparados en repositorio privado; carga y recuperación remota pendientes. No ampliar colaboradores o permisos: las carpetas no son fronteras de acceso en GitHub. No copiar datos jurídicos/personales, originales, secretos ni artefactos privados al repo público; no habilitar CI/Pages o sincronización. Fixture aceptado CP-WEB-052 intacto; B IN_PROGRESS, D remoto NO-GO. No autoriza Worker, token, despliegue, DNS ni cambio de infraestructura. CP-WEB-042 y DEC-WEB-022/023 preservados. [Plan maestro WEB-009 v1.10](product/WEB-009-DOMAIN-HOSTING.md).
