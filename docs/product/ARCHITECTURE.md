# Arquitectura y requisitos — propuesta inicial

**Fecha:** 2026-12-09. Estado PROPOSED. No hay backend, base de datos relacional, CRM, autenticación o CMS integrados al sitio. Se autorizó piloto externo Google para captación en TEST y pruebas LIVE de control; Preview v0.3 publicada. Proveedor productivo definitivo no seleccionado.

## Estado y arquitectura objetivo

Actual: React + TypeScript + Vite, CSS, GitHub Actions y Pages; siteConfig.ts mantiene datos provisionales y App.tsx los textos; publicación estática. Mantener esta base mientras sea adecuada. Evaluar modularización conforme crezcan páginas, componentes y contenido; no hacer refactor general sin necesidad probada.

Objetivo por capas:
- Sitio público: identidad, oferta, proyectos, contenido multimedia optimizado, CTA y formulario.
- Capa de contenido: fichas estructuradas, derivados públicos y proceso de actualización; evaluar CMS solamente si el equipo necesita edición sin código.
- API o funciones de servidor: validación, protección contra abuso, folio y registro; ninguna credencial privada en el navegador.
- Base de datos (relacional como hipótesis inicial): solicitudes, prospectos, clientes, oportunidades, actividades, referencias a cotizaciones, usuarios/roles y eventos. Datos reales fuera de Git.
- Panel privado: autenticación, permisos por rol, búsqueda, estados, responsable y seguimiento; no acceso público.
- Servicio de correo: confirmación y notificación interna después de registrar solicitud; cola/outbox o mecanismo recuperable con reintentos y deduplicación.
- Entornos y operación: desarrollo/datos sintéticos, staging y producción segregados; backups probados, logs minimizados, monitoreo, rollback.

## Captación — flujo mínimo propuesto

Visitante → formulario y aviso aplicable → API valida y controla abuso → guarda solicitud y folio único en una operación consistente → muestra acuse con folio → encola correo de confirmación y notificación interna → gestión asigna responsable y estado. Si falla el correo, conservar el registro y reintentar sin duplicar solicitudes; no afirmar envío exitoso antes de confirmación. Si falla la persistencia, no emitir acuse falso. Evitar datos excesivos.

Campos candidatos: nombre, empresa opcional, correo/teléfono según necesidad, ubicación aproximada de proyecto, tipo/servicio, descripción y autorización/aviso cuando aplique. Presupuesto y adjuntos solo si se justifican y se diseñan permisos/seguridad. IDs generados del lado servidor; formato de folio definitivo sujeto a identidad y decisión.

Estados comerciales propuestos: Nuevo → Contactado → Visita/Calificación → Cotización → Negociación → Ganado/Perdido. Mantener trazabilidad de transición, fecha, responsable y notas; no implementar envío automático por cada estado sin aprobación. Convertir a cliente sin perder relación con solicitud y oportunidad.

## Gate de decisiones técnicas (P4)

Comparar alternativas por costo total, facilidad de operación, seguridad, privacidad, ubicación/portabilidad de datos, copias y restauración, límites de servicio, soporte y dependencia del proveedor. Evaluar hosting frontend y API, DB administrada, correo transaccional, medios/CMS y autenticación. Elegir solo después de requisitos WEB-010 y aprobación WEB-011. No contratar servicios en este checkpoint.

## Seguridad y privacidad — antes de cualquier dato real

Clasificar datos y propósitos; definir aviso y requisitos legales vigentes con revisión competente antes de habilitar captación; acceso mínimo y segregación por entorno; autorización en servidor; secretos fuera de Git/frontend; cifrado en tránsito, retención y borrado, backups/restauración, validación de entradas, control de abuso/spam y logs sin PII. Verificar permisos y pruebas negativas (usuario no autorizado, registros ajenos, errores de red, duplicados, fallos de correo). No incluir datos de prospectos/clientes, cotizaciones privadas ni datos de socios en docs públicas, commits, issues o PR. Usar datos ficticios en pruebas/demos.

El futuro hosting/stack puede cambiar de acuerdo con requisitos. GitHub Pages no ejecuta backend; no se debe intentar alojar secretos, base de datos o lógica privada dentro del bundle estático.

## Fuera de alcance de Production v1.0

Portal de clientes y gestión integral de proyectos/obra, ERP, pagos, automatizaciones avanzadas. Revisar después de demostrar valor del flujo básico. Gestión comercial v1 es ligera, no un sistema contable ni gestión completa de obra.

## Variante temporal — Lead Capture MVP v0.4 / Preview v0.3

DEC-WEB-008 permite adelantar un piloto privado con Google Forms, Sheets, Apps Script y Gmail mientras se prepara contenido real. Ver [arquitectura y prueba del piloto](WEB-010-LEAD-CAPTURE-MVP.md). El frontend está conectado mediante enlace oficial de encuestado, sin duplicar formulario. Apps Script v0.4 tiene activador LIVE probado en solicitudes de control; registro y ambas clases de correo verificados. La recepción pública general aún no se acredita. La hoja privada no sustituye un CRM ni la futura arquitectura relacional. Mantener configuración e identificadores privados fuera del repositorio. Los gates WEB-010/011/012 se mantienen, y WEB-013 requiere prueba integral y aprobación antes de habilitar solicitudes reales. No contratar dominio para el piloto; dominio/correo corporativo y migración siguen en alcance posterior.

DEC-WEB-009: un único incremento de implementación para configurar el script existente, aviso de privacidad, destinatarios privados y conexión visual soportada de Google Forms; no backend propio, nuevo formulario ni CRM en este MVP. Gates de privacidad, pruebas y autorización previos a apertura comercial; ver [plan consolidado](WEB-010-LEAD-CAPTURE-MVP.md).

Estado actual CP-WEB-014: CTA y aviso integral se inyectan en build productivo mediante configuración externa; ningún secreto real debe entrar al bundle. Los controles del sitio, publicación/permiso de Forms y MODE de Apps Script son independientes. Ver [evidencia y operación](WEB-010-LEAD-CAPTURE-MVP.md).

## Variante candidata — WhatsApp Contact & Lead Capture MVP (CP-WEB-015)

DEC-WEB-011 amplía el alcance con un motor propio determinista, no un agente IA. Frontend estático con enlace wa.me, Coexistence de Meta y YCloud API/webhooks como candidato, Worker TypeScript y D1 candidatos para motor/estado, adaptador de registro y notificación hacia Sheets/Gmail existentes. Separar canal, motor, datos, transporte y atención humana; credenciales solo backend. No implementar hasta validar elegibilidad, firma, eco manual, costos y continuidad en G1. Ver [contratos, QA y gates](WEB-019-WHATSAPP-CAPTURE-MVP.md). No sustituye arquitectura vigente ni autorización de lanzamiento.

## Vía experimental aislada — WEB-019-SB (CP-WEB-020)

Kapso Sandbox compartido → evento entrante v2 firmado → Worker de prueba independiente en cuenta Cloudflare existente (propuesto, no creado). Sin respuesta automática, persistencia comercial, D1 ni cambios en el frontend. Receptor con verificación de cuerpo crudo, allowlist privada y logs mínimos; contrato y pruebas pendientes. YCloud/FRACXA permanece conectado pero entrega API bloqueada 131031. No confundir prueba de Sandbox con elegibilidad Coexistence de producción. Separación de transporte y motor de reglas se conserva; [estado y gates](WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11).

## Evidencia experimental — CP-WEB-021

Kapso Sandbox → webhook firmado v2 → Worker Free aislado → log sanitizado. Desplegado y texto real recibido; 17 fixtures y siete HTTP PASS. Sin motor, persistencia comercial, envío automático, Google ni integración web. El Worker de prueba no es el backend comercial. [Código archivado](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e) y [alcance/gates](WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12). Propuesta: cerrar transporte con un botón/lista real; diferir componentes adicionales; dedup/estado/handoff obligatorios antes de efectos comerciales. G1 YCloud no resuelto.

## Arquitectura seleccionada — CP-WEB-022

DEC-WEB-014 sustituye candidatura YCloud. Transporte validado WhatsApp Sandbox → Kapso webhook v2 firmado → Worker Free aislado → log sanitizado (texto, botón, lista, HTTP 200). [Código preservado](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e) sin merge.

Objetivo condicionado a gates: web → Forms → Apps Script → Sheets/Gmail; web → WhatsApp Business → Kapso (Coexistence por verificar) → Worker/motor propio → adaptador privado → mismos Sheets/Gmail; atención humana en app. Google Forms aprobado CP-WEB-011/014 es referencia funcional: un proceso comercial, dos entradas, una base Sheets. Conservar nueve preguntas como referencia sin exigir todas por chat. Homologar siete categorías y servicios múltiples; comprobar opciones exactas del formulario vigente antes de implementar. Reutilizar lógica Apps Script/Gmail mediante interfaz privada a definir; escritura directa en Sheets no dispara activador Forms. Mantener 16 columnas A:P y revisar propuesta Q/R antes de cambiar. Datos mínimos, aviso, atención humana, motor propio de reglas sin IA; sin otro formulario ni CRM. Una persistencia mínima si se justifica para estado/dedup antes de efectos, sin recursos nuevos ahora. No existe bot ni integración comercial WhatsApp. Secciones CP-WEB-015/020/021 históricas. [Plan vigente](WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12).

## Transición empresarial — CP-WEB-023

WEB-019 BLOCKED por WA-INC-002 (Meta 3441091, facturación de socio anterior); G1 empresarial no aprobado. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED y WA-INC-001 (131031) cerrado sin resolución técnica; WEB-020/021 BLOCKED por gates. El Sandbox y receptor permanecen independientes del número dedicado. No hay nueva WABA Kapso acreditada, ni backend comercial. La guía [migración YCloud → Kapso](https://docs.kapso.ai/docs/migrate/from-ycloud) distingue Coexistence de migración API-only: no eliminar número/WABA, liberar facturación anterior antes de desconectar socio, verificar impactos y autorización. No modificar allowlist o secretos del receptor experimental por este incidente. [Evidencia y plan](WEB-019-WHATSAPP-CAPTURE-MVP.md#21-transición-empresarial-y-bloqueo-de-facturación--cp-web-023-2026-12-12).

## Activos Meta recuperados — CP-WEB-024 (histórico)

Portafolio FRACXA → activo WhatsApp y número Conectado en Meta, usuario con acceso total. No equivale a Coexistence completada: socio Kapso no visible en app tras emparejamiento parcial; 0 socios asignados en Meta, Kapso 0/1 números. Asociación de facturación anterior no acreditada como revocada. WEB-019 BLOCKED por WA-INC-003 (Meta 3441112, emparejamiento/finalización Coexistence); G1 no aprobado. WA-INC-002 (3441091) MITIGATED en el último intento, revocación de crédito anterior no acreditada. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. No cambiar receptor/allowlist ni crear recursos nuevos hasta recuperación y G1. Mantener arquitectura comercial Forms/Sheets/Gmail independiente; no repetir alta ni eliminar activos. [Plan vigente](WEB-019-WHATSAPP-CAPTURE-MVP.md#22-control-de-activos-meta-y-vinculación-parcial-kapso--cp-web-024-2026-12-12).

## Incorporación empresarial confirmada — CP-WEB-025 (histórico)

Portafolio FRACXA existente → cuenta WhatsApp/número → integración Kapso; WhatsApp Business app conectada según usuario. Kapso Inbox/API todavía sin prueba empresarial. Meta 3/7 tareas, Kapso 1/1 número y una cuenta WhatsApp; facturación Payment issue, health Issues. WABA ID coincide visualmente con cuenta de mensajes Meta previa. No confundir app conectada con transporte validado. Sandbox y Worker experimental aislados; inspeccionar alcance de eventos/allowlist antes de habilitar número real. WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. No nuevos servicios, pagos, automatizaciones ni publicación. Google Forms → Apps Script → Sheets/Gmail permanece independiente; diseño objetivo sin cambios. [Plan vigente](WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12).

## Validación parcial — CP-WEB-026

Conexión Meta → Kapso y app PASS, Inbox recibe; respuesta desde Inbox FAIL Business Account locked, causa/código pendientes. El webhook interno Kapso tiene verificación/suscripción PASS; 0 webhooks propios empresariales, Worker Sandbox no intervino. WEB-019 BLOCKED por WA-INC-004 (fallo de envío empresarial Business Account locked en Kapso; código numérico por confirmar); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. WA-INC-003 RESOLVED operativo para incorporación, WA-INC-002 MITIGATED sin revocación anterior acreditada, WA-INC-001 (131031 YCloud) archivado sin resolución causal; WEB-019-SB DONE/PASS, WEB-019-YC CLOSED; WEB-020/021 BLOCKED por gates. Mantener separación: Forms → Sheets/Gmail funcional, atención manual candidata independiente si se valida y autoriza. Chatbot no desplegado. Facturación directa Meta seleccionada, pago pendiente; no cambios de recursos. [Viabilidad y gates](WEB-019-WHATSAPP-CAPTURE-MVP.md#24-validación-parcial-y-bloqueo-de-envío--cp-web-026-2026-12-12).

## Estrategia de integración comercial — CP-WEB-027 / DEC-WEB-015

WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por registro Kapso); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. Solicitud interna de escalamiento abierta; caso Meta Direct Support aún no presentado según última respuesta. Causa y remedio pendientes. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. DEC-WEB-015: intentar recuperar API Kapso como integración preferente con futuro CRM independiente; contingencia WhatsApp Business nativo y registro manual, condicionada a prueba y autorización. Forms/Sheets/Gmail intactos. No construir CRM ni publicar todavía.

Arquitectura objetivo conceptual, no implementada:

- Base actual: web → Forms → Apps Script → Sheets/Gmail, independiente de Meta.
- Ruta preferente futura: WhatsApp Business ↔ Kapso Coexistence ↔ adaptador API/webhooks propio ↔ base de clientes y oportunidades/CRM (atención humana y bot de reglas opcional, sujetos a gates).
- Contingencia: WhatsApp Business nativo → atención humana y registro manual en base existente/futura, si funcionamiento y uso autorizado se validan; si no, Forms/correo. No automatización no oficial ni elusión de restricciones.
- CRM separado de proveedores/canales; no seleccionar D1, PostgreSQL u otro motor, ni desarrollar portal, migraciones o backend por este checkpoint. Definir modelo, permisos, privacidad, dedup, retención y recuperación en fase propia. Mantener A:P y Forms. La sincronización entrante/eco semiautomática durante bloqueo es solo hipótesis a validar y autorizar más adelante.

[Plan maestro v2.2](WEB-019-WHATSAPP-CAPTURE-MVP.md#25-escalamiento-y-estrategia-de-integración-comercial--cp-web-027-2026-12-12).

## Plan A mínimo — CP-WEB-028 / complemento DEC-WEB-015

**APPROVED — alcance documental del Plan A:** WhatsApp Business nativo mínimo + Kapso API como principal plataforma de integración y automatización. El usuario prioriza API y descarta sobredimensionar la app. La aplicación es canal de atención humana y continuidad incluso cuando la API funcione; no es un segundo CRM ni motor conversacional paralelo. Complementa DEC-WEB-015 sin autorizar configuración, pruebas, pagos, publicación o desarrollo de CRM.

Nativo mínimo: verificar ida/vuelta manual, perfil (nombre/logotipo/descripción aprobados, solo completar faltantes), bienvenida básica sin conflicto con bot, segundo dispositivo Xavier según DEC-WEB-012 después de primeras pruebas API y antes de G1 definitivo, CTA web en WEB-021/G3; ausencia opcional, catálogo fuera del MVP, biblioteca de respuestas rápidas y etiquetas diferidas. Captura estructurada, bot de reglas, integración de mensajes, clientes/oportunidades y futura base/CRM corresponden a Kapso + integración propia, sujetas a gates y validación; no construir CRM ahora.

Mantener interfaces separadas: nativo = atención/continuidad, API/webhooks Kapso + adaptador propio = integración/automatización; Sheets/Gmail siguen base y notificación actuales, CRM futuro independiente. Evitar bienvenida duplicada. Plan B conserva solo mínimos aplicables y registro manual; C Forms/correo. No nuevo recurso ni publicación. [Plan maestro v2.3](WEB-019-WHATSAPP-CAPTURE-MVP.md#26-alcance-mínimo-del-plan-a--cp-web-028-2026-12-12).

## Propuesta histórica CTA nativo independiente — CP-WEB-030

**PROPOSED — DEC-WEB-016:** separar el CTA nativo de G2/G3 de automatización mediante un incremento mínimo de frontend, sin cambiar Plan A. Enlace oficial wa.me/message aportado por usuario, validado en WhatsApp Web según su reporte. No publicar enlace exacto en Git público hasta autorización expresa. Un botón secundario 'Contactar por WhatsApp' en sección Contacto junto al CTA Forms, con indicación de atención humana y aviso de privacidad aplicable; sin widget, botón flotante, SDK, dependencia, backend, tracking ni API. Reutilizar configuración/estilos existentes, preservar Google Forms y aviso. Proponer WEB-021-NATIVE (PROPOSED, sin rama/PR de implementación) con gate propio: aprobación de alcance/brief y enlace público, revisión WEB-012/013 de aspectos aplicables, responsable y capacidad de atención, pruebas responsive/accesibilidad/enlace/regresión, aprobación explícita antes de merge/publicación. WEB-021/G3 automatizado sigue bloqueado; mismo enlace podrá reutilizarse si se conserva número y enlace activo. No activar B ni renunciar a Kapso.

Ruta directa: web → enlace WhatsApp Business → atención manual; Forms → Apps Script → Sheets/Gmail permanece independiente. No sincronización automática en esta ruta. Kapso/Coexistence preservados para futuro Plan A. [Plan maestro v2.5](WEB-019-WHATSAPP-CAPTURE-MVP.md#28-validación-nativa-y-propuesta-de-cta-independiente--cp-web-030-2026-12-12).

## Arquitectura operativa del CTA nativo — CP-WEB-036

WEB-021-NATIVE DONE — CTA nativo y aviso integral v1.1 autorizados, publicados y verificados por Codex (CP-WEB-034/035; PR #27/#28). Publicación de ese checkpoint 381dd0a, Actions 49053271089 SUCCESS; sustituida cromáticamente por CP-WEB-037. Forms sigue principal, WhatsApp secundario con atención humana, bienvenida nativa y enlace oficial. Plan A/DEC-WEB-015 vigente; DEC-WEB-016 APPROVED para CTA nativo exclusivamente. WEB-019 BLOCKED / WA-INC-004 OPEN (131031), G1 NO-GO temporal; WEB-020 y WEB-021 automatizado BLOCKED. WEB-019-SB DONE/PASS y WEB-019-YC CLOSED. No declarar Preview v0.4 automatizada ni Production v1.0; WEB-012/013 generales siguen abiertos.

Ruta publicada: portal → Google Forms → Apps Script → Sheets/Gmail (circuito previo conservado); portal → enlace oficial WhatsApp → app empresarial/bienvenida/atención humana, con Coexistence Kapso capaz de recibir mensajes pero API de envío bloqueada. No existe registro automático de chats en Sheets ni CRM. Cloudflare Sandbox separado, sin tráfico empresarial acreditado. Aviso integral v1.1 suministrado externamente al build; texto privado fuente fuera de Git. [Plan maestro v2.6](WEB-019-WHATSAPP-CAPTURE-MVP.md#29-cierre-del-cta-nativo-y-handoff--cp-web-036-2026-12-12).

**CP-WEB-037:** actualización exclusivamente cromática publicada y aceptada visualmente, sin cambios de arquitectura ni integraciones; `37f40d8`. [Checkpoint](CHECKPOINTS.md#cp-web-037--paleta-xava-en-fracxa).

**CP-WEB-038:** CP-WEB-038 — WEB-019 BLOCKED / WA-INC-004 OPEN (131031 reproducido con WABA AVAILABLE); G1 NO-GO. WA-INC-005 OPEN: método de pago añadido en prueba autorizada, Meta rechazó retirarlo; saldo visible 0 MXN, cargos/autorizaciones pendientes no descartados. BUSINESS LIMITED / 141010 según correo Kapso; causalidad del 131031 no demostrada. Solicitudes técnica y financiera separadas, autorización de escalamiento enviada; no hay casos Meta acreditados. Prioridad: retirada segura del método de pago, preservar activos y no repetir pruebas ni cambios financieros. Portal CP-WEB-037 (`37f40d8`), Forms y canal nativo conservados; WEB-020/021 automatizado BLOCKED. No cambia la arquitectura. [Plan maestro v2.7](WEB-019-WHATSAPP-CAPTURE-MVP.md#30-auditoría-y-reclamación-financiera--cp-web-038-2026-12-13).

**CP-WEB-039:** CP-WEB-039 — pausa operativa acordada; WEB-019 BLOCKED, G1 NO-GO, WA-INC-004/005 OPEN. Asistente automatizado de Meta reporta restricción de antigüedad de administrador desde 2026-12-12, fin estimado 2026-12-19; diagnóstico no corroborado, no garantiza retirada. Revisión manual el 2026-12-20 (Monterrey), previa consulta de soporte, saldo/autorizaciones y estado de restricción. Prioridad WA-INC-005; mantener casos solicitados a Kapso, sin referencias Meta acreditadas al corte. Sin nuevas pruebas de envío, verificación empresarial, cambios de permisos, pagos, reemplazo de método, eliminación de activos ni desconexión. Portal y captación nativa autorizada intactos. Sin cambio de arquitectura. [Plan maestro v2.8](WEB-019-WHATSAPP-CAPTURE-MVP.md#31-pausa-operativa-y-revisión-financiera--cp-web-039-2026-12-13).

**CP-WEB-041 — estado comercial vigente:** CP-WEB-041 — Kapso confirma por correo del 14/12/2026, 12:34:03 Monterrey, que Meta Direct Support recibió un caso combinado para WA-INC-004 (131031) y WA-INC-005 (retirada del último método de pago). Referencia única custodiada en Gmail privado; no hay casos separados. Pendiente respuesta de Meta, causa de bloqueo, restricción de siete días, cargos/autorizaciones y procedimiento de retirada. WEB-019 BLOCKED, G1 NO-GO; ambas incidencias OPEN; WA-INC-005 prioritaria. Pausa y revisión manual 20/12 vigentes salvo solución segura anterior. Sin nuevas pruebas ni cambios de activos/pagos. Recepción y envío nativo operativos según Kapso; envío Inbox no revalidado. [Plan maestro v2.9](WEB-019-WHATSAPP-CAPTURE-MVP.md#32-caso-combinado-ante-meta--cp-web-041-2026-12-14).

**CP-WEB-043 — dominio corporativo (histórico; actualizado en CP-WEB-044):** WEB-009 IN_PROGRESS (solo planificación documental), CP-WEB-043 / DEC-WEB-021. Dominio fracxa.com adquirido en Spaceship el 2026-12-15 según confirmación del responsable y visto bueno de su hermano; USD 3.80 cotizados con ICANN, renovación anunciada USD 10.68 más posibles cuotas/impuestos. Compra final, titularidad efectiva y fecha de vencimiento pendientes de evidencia privada. Cloudflare es candidato, no proveedor definitivo aprobado. Próxima acción WEB-009-A: corroborar registro y gobernanza por lectura; B: evaluar alternativas y aprobar arquitectura antes de configurar. DNS, hosting y activación NO-GO; sin nuevo gasto ni cambio de publicación. WEB-008, WEB-012/013, WEB-016/017 y gates originales conservados; correo corporativo diferido de la intervención inmediata, cierre WEB-009 condicionado a resolución o aplazamiento formal. WEB-019 sigue BLOCKED; no se modifica su alcance. [Plan maestro WEB-009 v1.0](WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-044 — dominio corporativo, estado vigente:** WEB-009-A IN_PROGRESS: compra de fracxa.com acreditada por recibo Spaceship del 15/12/2026, USD 3.80 por un año; vencimiento 15/12/2027, auto-renovación ON por USD 10.88 según panel (tarifa futura no garantizada), privacidad WHOIS privada, registrante individual y contactos configurados; 0 productos conectados. Nameservers launch1.spaceship.net / launch2.spaceship.net, propagación ONLINE según panel, 0 registros DNS personalizados visibles. Pendientes: verificación del contacto, bloqueo de transferencia, DNSSEC/DS y verificación DNS independiente, seguridad/recuperación, responsables y custodia privada del recibo. B–G PROPOSED; configuración, DNS y activación NO-GO. Cloudflare candidato, no seleccionado; primero completar A, evaluar B y aprobar arquitectura, preparar preview independiente antes del cambio efectivo de DNS. Sin cambio de código, servicio, gastos ni alcance comercial; CP-WEB-042 preservado, WEB-019 BLOCKED sin cambios de estado en este checkpoint. [Plan maestro WEB-009 v1.1](WEB-009-DOMAIN-HOSTING.md).
