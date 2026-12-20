# FRACXA — WhatsApp Contact & Lead Capture MVP

**CP-WEB-081 — coordinación de notificaciones (20/12/2026):** Apps Script v6 activo con misma URL y permisos, respaldo privado v5; Forms aviso doble Para/CC y confirmación independiente PASS en Gmail del responsable. WhatsApp modificación desplegada, prueba real NOT_RUN pendiente de un contacto nuevo autorizado; confirmación de segundo buzón pendiente. WEB-041-E IN_PROGRESS; WEB-010/019/020 y gates vigentes, sin cambios de infraestructura o portal. [Checkpoint](CHECKPOINTS.md#cp-web-081--notificaciones-comerciales-a-dos-destinatarios-2026-12-20).

**Versión del plan:** 3.4 | 2026-12-19 | **CP-WEB-071 — operación LIVE acotada confirmada**
**Objetivo de producto:** FRACXA Preview v0.4 automatizada (no publicada); CTA nativo independiente publicado.
**Baseline:** publicación actual 37f40d8, Actions 49132551427 SUCCESS; histórico Forms 328ad50 / CP-WEB-014.
**Decisiones vigentes:** WEB-019 IN_PROGRESS / GO acotado autorizado: LIVE configurado en ambos entornos, 40 intentos globales por día UTC; un registro comercial de control, folio recibido, correo localizado y handoff anticipado PASS. WEB-020 REVIEW (E2E LIVE de control PASS); WEB-021 BLOCKED para apertura general/aceptación G3, WEB-021-NATIVE DONE. Aviso abre según responsable; datos móviles/DNSSEC, privacidad/retención, dedup/replay real, facturación 20/12 y continuidad S25+ pendientes. WA-INC-004/005 OPEN; no ampliar tope, publicación ni servicios. CP-WEB-071 prevalece; no repetir controles PASS. [§37](#37-operación-live-acotada-confirmada--cp-web-071-2026-12-19) prevalece; §36/35 preservan pruebas, §7 gates. Forms y WhatsApp nativo preservados.

## 1. Propósito y alcance

Complementar el formulario existente con una recepción conversacional de baja complejidad. El usuario eligió un motor propio de reglas, no un agente de IA: identificar motivo, tipo de proyecto y contexto preliminar; permitir atención humana en cualquier momento; registrar la oportunidad y avisar al responsable comercial. El cliente permanece en la misma conversación de WhatsApp. No se trata de asesorar técnicamente ni vender automáticamente.

- Mantener Google Forms, Sheets, Apps Script y Gmail del MVP actual. La ruta web/formulario debe seguir funcionando de manera independiente.
- Un número mexicano dedicado a FRACXA; WhatsApp Business en un teléfono compatible y acceso mediante dispositivos vinculados para ambos responsables. Equipo principal durante G1: Samsung Galaxy S23+ del administrador técnico (decisión del usuario); vinculación del S25+ del responsable comercial pospuesta. Titularidad, recuperación y custodia por verificar. No registrar de nuevo el número en el segundo equipo.
- Kapso seleccionado (DEC-WEB-014); API/webhooks Sandbox validados, Coexistence FRACXA pendiente. No usar bot de proveedor, campañas ni CRM. Cloudflare Worker existente como referencia; motor propio y persistencia mínima a definir tras G1, D1 solo candidato.
- Fuera de alcance: IA/LLM, WhatsApp personal automatizado, APIs no oficiales, bandeja de atención propia, chat embebido en la web, campañas, CRM nuevo, pagos, adjuntos descargados, cotizaciones automáticas, nuevos planes de pago, dominio y migración de hosting. Cualquier ampliación requiere decisión.

## 2. Arquitectura objetivo (condicionada a G1)

```mermaid
flowchart TD
  W[Frontend FRACXA] --> F[Google Forms existente]
  F --> A[Apps Script existente]
  A --> S[Google Sheets privado]
  A --> M[Gmail]
  W --> L[wa.me: cliente pulsa enviar]
  L --> B[WhatsApp Business / Meta]
  B <--> H[Atención humana: app y dispositivos vinculados]
  B <--> Y[Kapso: Coexistence por validar]
  Y <--> C[Worker: adaptador y motor de reglas]
  C <--> D[D1: sesión, eventos y entregas pendientes]
  C --> I[Adaptador de registro comercial]
  I --> S
  I --> M
```

El navegador no llama a YCloud ni contiene credenciales. Cloudflare ejecutaría el backend aunque los equipos estén apagados. D1 no es un CRM: guarda únicamente datos mínimos de sesión, idempotencia, estado y entregas pendientes. Sheets es el registro comercial canónico. El adaptador del proveedor separa transporte de lógica para poder sustituir proveedor; migración de número, historial, permisos y costos requieren validación independiente.

La vía Sheets/aviso interno se decidirá en WEB-020: preferir reutilizar el servicio existente con una interfaz autenticada y acotada o una integración oficial de Google con mínimo privilegio, sin publicar una hoja ni exponer un endpoint sin autenticación. El activador de Forms **no** se dispara por escritura directa en Sheets; se necesita una ruta explícita de notificación. Validar compatibilidad con el esquema y triggers existentes, y no guardar credenciales en archivos versionados. No desplegar Apps Script como receptor directo del proveedor sin verificación de firma sobre cabecera y cuerpo original.

## 3. Contrato de recepción comercial propuesto

| Etapa | Pregunta / acción | Resultado |
|---|---|---|
| Inicio | Cliente abre enlace y envía el mensaje inicial; saludo, identificación como asistente automatizado y enlace al aviso vigente | Sesión válida |
| Motivo | ¿Cómo podemos ayudarte? Botones: Solicitar cotización / Obtener información / Hablar con asesor | Motivo normalizado; asesor pasa a humano directamente |
| Proyecto | ¿Qué tipo de proyecto tienes en mente? Lista: Industrial, Comercial, Residencial, Edificación, Remodelación, Urbanización e infraestructura, Otro | Categoría compatible con Forms |
| Contexto | ¿Dónde se encuentra tu proyecto y qué servicios necesitas? Cuéntanos brevemente | Texto de ubicación y descripción; no inferir estructura que el cliente no dio |
| Cierre | Confirmación de registro únicamente tras persistencia exitosa y entrega al equipo; folio si ya generado | Atención humana; no más preguntas automáticas |

Una pregunta a la vez, máximo tres preguntas principales. No exigir correo, nombre legal, RFC, documentos ni volver a pedir el teléfono si ya existe un identificador autorizado. Permitir texto libre y ayuda humana desde cualquier etapa; interpretar solamente opciones explícitas/alias normalizados, no inferencia por IA. Ante una respuesta no reconocida, una aclaración y luego derivar; ante multimedia no descargar, derivar. Si el cliente abandona, no enviar recordatorios automáticos: la atención humana conserva el hilo y puede retomar. Si pide información general, no forzar datos innecesarios y ofrecer asesor. No prometer tiempos, precios, ingeniería ni cobertura no aprobados.

**Mensaje inicial web (propuesta):** Hola, encontré la página de FRACXA y me interesa conocer sus servicios.
**Saludo:** ¡Bienvenido a FRACXA Ingeniería Civil! Soy el asistente automatizado de recepción. Consulta nuestro aviso de privacidad [enlace aprobado]. ¿Cómo podemos ayudarte?
**Cierre:** Gracias por compartirnos esta información. Nuestro equipo continuará personalmente contigo para revisar los detalles de tu proyecto. Incluir folio solo después del registro.

## 4. Máquina de estados y transferencia humana

Estados de sesión: NEW → ASK_REASON → ASK_PROJECT → ASK_CONTEXT → HANDOFF_PENDING → HUMAN_ACTIVE. Desde cualquier estado automatizado: solicitud de asesor o evento de intervención manual → HANDOFF_PENDING/HUMAN_ACTIVE. Estados de entrega comercial independientes: PENDING, REGISTERED, NOTIFIED, REVIEW/FAILED; no mezclar con estados Nuevo/Contactado/Cotización de la hoja. No hacer depender la atención humana de una escritura exitosa.

- Identidad: ámbito del número empresarial y un identificador de usuario de WhatsApp; admitir BSUID y teléfono si está disponible. No deducir teléfono a partir de BSUID. Un identificador de sesión/solicitud independiente del teléfono; nueva oportunidad posterior solo por acción deliberada.
- Transferencia: al recibir eco manual compatible, cancelar mensajes aún no enviados y bloquear nuevas respuestas automáticas. No confundir ecos de mensajes propios de API con humanos; desactivar otras automatizaciones del número y comprobar la semántica real. Si se recibe un eco tardío, no prometer cancelar mensajes ya enviados.
- Serializar o usar actualizaciones condicionales transaccionales por sesión, deduplicar eventos y respuestas, revalidar estado inmediatamente antes de enviar. Una respuesta humana ya iniciada tiene prioridad. Mantener HUMAN_ACTIVE hasta rearme explícito por responsable autorizado; no reiniciar en cada mensaje o por vencimiento de sesión.
- Registrar y notificar una sola vez por oportunidad, también si solicita asesor antes de completar preguntas; campos desconocidos quedan vacíos. Una actualización posterior completa el mismo registro, no genera otra oportunidad involuntariamente.
- No enviar fuera de ventana de atención permitida, no usar plantillas/campañas inicialmente. Si hay fallas o saldo insuficiente, mantener el canal humano y revisar pendientes sin bucles. Si el envío es ambiguo, reconciliar con estado del proveedor antes de repetirlo.

## 5. Contrato técnico inicial de YCloud (histórico, no aplicar a Kapso)

DEC-WEB-014 descarta esta vía. Recuperar contrato Kapso de §17–20; no reutilizar cabeceras ni eventos YCloud.

| Operación | Interfaz documentada / por verificar en G1 |
|---|---|
| Mensaje entrante | whatsapp.inbound_message.received |
| Mensaje manual sincronizado | whatsapp.smb.message.echoes |
| Actualización de envío y precios | whatsapp.message.updated |
| Enviar respuesta | API v2; confirmar endpoint sendDirectly o envío en cola según guía actual, semántica de aceptación/entrega y autenticación |
| Autenticación webhook | YCloud-Signature; verificar firma HMAC según guía sobre cuerpo crudo y timestamp, tolerancia temporal y comparación segura |
| Respuestas interactivas | Botones para motivo (tres opciones), lista para categorías; validar payload y fallback de texto |
| Reintentos | Responder 2xx solo después de persistir recepción válida; los reintentos del proveedor no deben duplicar efectos. Implementar entrega durable de pendientes, no depender de una tarea efímera |

Secretos propuestos: YCLOUD_API_KEY, YCLOUD_WEBHOOK_SECRET, credencial de Google/acceso comercial. Nombres ilustrativos, nunca valores. Configurar lista de números empresariales autorizados, modo OFF/TEST/LIVE y límite de envíos; no procesar tráfico de otros números. Separar eventos de prueba y reales; pruebas solo con contactos controlados. Logs redactados, sin cuerpos, teléfonos, BSUID, folios de clientes ni tokens. Validar tamaños, tipos, rate limit, replay y mensajes no previstos.

## 6. Modelo comercial y compatibilidad

Reutilizar la hoja privada FRACXA — Solicitudes comerciales (MVP), pestañas Solicitudes y Operación. Preservar las 16 columnas actuales A:P y su orden. Propuesta: agregar Q Canal de contacto y R Motivo de contacto, únicamente tras auditar validadores y escrituras de Apps Script. No agregar columnas sin probar compatibilidad; si hace falta, usar vista/tab de staging en copia privada hasta aprobar migración. Los registros previos se conservan; canal Web/Google Forms solo cuando su origen sea verificable. No inventar motivos en filas históricas.

| Campo | Regla WhatsApp |
|---|---|
| Folio | FRACXA-WA- + identificador único de servidor; ejemplo sintético FRACXA-WA-DEMO |
| Fecha / ID respuesta | Fecha de recepción e ID interno de oportunidad; deduplicación por ID |
| Nombre / empresa / correo / teléfono | Opcionales si no son necesarios o no están disponibles |
| Ciudad / estado / servicios / descripción / tipo | Categoría seleccionada y contexto libre; valores inciertos en descripción, no inventar ubicación/servicio |
| Aviso aceptado | Registrar versión/acción real de información o aceptación; no marcar LEÍDO por haber enviado enlace; decidir mecanismo conforme a WEB-012 |
| Estado comercial | Nuevo cuando se registre; conservar estados de la base vigente |
| Confirmación / Aviso interno / Modo | Estados de envío reales, distinguir envío WhatsApp de entrega y correo; TEST/LIVE sin mezclar datos |
| Canal / Motivo | WhatsApp; cotización, información o asesor; valores de Web según datos verificables |

Proteger celdas contra inyección de fórmulas; escrituras autenticadas, idempotentes y concurrentes seguras. Notificar por Gmail a destinatarios autorizados una vez por oportunidad (recepción completa o handoff). No asumir que modificar Sheets dispara correo. No automatizar WhatsApp a teléfonos personales en este MVP; notificaciones nativas de dispositivos vinculados y correo son suficientes como objetivo. No guardar conversación completa ni adjuntos en Sheets/D1. En datos reales no utilizar la hoja de TEST. Definir retención, eliminación y recuperación para los tres sistemas antes de LIVE público.

## 7. Plan de ejecución y puertas de aceptación

### WEB-019 — Viabilidad empresarial (IN_PROGRESS — CP-WEB-067)

Ruta vigente Kapso según §24; §20–23 conservan cierre Sandbox y transición histórica. Los pasos YCloud originales siguientes se conservan como historial, no instrucciones.

**No desarrollar chatbot completo antes de G1.** El historial YCloud se conserva, no ejecutar recuperación §15. Recuperación Inbox comprobada en §33; falta el receptor empresarial propio y controles de coexistencia, seguridad y operación. No rebind ni repetir PASS; no activar automatización pública.

1. Verificar eSIM de prepago con número mexicano, llamadas/SMS, compatibilidad/desbloqueo del equipo, titularidad y vigencia. Usuario compra y controla la línea; no comprar ni registrar por él. Mantener su cuenta personal independiente.
2. Configurar WhatsApp Business con perfil aprobado. Por DEC-WEB-012, probar primero únicamente con el S23+ principal; vinculación y prueba del segundo teléfono se posponen hasta después de las primeras pruebas de API, antes del cierre definitivo G1. WhatsApp Web es opcional para esta prueba inicial. Verificar límites y restricciones de dispositivos; no garantizar compatibilidad de cliente Windows nativo.
3. Crear cuenta de YCloud bajo control del titular; revisar Free, permisos de API/webhooks, cargos, saldo mínimo, soporte, condiciones de cancelación y propiedad/portabilidad del WABA. Incorporar mediante Coexistence oficial, no onboarding API-only ni migrar/desregistrar por accidente. Sin sincronizar historial innecesario.
4. Tras autorización de servicios de prueba, crear una rama de trabajo y un webhook mínimo HTTPS con firma, allowlist de prueba, estado OFF/TEST y datos mínimos. Sin Sheets real, sin flujos complejos. Probar en ambos dispositivos.
5. Documentar evidencia sanitizada: fecha, modalidad, plan, costo real observado, eventos/estados sin identificadores, pruebas PASS/FAIL y procedimiento de desconexión.

**G1 — GO/NO-GO técnico:** el mismo número sigue operativo en la app; una entrada de contacto controlado llega al webhook; una respuesta API se entrega y aparece en la app; intervención manual desde equipo principal y vinculado genera evento útil y bloquea automatización; notificaciones reales verificadas; firma inválida rechazada; duplicado no vuelve a enviar; plan y límites aceptables, titularidad y desconexión comprobadas. Pruebas no ejecutadas = NOT_RUN. Sin G1 PASS, no WEB-020. Si número nuevo no elegible, mantener uso manual autorizado o evaluar otro proveedor; no inventar periodo de antigüedad, no simular actividad, no contratar plan sin aprobación. Si no hay echo fiable en dispositivos requeridos, no aprobar arquitectura de handoff.

### WEB-020 — Chatbot y registro comercial (BLOCKED por G1)

Un incremento consolidado tras G1: motor propio de reglas alineado con Forms, Worker, adaptador Kapso, persistencia mínima si se requiere (D1 solo candidato), integración privada Sheets/Gmail y control de estados. Desarrollar primero con simulaciones; pruebas con cuenta controlada después. Respaldar esquema, script y datos en privado antes de cambiar. Mantener el circuito Forms operativo sin alterar destinatarios/permiso. Implementar configuración de modo, secretos fuera del código, límite de consumo, recuperación de pendientes y control manual de pausa/rearme.

**G2 — aceptación:** matriz QA aprobada y resultado E2E con folio, una fila y un aviso comercial recibido, respuesta humana sin interferencias, acceso desde ambos teléfonos, fallos recuperables, prueba regresión de Forms y rollback. Requisitos de privacidad de las pruebas resueltos. Costos reales dentro de presupuesto acordado. Sin G2 PASS, no WEB-021.

### WEB-021 — Frontend, lanzamiento y operación (BLOCKED por G2 + WEB-012/013)

Propuesta visual: conservar CTA de Forms y añadir botón secundario WhatsApp en sección Contacto, sin widget ni botón flotante inicialmente. Enlace oficial wa.me con número E.164 autorizado (sin + en URL) y texto codificado; cliente pulsa enviar. Usar configuración independiente de Forms y switch OFF por defecto. Revisar vite.config.ts, siteConfig.ts, App.tsx, styles.css, workflow y tipos existentes antes de implementar; no refactor general. Solo número comercial autorizado y texto público pueden entrar al bundle, nunca credenciales.

Actualizar aviso integral antes de publicación: canal, proveedores, fines, categorías, retención, derechos y transferencias/encargos conforme a revisión competente; no prometer cumplimiento por publicar aviso. Resolver condiciones de GitHub Pages/Google/Meta/Kapso/Cloudflare y acceso de terceros, seguridad y conservación de la base. Solicitar autorización explícita de publicación y operación. Validar 390/1440 px y tablet si procede, teclado, contraste, enlaces, apertura móvil/Web, ruta Forms, estado OFF y caso de proveedor no disponible.

**G3 — aceptación:** usuario aprueba candidata visual, aviso, acceso y presupuesto; pruebas E2E y privacidad/seguridad cerradas; build/deploy SUCCESS y smoke test público confirmado con contacto controlado. Publicar Preview v0.4, no Production v1.0. Si solo se autoriza piloto privado, CTA público permanece OFF. No confundir merge con despliegue o permiso de captación.

## 8. Matriz QA mínima

La columna Estado inicial conserva evidencia histórica YCloud. Para estado Kapso ver §24 (empresarial) y §20 (Sandbox); no convertir PASS aislado en G1 PASS.

| ID | Control | Gate | Estado inicial |
|---|---|---|---|
| WA-Q01 | Coexistence activa, propiedad del número, Free y costo efectivo | G1 | PARCIAL — app/sincronización manual PASS, Free observado; WABA Pending, titularidad/acceso, elegibilidad y costo efectivo pendientes |
| WA-Q02 | Mensaje entrante firmado y respuesta API visible/entregada | G1 | FAIL parcial del flujo: GET autenticado y POST accepted PASS; entrega FAIL 131031; webhook firmado y espejo API en app NOT_RUN/no acreditado |
| WA-Q03 | Echo humano desde equipo principal y vinculado, pausa sin interferencia | G1/G2 | NOT_RUN |
| WA-Q04 | Firma incorrecta, timestamp/replay, número no autorizado y evento duplicado | G1/G2 | NOT_RUN |
| WA-Q05 | Tres preguntas, todas las opciones, texto libre y asesor inmediato | G2 | NOT_RUN |
| WA-Q06 | Intervención manual anticipada, mensajes simultáneos/fuera de orden, rearme autorizado | G2 | NOT_RUN |
| WA-Q07 | Abandono, multimedia, respuesta inválida, expiración de ventana | G2 | NOT_RUN |
| WA-Q08 | Folio y una fila por oportunidad; campos parciales, BSUID y celdas seguras | G2 | NOT_RUN |
| WA-Q09 | Aviso interno recibido, fallo Sheets/Gmail/proveedor y reintento sin duplicar | G2 | NOT_RUN |
| WA-Q10 | Regresión Forms: registro, folio, ambos correos y 16 columnas originales | G2/G3 | NOT_RUN |
| WA-Q11 | Desactivar bot, recuperar pendientes, preservar manual y desconectar proveedor | G1/G2 | NOT_RUN |
| WA-Q12 | Privacidad, acceso, retención/borrado, respaldo/restauración y costos | G3 | NOT_RUN |
| WA-Q13 | CTA OFF/ON, destino, responsive, teclado, build/deploy y smoke test | G3 | NOT_RUN |

## 9. Presupuesto y límites

Objetivo: ningún abono mensual adicional durante piloto, no promesa de costo cero. eSIM y recargas a precio/vigencia reales del operador; sin cotización vinculante. YCloud anuncia Free y API/webhooks, sin recargo sobre mensajería según su página; confirmar Coexistence, límites, depósitos y elegibilidad dentro del plan concreto antes de G1. Cloudflare Workers/D1 plan gratuito sujeto a límites vigentes y condiciones de uso; dimensionar y revisar antes de crear recursos. Google existente no equivale a capacidad ilimitada ni cumplimiento. Sin costo de LLM.

La guía de precios YCloud consultada el 2026-12-11 documenta que desde 2026-10-01 los primeros 1,000 mensajes de servicio entregados al mes por número tienen asignación gratuita; confirmar vigencia y reglas de cuenta, tarifa México, impuestos, otros tipos de mensaje y cargos. Escenario ilustrativo: 50 conversaciones × 4 respuestas = 200 mensajes de servicio; 250 × 4 = 1,000, sin errores/reintentos ni plantillas. Definir umbral de alerta y bloqueo de automatización antes de superar presupuesto; contabilizar uso real y estados de entrega. No activar plan, recarga de proveedor, depósito ni gasto sin aprobación.

## 10. Seguridad, operación y recuperación

Responsable de atención comercial: Xavier (propuesta de continuidad); Sergio: coordinación técnica/configuración; ambos acceso a conversación empresarial sujeto a prueba. Confirmar roles, titularidad de cuentas, MFA, recuperación y custodia de secretos antes de operar. No compartir una contraseña del panel como solución a límite de usuarios. Cuenta y WABA bajo titular autorizado de FRACXA; no afirmar estado jurídico.

**Interruptores independientes:** CTA web OFF/ON, bot OFF/TEST/LIVE, disponibilidad del canal humano y permisos del formulario vigente. Si hay incidente, desactivar bot y cancelar envíos pendientes; conservar conversación manual si Coexistence lo permite. Ocultar CTA no cancela mensajes a un número conocido. Desconectar proveedor solo con procedimiento probado y autorización; revocar/rotar claves, detener webhook, reconciliar pendientes y revisar cargos. No borrar registros ni desregistrar el número automáticamente. Restablecer sitio a referencia de CP-WEB-014 si procede mediante proceso aprobado; no reset/force-push. Guardar configuración y backups en almacenamiento privado, probar restauración y eliminación.

## 11. Organización del código (propuesta, no creada)

```text
src/                              # frontend existente
services/whatsapp/                # solo después de G1, salvo webhook mínimo de prueba
  src/
    webhook.ts                    # firma, filtrado y recepción durable
    kapso-adapter.ts              # transporte y eventos normalizados (propuesto)
    conversation.ts               # máquina de estados y reglas
    messages.ts                   # contenido y opciones
    sessions.ts                   # persistencia e idempotencia
    handoff.ts                    # control humano
    leads.ts                      # integración de registro y aviso
  tests/                          # fixtures sintéticos, QA
  wrangler.jsonc                  # configuración no secreta
docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md
```

Los archivos se pueden agrupar si una implementación menor cubre el contrato; no crear scaffolding vacío ni imponer un framework. Separar build del Worker de Vite/Pages. Branches propuestas: agent/web-019-wa-poc, agent/web-020-wa-engine, agent/web-021-wa-contact. Cada incremento usa PR y checkpoint según WORKFLOW; no desplegar automáticamente el Worker por un push a Pages. Un incremento de código por gate, npm run check y git diff --check más pruebas específicas del Worker; validar regresión del frontend. No guardar env locales, claves, datos o logs privados. No crear ramas ni PR vacíos de forma anticipada.

## 12. Fuentes técnicas y límites de evidencia (2026-12-11)

- [Meta: plataforma WhatsApp Business](https://developers.facebook.com/documentation/business-messaging/whatsapp/overview/) — coexistencia app/API documentada; incorporación concreta no acreditada.
- [Meta: onboarding Coexistence](https://developers.facebook.com/documentation/business-messaging/whatsapp/embedded-signup/onboarding-business-app-users) — requisitos del procedimiento, revisar al incorporar.
- [YCloud: planes](https://www.ycloud.com/es/pricing) y [API](https://www.ycloud.com/es/whatsapp-business-api) — oferta Free y acceso publicado; no se verificó una cuenta FRACXA.
- [YCloud: Coexistence](https://www.ycloud.com/es/whatsapp-business-app-coexistence) — API y atención manual simultáneas documentadas.
- [YCloud: webhooks](https://ycloud.readme.io/reference/configure-webhooks), [eventos](https://ycloud.readme.io/reference/webhook-events-payloads), [eco manual](https://ycloud.readme.io/reference/whatsapp-business-app-sent-message-sync-webhook-examples), [envío](https://ycloud.readme.io/reference/whatsapp-message-sending-guide), [BSUID](https://ycloud.readme.io/reference/webhook-updates-bsuid).
- [YCloud: guía de precios](https://ycloud.readme.io/reference/whatsapp-message-pricing-integration-guide) y [calculadora](https://www.ycloud.com/es/whatsapp-pricing-calculator).
- [Cloudflare Workers: límites](https://developers.cloudflare.com/workers/platform/limits/) y [D1: precios](https://developers.cloudflare.com/d1/platform/pricing/) — referencias a verificar al seleccionar hosting.

La documentación comercial/técnica no demuestra elegibilidad de una línea nueva, eventos reales en dispositivos vinculados, acceso a todas las funciones de Free ni continuidad tras desconexión. Revalidar políticas, precios y límites en G1/G3. No registrar como PASS ningún servicio aún no probado.

## 13. Handoff histórico — CP-WEB-015

Primera acción: WEB-019, preparar número dedicado y comprobar onboarding, no escribir todavía el chatbot. Usuario solicitó organizar el nuevo proyecto y eligió reglas propias sin IA. Proveedor y hosting candidatos; compras, creación de cuentas, activaciones, costos y publicación requieren aprobación separada. No se modificaron frontend, Google, credenciales, permisos ni despliegue. CP-WEB-014 y gates WEB-012/013 siguen vigentes.

Al terminar cada incremento registrar fecha, rama/PR/commit, fuentes, pruebas, pendientes, costos y próxima acción en CHECKPOINTS; actualizar BACKLOG y project-status sin duplicar el plan. Guardar evidencia privada fuera de Git público. Si se retoma en otro chat, leer este documento, AGENTS.md, WORKFLOW, BACKLOG y último checkpoint antes de ejecutar.

## 14. Handoff vigente — CP-WEB-016 (2026-12-11)

> Histórico: sustituido por §15 (CP-WEB-017). Se conserva el encabezado para no romper referencias existentes.

### Evidencia de incorporación (hora local Monterrey)

| Control | Estado | Fuente / límite |
|---|---|---|
| Adquisición de número exclusivo | PASS | Captura del correo de Telcel: eSIM Amigo con Paquete Sin Límite 100, línea mexicana asignada. No se publica número, QR ni identificadores. |
| Instalación y registro WhatsApp Business | PASS reportado | Usuario confirma activación de la línea, instalación de la app y registro del nuevo número en su Samsung S23+. No se ha probado mensajería después de conectar YCloud. |
| YCloud Free | PASS visual | Captura del panel FRACXA: Plan Free, wallet USD 0.50. Saldo visible, origen y condiciones de consumo no comprobados; no evidencia de depósito o cargo adicional. |
| Opción Coexistence | PASS visual | Captura de Channels ofrece WhatsApp Business APP Coexistence junto a API convencional; se indicó usar Coexistence. |
| Incorporación del número | PASS visual de conexión inicial | Captura de WhatsApp accounts tras procedimiento de incorporación: número empresarial Connected, WABA Pending, Owned by BM con nombre de FRACXA y señal de advertencia, Message limit 250 customers, Quality Rating Unknown. No acreditar aprobación, verificación empresarial, titularidad efectiva, alcance de límite ni acceso funcional API únicamente por esta pantalla. |
| Mensajes cliente ↔ app y sincronización YCloud | NOT_RUN | Siguiente prueba controlada. |
| API, webhook, firma y eco manual | NOT_RUN | Sin credenciales, backend, endpoint o pruebas documentadas en este checkpoint. |
| Segundo equipo | DEFERRED | Usuario solicita trabajar solo con su Samsung y la línea comercial; vincular equipo de Xavier más adelante. No es prerrequisito para iniciar pruebas, sigue siendo criterio de cierre G1. |

### Secuencia inmediata

1. Revisar que WhatsApp Business permanezca activo en el S23+ y conserva separado el WhatsApp personal. Desde una cuenta personal controlada, enviar texto sintético al número comercial y responder manualmente desde Business. Comprobar ambas direcciones y presencia de mensajes en la bandeja YCloud si está disponible en Free. Si no aparece el mensaje, registrar resultado y revisar la cuenta, no declarar FAIL de Coexistence solo por limitación de la bandeja.
2. Revisar estado WABA Pending y advertencia en el administrador empresarial; obtener detalle exacto antes de atribuir causa. No iniciar nuevo registro API-only, eliminar cuenta, forzar migración, sincronizar historial ni recargar saldo por defecto.
3. Tras prueba manual y autorización de recursos TEST, comprobar acceso a configuración de clave API y webhook; diseñar/implementar el mínimo receptor HTTPS firmado y respuesta controlada. No compartir claves, QR o capturas con datos privados. Verificar costos, permisos, eco manual, deduplicación y rechazo de firma inválida.
4. Vincular el segundo dispositivo únicamente cuando el usuario lo indique, probar notificaciones y eco manual, y completar G1 con todos los controles. WEB-020 y WEB-021 siguen bloqueados. No desarrollar motor completo ni modificar Sheets antes de superar G1.

**Estado de recursos:** Telcel, WhatsApp Business y cuenta YCloud Free preparados por el usuario; número visible como Connected. Coexistence operativa aún no verificada. Cloudflare Workers/D1 continúan como candidatos, sin recursos creados por el asistente. No se ha registrado cambio de suscripción, recarga de proveedor, envío automático, ni apertura pública. Preview v0.3 y CP-WEB-014 permanecen intactos.

**QA:** WA-Q01 parcial, WA-Q02–13 NOT_RUN; sin G1 PASS. Evidencias procedentes de capturas y declaración del usuario, no acceso directo al panel. Se preservan datos personales, número, ID WABA, ID de compañía, QR y credenciales fuera de Git público. Actualización exclusivamente documental, sin build, navegador ni git diff --check local; se revisa comparación remota y consistencia. Playbook global local inaccesible, aplicar AGENTS.md y WORKFLOW.md. No desplegar ni contratar servicios desde este checkpoint.

## 15. Handoff vigente — CP-WEB-017 (2026-12-11)

**Base:** fc0903a, rama canónica agent/initial-mvp. Fecha local Monterrey. WEB-019 BLOCKED por incidente WA-INC-001; G1 NO-GO temporal, no rechazo definitivo de la arquitectura. WEB-020/021 BLOCKED. Preview v0.3 y circuito Forms sin cambios.

### 15.1 Evidencia sanitizada y cronología

| Control | Resultado | Evidencia / límites |
|---|---|---|
| Manual: cliente controlado → app y respuesta app → cliente | PASS | Capturas de WhatsApp personal/Business y conversación YCloud; número dedicado operativo en teléfono principal. |
| Sincronización YCloud | PASS manual | Inbox inicialmente vacío por filtro Assigned to me; All mostró entrada y respuesta manual. No prueba webhook ni echo programático. |
| API Keys / Free | PASS acceso visual | Panel Developers muestra clave predeterminada y creación de una clave dedicada TEST. Ningún valor, captura o identificador en Git. |
| Autenticación y consulta | PASS | PowerShell 5.1, GET /v2/whatsapp/phoneNumbers con X-API-Key; respuesta con status CONNECTED, codeVerificationStatus NOT_VERIFIED, qualityRating UNKNOWN y nombre mostrado con errata. No inferir aprobación de Meta de CONNECTED. |
| Validaciones locales de destinatario | PASS guardas / dos intentos sin petición | Primero número comercial sin prefijo, luego personal sin +52; ambas ejecuciones se detuvieron antes del POST. No atribuir estos intentos a Meta. |
| Envío controlado API | PASS aceptación / FAIL entrega | POST /v2/whatsapp/messages/sendDirectly (texto, contacto de control); PowerShell devolvió accepted, sin error inmediato. YCloud Inbox registró etiqueta API y alerta roja; detalle 131031: Business account has been locked. La captura del cliente no acredita recepción. No repetir el envío hasta aclarar bloqueo. No hay evidencia de cargo ni comprobación de facturación. |
| Estado empresarial | PENDIENTE | YCloud: WABA Pending, número Connected, empresa unverified; indicador de Owned by BM confirma falta de verificación, no causa del bloqueo. |
| Acceso Meta | NO ACREDITADO | Business Support Home no muestra el portafolio FRACXA en la sesión probada; configuración general, Verify on Meta y enlace directo por BM ID no dieron acceso. Aparece otro activo ajeno al proyecto, no modificado. No concluir que el portafolio no existe ni quién es titular. |
| App Business Platform | PASS vínculo visual | YCloud figura como aplicación de socio conectada; Añadir empresa no disponible según usuario. La app indica abrirla al menos cada 14 días para conservar conexión. El mensaje inicial de Meta con Connect no prueba un paso pendiente. |
| Soporte | SENT, no ticket confirmado | Correo autorizado por usuario y enviado desde Gmail al contacto oficial de YCloud; asunto Coexistence QR onboarding — Business Portfolio access and error 131031. Solicita revisar restricción, titularidad/permisos y recuperación preservando número y app. Gmail devolvió SENT; no confirma recepción, caso asignado ni respuesta. Conservar hilo e identificadores en correo privado. |
| Webhook, eco manual por evento, firma, dedup, segundo dispositivo, costo y recuperación | NOT_RUN / DEFERRED | No Worker/D1, endpoint, bot ni cambios Google; segundo teléfono pospuesto por DEC-WEB-012. |

### 15.2 Incidente WA-INC-001 — hechos e hipótesis

**Hecho:** fallo de entrega 131031 después de accepted. El FAQ de YCloud documenta que los controles de riesgo de Meta pueden producir este error incluso con la app operativa, y que YCloud no puede levantar la restricción de Meta. **No hay diagnóstico causal confirmado.** Pending puede corresponder a revisión empresarial, WABA o registro del número; unverified y NOT_VERIFIED son observaciones distintas, no equivalen por sí solos a bloqueo permanente.

**Hipótesis:** usuario recuerda haber usado QR, pero no lo confirma de manera inequívoca. Ambos métodos oficiales usan QR de autorización; la diferencia es iniciar sesión en Facebook y seleccionar/crear un portafolio. La vía directa QR podría explicar la falta de acceso administrativo, no demuestra que causó 131031. La línea de reciente alta, revisión de seguridad, datos empresariales/nombre y permisos son factores a aclarar. No imponer un plazo universal de siete días, simular actividad o asumir que verificación, plan de pago, saldo o cambio de proveedor levantan el bloqueo.

**Lección del proceso:** antes de incorporar un canal empresarial, comprobar titularidad y acceso administrativo, método de onboarding, requisitos de elegibilidad, denominación legal y sitio web, y estrategia de recuperación. El asistente no priorizó esta comprobación antes de guiar el registro; el onboarding QR está soportado, no se prueba que haya sido un error causal. Para una futura incorporación, preferir Connect with Facebook bajo control directo de FRACXA si las condiciones y el proveedor lo permiten. No presentar esta preferencia como migración aprobada. No declarar concluida formalización legal ni enviar documentos sin comprobar fuente corporativa privada y requisitos.

### 15.3 Recuperación controlada — próximo paso único

1. Consultar respuesta del correo de soporte ya enviado; si no se obtiene atención, utilizar el canal privado de tickets oficial y conservar trazabilidad. Solicitar identificación del tipo de Pending/restricción, método de onboarding, titularidad/acceso al portafolio existente y ruta de reparación que mantenga número y aplicación. No volver a enviar el mismo mensaje API ni repetir enlaces de acceso ya probados por defecto.
2. Si Meta confirma revisión o restricción activa, mantener conexión y seguir sus instrucciones; el proveedor no puede desbloquearla directamente. Verificar estado y acceso con evidencia antes de cerrar incidencia.
3. Si el proveedor indica que la cuenta está habilitada para nueva vinculación y no existe revisión/restricción que deba resolverse primero, preparar plan específico de rebind: respaldo recuperable de chats, acceso a verificación del número, permisos empresariales, nombre legal y web válida, impacto en WABA, plantillas/historial, crédito, API key y continuidad de ambos WhatsApp del teléfono. La guía describe desconexión, transferencia temporal entre apps y nuevo registro; puede afectar al WhatsApp personal y al acceso API. No garantizar conservación de activos ni historial. Solicitar autorización expresa del usuario antes de cualquier desconexión, migración, creación de portafolio o gasto; no ejecutarlo como solución por defecto.
4. Una vez aclarada la restricción y autorizado el paso concreto, validar estado de cuenta y realizar una sola respuesta de texto a interacción entrante nueva de contacto controlado dentro de ventana de servicio. Registrar accepted por separado de delivered y de aparición en ambas apps; verificar facturación y sincronización. Sin entrega efectiva y control administrativo acreditado no avanzar al webhook.
5. Retomar G1: webhook HTTPS mínimo firmado y filtrado, echo humano, pruebas negativas/dedup, costos, titularidad, recuperación y segundo dispositivo cuando usuario indique. G1 solo PASS con criterios completos; no iniciar motor de reglas, integración Google o CTA público mientras falten.

**Preservación:** mantener eSIM, app y socio conectado; atención manual controlada continúa disponible según última prueba. No crear otra WABA/portafolio, desconectar, cambiar nombre, reconfigurar cuenta ajena, recargar, contratar plan, desplegar bot o publicar CTA sin decisión y revisión. No guardar números, IDs de Meta/YCloud/Gmail, correos personales, claves ni capturas en este repositorio público.

### 15.4 Fuentes verificadas en este checkpoint

- [YCloud: Onboard WhatsApp business app](https://docs.ycloud.com/en/documentation/channels/whatsapp-accounts-management/coexistence/onboard-whatsapp-business-app): métodos y requisitos de verificación; ambos conservan número en app durante incorporación normal.
- [YCloud: Coexistence FAQ](https://docs.ycloud.com/en/documentation/channels/whatsapp-accounts-management/coexistence/coexistence-faq): distinguir Pending, 131031, revisión activa y ventana de servicio.
- [YCloud: Rebind a coexistence account](https://docs.ycloud.com/en/documentation/channels/whatsapp-accounts-management/coexistence/coexistence-accounts-migration): recuperación alternativa condicionada; interrupción API, respaldo, verificación, acceso y sitio web.
- [YCloud: contacto publicado](https://www.ycloud.com/resources/en): correo oficial de contacto (no acredita creación de ticket técnico).

Fuentes de proveedor no son diagnóstico de esta cuenta. Evidencias de pruebas proceden de capturas/salida de PowerShell aportadas por usuario; soporte SENT procede de resultado Gmail. Sin acceso directo a Meta/YCloud ni terminal local. QA WA-Q01 PARCIAL, WA-Q02 FAIL parcial, WA-Q03–13 NOT_RUN (segundo dispositivo diferido). Sin G1 PASS. Cambio documental solamente; sin npm/build/navegador ni git diff --check local, playbooks globales locales no accesibles. Aplicar AGENTS.md y WORKFLOW.md; verificar comparación remota, referencias y privacidad. No redeploy intencional.

## 16. Diagnóstico ampliado y prueba aislada — CP-WEB-018 (2026-12-11)

> Histórico: resultados de la propuesta SB-01–04 actualizados en §17. Se conserva la evidencia original.

**Base:** 27a49b5, rama agent/initial-mvp. Complementa §15 y DEC-WEB-013, no sustituye la conexión existente. WEB-019 BLOCKED, G1 NO-GO temporal, WEB-020/021 BLOCKED. La recuperación de YCloud sigue siendo prioritaria.

### 16.1 Consultas de solo lectura realizadas por el usuario

PowerShell 5.1, autenticación con clave TEST no publicada. GET /v2/whatsapp/businessAccounts y GET /v2/whatsapp/businessAccounts/{id}: ambas consultas devolvieron datos. Sin nuevo POST, cambio de configuración ni gasto acreditado.

| Campo | Resultado observado | Interpretación limitada |
|---|---|---|
| accountReviewStatus | PENDING en ambas | Revisión de WABA pendiente; no determina causa ni plazo. |
| businessStatus | APPROVED en ambas | Estado reportado del portafolio; la documentación indica APPROVED como valor predeterminado, no prueba aprobación integral, acceso administrativo ni ausencia de bloqueo. |
| businessVerificationStatus | not_verified en ambas | Empresa sin verificar. |
| ownershipType | CLIENT_OWNED | Clasificación de propiedad del cliente, no acredita administrador, identidad del propietario ni permisos de la sesión de Meta. |
| paymentMethodAttached | True | Método de pago asociado según proveedor; no confirma suscripción, saldo disponible, cargo ni identidad del pagador. |
| isOnBizApp | True | Consistente con Coexistence observada. |
| decision, updateEvent, banState, banDate, violationType, restrictions, country | null en proyección PowerShell del GET específico | Select-Object puede crear propiedades nulas si faltan en el objeto fuente. No se inspeccionó JSON original; no distinguir ausente de null ni concluir ausencia de sanciones. Varios campos se documentan en eventos de actualización de cuenta. |

Nombre mostrado mantiene errata observada en CP-WEB-017; no corregir sin comprobar requisitos y autorización. Incidencia 131031 permanece abierta. No repetir consultas que no aporten información diagnóstica. La causa no está confirmada; sitio web registrado, titularidad administrativa, método de onboarding y elegibilidad de la línea siguen sin comprobar. No atribuir el fallo a falta de pago, antigüedad, QR o verificación exclusivamente. No se recibió evidencia nueva de respuesta de soporte en esta sesión.

### 16.2 Vía paralela: prueba de transporte independiente (propuesta)

Se revisó Kapso como candidato, no como proveedor seleccionado. Su página oficial anuncia un sandbox compartido incluido en Free sin tarjeta de crédito; plan publicado de USD 0/mes, límite 2,000 mensajes/mes y crédito inicial USD 2, tarifas Meta separadas cuando apliquen. Condiciones de cuenta, límites efectivos, privacidad y costos deberán revisarse antes de iniciar una prueba. El sandbox permite mensajes de texto, botones/listas y webhooks; solo contactos de prueba con sesión activa; no plantillas ni acceso general a clientes. No demuestra Coexistence del número FRACXA ni soluciona 131031.

**Alcance de la evaluación:** usar exclusivamente número sandbox del proveedor y un contacto controlado voluntario; sesión mediante código enviado desde el WhatsApp de prueba. No vincular WhatsApp Business FRACXA, no añadir número propio a producción, no crear WABA, no conectar Facebook, no migrar, no compartir credenciales ni autorizar acceso al repositorio. No activar pago, AI/agents, workflows automáticos, CRM o acceso a Google. Si exige tarjeta, gasto, conexión de la cuenta real o permisos de producción, detener y revisar. No registrar datos de clientes. La cuenta sandbox, si usuario decide abrirla, se mantiene separada del canal FRACXA.

| Control de exploración | Criterio observable | Estado |
|---|---|---|
| SB-01 | Revisar registro Free y condiciones; disponer de número sandbox sin asociar la línea comercial | NOT_RUN |
| SB-02 | Sesión activada mediante código desde contacto controlado | NOT_RUN |
| SB-03 | Una respuesta de texto mediante API, aceptada y efectivamente recibida en el contacto de prueba; comprobar estado y costo | NOT_RUN |
| SB-04 | Revisar compatibilidad de eventos, autenticación, firma y contrato de botones/listas a partir de documentación; comparación de adaptadores sin implementar ni desplegar | NOT_RUN |

El siguiente paso propuesto es SB-01, revisar pantalla de registro y condiciones. No confundir PASS de sandbox con G1, eco manual de Coexistence, titularidad, recuperación de FRACXA o aprobación de arquitectura. Antes de avanzar a webhook real, creación de recursos o motor completo, respetar DEC-WEB-013 y gates vigentes. La arquitectura de adaptador de transporte del plan maestro permite evaluar otro proveedor sin modificar el contrato comercial; todavía no hay decisión de migración. No iniciar una segunda plataforma operativa ni duplicar el desarrollo.

### 16.3 Fuentes revisadas (2026-12-11)

- [YCloud: List WABAs](https://ycloud.readme.io/reference/whatsapp_business_account-list) y [Retrieve a WABA](https://ycloud.readme.io/reference/whatsapp_business_account-retrieve): endpoints y campos de cuenta.
- [YCloud: eventos de actualización WABA](https://ycloud.readme.io/reference/whatsapp-business-account-updated-webhook-examples): campos de restricciones en eventos; no garantiza detalles en respuesta GET.
- [YCloud: errores WhatsApp](https://ycloud.readme.io/reference/whatsapp-errors): 131031 indica cuenta restringida o problema de verificación de datos; no identifica causa concreta en esta cuenta.
- [Kapso: sandbox](https://kapso.com/whatsapp-api-sandbox), [precios](https://kapso.com/pricing): alcance y condiciones publicadas, no probadas en cuenta FRACXA.

**Siguiente acción:** preservar YCloud y esperar respuesta de soporte; en paralelo, inspeccionar registro sandbox sin comprometer activos o gastos. No hay cuenta Kapso creada ni pruebas sandbox ejecutadas, no webhook ni código nuevo. QA WA-Q01 PARCIAL, WA-Q02 FAIL parcial, WA-Q03–13 NOT_RUN. No nuevos envíos reales. Preview v0.3 y Forms intactos. Actualización solo documental, playbooks globales locales inaccesibles; revisión de privacidad, consistencia y comparación remota; npm/build/navegador/git diff --check local NOT_RUN.

## 17. Resultados Kapso Sandbox — CP-WEB-019 (2026-12-11)

**Base:** 5732ac8, rama agent/initial-mvp. Continúa la evaluación independiente de §16, con ejecución de pruebas autorizadas por el usuario. DEC-WEB-013 conserva la conexión FRACXA/YCloud. WEB-019 BLOCKED por WA-INC-001; G1 NO-GO temporal. WEB-020/021 BLOCKED. No se autoriza cambio de proveedor ni apertura comercial.

### 17.1 Evidencia experimental

| Control | Resultado | Evidencia sanitizada / límites |
|---|---|---|
| SB-01 — proyecto y sandbox | PASS acceso | Usuario crea cuenta/proyecto Kapso, panel Home muestra Free; asistente Send and receive messages from my code. Número compartido de sandbox, contacto personal voluntario registrado como destinatario. No incorporación de número de producción, Facebook ni WhatsApp Business FRACXA. Condiciones de costos/privacidad para producción no aprobadas. |
| SB-02 — sesión inicial | PASS | 20:06 hora Monterrey: asistente muestra plantilla de verificación kapso_verify_sandbox_api; usuario recibe mensaje de Kapso Sandbox y pulsa Reply & verify. Inbox posterior muestra ambas direcciones. Asistente pasa a pantalla de número de producción, que se omite para entrar al panel. Rectificación del alcance descrito en §16: la activación observada fue plantilla de onboarding y respuesta interactiva, no código enviado por el usuario; no implica acceso general a plantillas personalizadas. |
| SB-03a — credencial y texto | PASS autenticación, aceptación y entrega | Integrate → API keys: se crea FRACXA-SANDBOX-TEST; panel muestra Never used y No expiration antes de prueba. PowerShell 5.1 envía texto mediante POST https://api.kapso.ai/meta/whatsapp/v24.0/{sandbox_phone_number_id}/messages, cabecera X-API-Key; cuerpo messaging_product whatsapp, to, type text y text.body. Respuesta contiene messages[0].id (no publicar), message_status vacío. WhatsApp personal recibe mensaje sintético de FRACXA a las 20:10. Inbox confirma presencia. No inferir entrega por id solamente. |
| SB-03b — costo efectivo | NOT_RUN | Plan Free visible; no se inspeccionó facturación ni consumo. No afirmar costo cero verificado. No se acredita compra ni contratación. |
| SB-04a — botones | PASS entrega y selección visual | 20:12: mensaje interactivo type button con encabezado, cuerpo en español, pie de prueba y tres reply buttons; captura WhatsApp confirma presentación de las tres opciones y tildes. Usuario pulsa Solicitar cotización; Inbox muestra Selected: Solicitar cotización. No se ha inspeccionado payload del evento ni id recibido. Las otras dos selecciones no se probaron. |
| SB-04b — lista | PASS entrega y selección visual | 20:16: mensaje interactivo type list con botón Ver proyectos, sección Tipos de proyecto y siete filas. WhatsApp muestra pregunta y selección Industrial; Inbox muestra las siete opciones y Selected: Industrial. No se probaron las seis alternativas restantes ni payload webhook. |
| SB-04c — recepción programática, firma y comparación de adaptadores | NOT_RUN | Inbox visual no equivale a webhook, API entrante ni motor de reglas. Menú Integrate ofrece Webhooks y Logs. No endpoint configurado, no Worker/D1 ni receptor desplegado. |
| SB-04d — identidad | OBSERVADO | Inbox muestra Phone/wa_id y BSUID del contacto. Identificadores no registrados aquí; semántica, persistencia y manejo de ausencia por verificar. |

Los tres envíos personalizados fueron acciones separadas iniciadas por el usuario, no respuestas automáticas. No registrar como PASS E2E chatbot, handoff humano, registro comercial, dedup, privacidad, seguridad o producción. No publicar capturas, números, ID de proyecto/remitente/contacto/conversación/mensaje, API key o datos personales. La clave de sandbox sin vencimiento debe mantenerse fuera del código y revocarse al concluir las pruebas o ante exposición.

### 17.2 Contrato de mensajes comprobado

Transporte experimental Kapso, API compatible con formato Meta en la ruta probada. Usar placeholders para remitente sandbox y contacto controlado; no reutilizar los IDs de una prueba en producción. PowerShell usó JSON UTF-8 explícito para mensajes interactivos. El contrato semántico del negocio sigue siendo independiente del proveedor.

| Tipo | Campo / identificador enviado | Texto visible |
|---|---|---|
| Botón | motivo_cotizacion | Solicitar cotización |
| Botón | motivo_informacion | Obtener información |
| Botón | motivo_asesor | Hablar con asesor |
| Lista | industrial | Industrial — Naves e instalaciones industriales |
| Lista | comercial | Comercial — Locales y espacios comerciales |
| Lista | residencial | Residencial — Viviendas y condominios |
| Lista | edificacion | Edificación — Edificios y estructuras |
| Lista | remodelacion | Remodelación — Ampliaciones y adecuaciones |
| Lista | urbanizacion | Urbanización — Urbanización e infraestructura |
| Lista | otro | Otro — Otros proyectos y servicios |

El título Urbanización es abreviación de interfaz; el valor comercial canónico permanece Urbanización e infraestructura. El Inbox acredita etiquetas visibles, no los IDs de respuesta. El siguiente control debe contrastar los IDs exactos de button_reply/list_reply con el contrato de eventos realmente recibido; no interpretar solo texto visible. Los textos de prueba no incluyen aún aviso de privacidad productivo y no autorizan uso con clientes reales.

### 17.3 Comparación y límites

| Control | FRACXA / YCloud | Kapso Sandbox |
|---|---|---|
| Acceso a API | PASS | PASS |
| Texto: aceptación y entrega | accepted PASS, entrega FAIL 131031 | PASS con recepción visual |
| Botones y lista | NOT_RUN | PASS envío y una selección de cada tipo en Inbox |
| Coexistence con número dedicado | Vínculo y manual/sync PASS, entrega API bloqueada | NOT_RUN; sandbox ajeno no prueba portabilidad |
| Webhook/eco/firma/dedup | NOT_RUN | NOT_RUN |
| Control administrativo y costos | Pendientes | No acreditados para FRACXA/producción |

No comparar estas dos pruebas como si usaran la misma WABA o línea. El sandbox funcional no resuelve ni explica el error 131031, no acredita que una migración sea viable y no autoriza un nuevo registro de producción. No hay evidencia nueva de respuesta de soporte YCloud en esta sesión.

### 17.4 Próximo paso — inspección del webhook, sin alta de recursos

1. Abrir Integrate → Webhooks en el proyecto Kapso Sandbox y revisar pantalla de configuración sin crear ni activar destino.
2. Contrastar documentación oficial y panel: evento entrante disponible para sandbox (candidato whatsapp.message.received, verificar nombre y esquema vigentes), disponibilidad en Free, alcance por remitente/contacto, firma sobre cuerpo original, secreto, timestamps/replay, reintentos, tratamiento de duplicados y estados de entrega. Referencia inicial: [Kapso Sandbox](https://kapso.com/whatsapp-api-sandbox). No inventar contrato de cabeceras o ejemplos de evento; distinguir documentación de evidencia experimental.
3. Diseñar una prueba receptora HTTPS mínima e independiente que no responda automáticamente, no almacene cuerpos completos, ni comparta datos/secretos. Si requiere Cloudflare Worker u otro endpoint externo, evaluar condiciones, límites, autenticación, autorización y privacidad antes de crear recurso. Evitar colectores públicos de peticiones con datos de contacto. El usuario debe aprobar cualquier despliegue específico. No usar la línea FRACXA en esta evaluación.
4. Solo tras autorización de esa prueba aislada, validar evento de texto y una selección de cada tipo, comparar IDs reales con §17.2, verificar firma, dedup y rechazo de entradas no autorizadas. No implementar motor completo ni Google Sheets/Gmail ni cambiar frontend. Tercera pregunta de contexto y transferencia siguen siendo requisitos, no resultados.

La revisión visual/documental del webhook sandbox es exploración SB-04, no avance de G1 del número comercial; DEC-WEB-013 y restricciones de CP-WEB-017 se mantienen para FRACXA/YCloud. Preservar conexión y consultar respuesta de soporte antes de intentar rebind. Segundo equipo diferido.

**Cierre documental:** evidencia capturas de usuario y salida PowerShell; no acceso directo a paneles, no factura ni payload de webhook revisado. WA-Q01 PARCIAL, WA-Q02 FAIL parcial, WA-Q03–13 NOT_RUN. SB-01/02 PASS alcance experimental, SB-03 PASS funcional/costo NOT_RUN, SB-04 PARCIAL. Solo Markdown; sin compilación, navegador local ni git diff --check local (NOT_RUN). Playbooks globales locales no accesibles; protocolo AGENTS.md/WORKFLOW.md y revisión remota de cambios. Preview v0.3 y circuito Forms permanecen sin modificación.

## 18. Cierre de jornada — CP-WEB-020 (2026-12-11)

**Base:** 7a56bd0, rama canónica agent/initial-mvp. Corte al final de la jornada del 11 de diciembre, hora Monterrey; retomar el 12 de diciembre. El usuario solicita detener la ejecución y documentar la recuperación de contexto, incluidos Kapso, Cloudflare y la vía alternativa. **No desplegar ni crear recursos en esta sesión.**

### 18.1 Dos vías separadas

| Vía | Estado al cierre | Próximo control |
|---|---|---|
| A — WEB-019: YCloud + número FRACXA + Coexistence | BLOCKED / WA-INC-001 | Consultar respuesta al correo de soporte ya enviado; aclarar restricción 131031 y acceso administrativo. Mantener la línea y aplicación conectadas. |
| B — WEB-019-SB: Kapso Sandbox + receptor Cloudflare | READY para preparación del receptor; ejecución condicionada | Inspeccionar Workers & Pages y plan; definir receptor firmado, validar localmente con datos sintéticos y obtener aprobación específica antes de desplegar y registrar webhook. |

WEB-019-SB es una etiqueta de subtarea experimental de WEB-019 (no una fase de producción ni otro proyecto comercial). No sustituye G1 del número empresarial, no desbloquea WEB-020/021, no convierte Kapso en proveedor definitivo, no autoriza cambiar de proveedor. Ambas vías comparten el contrato semántico del motor de reglas, no credenciales, números, cuentas de producción o registros. El formulario vigente continúa independiente.

### 18.2 Kapso — punto de recuperación exacto

- Cuenta/proyecto existente en plan Free, proyecto Default project observado. Sandbox activo. Acceso general: https://app.kapso.ai/ . Usar la sesión del usuario y seleccionar el proyecto ya existente, no registrarlo otra vez.
- Evidencia CP-WEB-019 (§17): onboarding respondido, autenticación propia PowerShell, texto entregado 20:10, tres botones 20:12 y siete categorías 20:16; selección cotización e industrial visible en Inbox. No repetir esas pruebas salvo cuando se necesite generar un evento nuevo para el webhook. Costo efectivo no comprobado.
- Clave API de proyecto FRACXA-SANDBOX-TEST existente, sin expiración observada. No crear otra por rutina, no pegar en chat o Git; conservar en gestor privado y revocar al cierre. El receptor de solo entrada no necesita esta clave.
- Ruta exacta: Integrate → Webhooks → pestaña WhatsApp → Sandbox WhatsApp → Add webhook → Advanced. Capturas del usuario muestran formulario, aviso de que Sandbox solo soporta eventos Kapso (no raw Meta forwarding), y No webhooks antes de abrirlo.
- Estado del formulario: se muestra un evento seleccionado; se indicó elegir Message received, nombre whatsapp.message.received; confirmar casilla al reabrir. Advanced muestra secreto de firma vacío con opción de autogeneración, Custom headers sin configurar, Payload version v2 (recommended). Endpoint URL no proporcionada. No se pulsó Create webhook según secuencia visible. Si el diálogo se perdió al cerrar navegador, reabrirlo sin asumir que se guardó.
- Configuración objetivo: exactamente un webhook de Sandbox, evento whatsapp.message.received, versión v2, HTTPS del receptor aislado (aún inexistente), mismo secreto aleatorio de firma en Kapso y Worker, sin custom headers inicialmente. No activar otros eventos, automatizaciones, IA, campañas, OAuth, Slack, ni número de producción.

### 18.3 Cloudflare — punto de recuperación exacto

- El usuario confirma que ya dispone de cuenta Cloudflare; captura de Account home muestra cuenta existente, un dominio propio y configuración anterior de infraestructura. No registrar otra cuenta ni importar recursos anteriores. Acceso general: https://dash.cloudflare.com/ .
- **Pantalla de cierre:** Account home, menú lateral Build → Compute aún por abrir. La primera acción de mañana en Cloudflare es desplegar Compute, localizar Workers & Pages y revisar inventario, plan Workers y opciones de creación; no pulsar Deploy de forma automática.
- Nombre propuesto y aún no reservado: fracxa-whatsapp-sandbox. Ruta HTTPS propuesta: workers.dev del Worker de prueba, con path /webhooks/kapso; usar URL real del panel solo después de desplegar. No cambiar subdominio global de la cuenta, DNS, dominio existente, túneles, Zero Trust, rutas o permisos de otros proyectos. No vincular GitHub ni instalar agentes para esta prueba.
- Plan deseado Free, no verificado en la cuenta Cloudflare. Revisar plan, cuotas, facturación, condiciones del uso experimental y límites antes de alta; si solicita suscripción, tarjeta nueva o permisos ajenos al alcance, detener. workers.dev es público y Cloudflare lo recomienda para pruebas/no crítico, no se adopta como dominio de producción.
- Se observó advertencia Overprovisioned Access Policies en infraestructura previa. Pendiente independiente, no diagnosticada; no cambiar ni ignorar definitivamente. No copiar nombre del dominio, URL de origen, ID de cuenta o capturas al repositorio público. Revisar por separado con permiso del usuario.
- **No existe evidencia de Worker FRACXA creado, código, endpoint, despliegue, binding de secreto, base de datos ni integración GitHub.** El panel de Cloudflare abierto no equivale a recurso habilitado.

### 18.4 Diseño mínimo del receptor — propuesta pendiente de implementación

Objetivo: probar recepción de eventos autenticados de Kapso Sandbox, sin contestar, sin persistencia de conversaciones y sin integrar Google. Un Worker separado; no D1, KV, Durable Objects, colas ni motor conversacional por ahora.

Contrato preliminar basado en el formulario y documentación del proveedor:
- POST a /webhooks/kapso; cualquier otro método/ruta no procesa mensajes. Límite explícito de cuerpo, rechazar solicitudes malformadas. GET /health opcional, respuesta genérica, sin datos ni configuración.
- Kapso X-Webhook-Signature: HMAC-SHA256 del cuerpo original, representación hexadecimal sin prefijo según SDK; confirmar detalles de contrato v2 antes de programar y probar con fixtures. Verificar usando Web Crypto sobre bytes crudos, antes de parsear; no recomponer JSON. Firma ausente o inválida o secreto no configurado => rechazo, sin mostrar detalles sensibles. No reutilizar API key ni secreto de YCloud.
- Secreto propuesto KAPSO_WEBHOOK_SECRET como binding Secret del Worker; allowlist privada del remitente sandbox y contacto de prueba (nombres de bindings a decidir). Generar localmente un secreto aleatorio fuerte, cargarlo de forma privada en ambos paneles y evitar que aparezca en capturas/terminal/historial. Verificar identidad/remitente y evento según esquema v2 real; no inventar rutas JSON.
- Extraer solamente tipo de evento, tipo de mensaje y el ID de selección si coincide con lista de opciones permitida. Texto libre de prueba no se registra; usar indicadores genéricos. No loguear cuerpos, cabeceras de autenticación, identificadores, contactos o secretos. Revisar observabilidad y retención del proveedor y Worker; logs mínimos sanitizados, acceso privado. No colectores públicos de webhooks.
- Confirmar recepción válida con 2xx rápido, sin trabajo externo; comprobar contrato de timeout/reintentos en documentación enlazada desde el panel. No asumir que X-Idempotency-Key está presente en este tipo de evento ni que existe timestamp firmado. Verificar ambos y IDs de evento/mensaje en la evidencia real. Sin estado durable no se acredita dedup/replay; en esta prueba sin efectos laterales no hay envío ni registro que duplicar. Dedup durable y recuperación se validarán antes de cualquier efecto comercial o de respuesta automática.

Fuentes revisadas en CP-WEB-020: [Kapso WhatsApp webhooks](https://kapso.com/whatsapp-webhooks), [SDK oficial de Kapso](https://www.npmjs.com/package/@kapso/whatsapp-cloud-api) (verificación de firma de bytes originales), [Cloudflare Dashboard](https://developers.cloudflare.com/workers/get-started/dashboard/), [workers.dev](https://developers.cloudflare.com/workers/configuration/routing/workers-dev/), [Secrets](https://developers.cloudflare.com/workers/configuration/secrets/), [límites](https://developers.cloudflare.com/workers/platform/limits/). La verificación de contrato detallado v2 y plan de cuenta queda pendiente; documentación no equivale a prueba ejecutada.

### 18.5 Secuencia de mañana y aceptación

| Paso | Control | Estado |
|---|---|---|
| SB-04c.1 | Revisar panel Kapso y Advanced: evento, secreto, v2 | PASS visual / sin guardar |
| SB-04c.2 | Abrir Cloudflare existente | PASS acceso visual |
| SB-04c.3 | Compute → Workers & Pages; verificar Free, inventario, cuotas, políticas y método de creación aislado sin repo conectado | READY, NOT_RUN |
| SB-04c.4 | Preparar código mínimo, revisar esquema oficial y probar fixtures de firma correcta, ausente, modificada; ruta/método/evento/identidad no permitidos | NOT_RUN |
| SB-04c.5 | Con aprobación explícita, desplegar Worker separado con secreto, verificar health y rechazo sin firma antes de activar Kapso | NOT_RUN |
| SB-04c.6 | Registrar webhook Sandbox v2 exclusivamente, probar mensaje de texto y selección de botón/lista con datos sintéticos; verificar IDs motivo_cotizacion e industrial y recepción 2xx | NOT_RUN |
| SB-04c.7 | Registrar resultados y costo efectivo; desactivar webhook al terminar, revisar logs mínimos, definir dedup/replay y revalidar antes de respuestas automáticas | NOT_RUN |

Si la sesión de Sandbox de WhatsApp expiró, reabrirla mediante una nueva interacción de prueba conforme al flujo oficial; no repetir onboarding de producción. Si el formulario no permite configurar secreto o el esquema real difiere, detener y revisar, sin desactivar verificación. Antes de cualquier código, recuperar playbooks y estado local si está disponible; rama de trabajo propuesta agent/web-019-wa-sandbox-receiver desde la base vigente, no creada. No mezclar con frontend ni activar CI de Pages. Para implementación usar una prueba sintética reproducible y preservar rollback (desactivar/eliminar únicamente webhook y Worker experimentales, revocar secretos de prueba según corresponda). No tocar recursos previos. 

**Reanudación corta:** leer este §18, §17 (IDs/contrato de mensajes), §15–16 (incidente YCloud), BACKLOG, CHECKPOINTS, DEC-WEB-013 y AGENTS/WORKFLOW. Verificar HEAD y estado de trabajo antes de modificar. Consultar respuesta de soporte si está disponible; no asumir que llegó. Abrir la sesión Cloudflare existente y mostrar Workers & Pages. Mantener producción y segundo equipo diferidos. No desarrollar chatbot completo sin G1.

**Cierre:** WEB-019 BLOCKED, WEB-019-SB READY para preparación, WEB-020/021 BLOCKED; WA-Q01 parcial, WA-Q02 FAIL parcial, WA-Q03–13 NOT_RUN. No nueva prueba API ni webhook en esta última sesión. Solo documentación, sin secretos/IDs/capturas ni datos de infraestructura previa. No acceso directo a paneles; evidencia de capturas del usuario. No npm, navegador local ni git diff --check local (NOT_RUN); playbooks globales locales inaccesibles. Se aplica protocolo versionado, revisión de consistencia/privacidad y diff remoto. Preview v0.3 y Forms intactos.

## 19. Receptor operativo y alcance mínimo — CP-WEB-021 (2026-12-12)

**Base canónica:** e22b34f, agent/initial-mvp. El usuario solicita conservar el avance antes de continuar y revisar riesgo de sobreingeniería. Esta sección sustituye el estado de reanudación de §18, no borra evidencia histórica. WEB-019-SB IN_PROGRESS. WEB-019 BLOCKED por WA-INC-001; G1 comercial no cerrado; WEB-020/021 BLOCKED. Sin migración o selección definitiva de proveedor.

### 19.1 Evidencia de hoy

| Control | Resultado | Evidencia y límites |
|---|---|---|
| Reanudación GitHub | PASS remoto | HEAD inicial e22b34f; sin PR abiertos; último despliegue Pages 48429461847, 328ad50 SUCCESS. Sin acceso a working tree ni playbooks globales locales. Búsqueda Gmail de soporte no encontró respuesta técnica a 131031; correo comercial no equivale a solución. |
| SB-04c.3 — plan e inventario | PASS visual | Workers & Pages inicialmente sin proyectos; subdominio workers.dev existente. Workers plans muestra Free Current plan, 0 USD/mes, 100.000 solicitudes/día, 10 ms CPU/solicitud, 50 subrequests. Observability muestra cuota 0,5 GB/día. No se verificó factura, consumo efectivo ni términos para producción. |
| Worker inicial | PASS visual | Usuario elige Create application → Start with Hello World, nombra fracxa-whatsapp-sandbox, deja Access desactivado y ejecuta Deploy. Ready y vista previa Hello World. Ajuste de secuencia: el panel exige desplegar stub antes de abrir editor; no conectaba WhatsApp ni contenía credenciales. |
| SB-04c.4 — código y fixtures | PASS sintético | JavaScript sin dependencias, HMAC SHA-256 sobre bytes originales, límite 64 KiB, ruta, método, evento v2, allowlist, extracción cerrada de IDs, logs mínimos. 17 tests Node.js PASS. Editor Cloudflare detectó TS2345 por ignoreBOM faltante; se añade ignoreBOM:false junto a fatal:true, 0 errores/advertencias visibles, /health OK. Reejecución de 17 tests corregidos en Node.js v22.16.0 PASS el 12/12. No confundir fixtures con payload real. |
| SB-04c.5 — despliegue | PASS | Usuario pulsa Deploy; versión activa nueva y /health OK en Preview. Configura tres variables Secret cifradas: KAPSO_WEBHOOK_SECRET, KAPSO_SANDBOX_ID, KAPSO_TEST_PHONE. Valores privados, no reproducir; secreto generado con CSPRNG de 32 bytes, hexadecimal, compartido solo con Kapso. Sin API key en Worker, sin D1/KV/colas. |
| Pruebas HTTP remotas | 7/7 PASS | PowerShell 5.1 contra endpoint real: GET /health 200; GET / 404; GET /webhooks/kapso 405; POST sin firma 401; POST sintético firmado válido 200; cuerpo alterado con firma anterior 401; remitente no permitido con firma recalculada 403. Reportadas por usuario. No acredita dedup, replay, coste ni cobertura exhaustiva. |
| Observability | PARCIAL | Logs ON, Persist logs ON, Traces/Issues OFF; usuario desmarca Include Invocation logs, captura muestra Unsaved changes y se instruye Deploy. Captura posterior de evento de otra versión muestra registro personalizado y metadatos técnicos. Persistencia del ajuste exacto por confirmar en Settings; no se afirma ausencia total de metadatos ni retención cero. |
| SB-04c.6 — webhook | PASS configuración | Kapso Default project, Integrate → Webhooks → WhatsApp → Sandbox WhatsApp: un endpoint Active, tipo Kapso, v2, Message received. Ruta /webhooks/kapso; mismo signing secret según instrucciones, sin revelar. URL completa se conserva solo en panel privado. |
| SB-04c.6 — texto real | PASS recepción | Mensaje de prueba 12:58 y dos mensajes adicionales de texto a 13:00 (hora local). Al principio No events found; Live muestra evento info a 13:01:00.095 GMT-6. Detalle: event=sandbox_received, kind=text, POST /webhooks/kapso. Según código, registro se emite tras verificación de firma/identidad. No aparece cuerpo de mensaje ni teléfono en log personalizado; sí metadatos de Cloudflare. Se acredita al menos un evento real, no recepción de todos ni dedup. HTTP 200 es salida prevista de ese camino; confirmar entrega 2xx del proveedor en Logs si está disponible. |
| SB-04c.6 — botón y lista reales | NOT_RUN | Envíos previos y selección Inbox ya PASS (§17), fixtures PASS; aún no se ha observado kind button_reply/list_reply con selection real en Worker. Próxima prueba única por tipo. |
| SB-04c.7 — costos, cierre, dedup | PARCIAL/NOT_RUN | Cuota Free observada, consumo/facturación no revisados. No estado durable ni replay protection; por ahora sin efectos comerciales ni respuestas. Tras cerrar transporte, desactivar webhook si no se continúa, no eliminar recursos automáticamente. |

### 19.2 Código preservado y reproducibilidad

Rama experimental `agent/web-019-wa-sandbox-receiver`, commit [ec7dc58](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e), desde e22b34f. Contiene únicamente `services/whatsapp-sandbox/worker.mjs`, `test.mjs` y `README.md`. Es copia funcional del código entregado en chat con la corrección de TextDecoder observada; no exportación exacta desde Cloudflare, formato puede diferir. Sin merge a rama canónica ni conexión GitHub–Cloudflare.

Comando de reproducción desde raíz de rama experimental: `node services/whatsapp-sandbox/test.mjs`. Node 22, fixtures ficticios, sin API key ni secretos reales. Se validan ruta/método, config ausente, firmas, cuerpo alterado, texto, remitente/contacto, evento/versión, batch, JSON, tamaño, selección de botón/lista y supresión de ID desconocido. 17 PASS, cuatro logs sanitizados. Los tests desconocen si Kapso entrega batch o BSUID sin teléfono en producción; implementación actual es deliberadamente específica al Sandbox de un contacto.

Endpoint de prueba en workers.dev de cuenta existente; consultar URL real en Cloudflare Overview y Kapso Webhooks, no copiar endpoint completo, ID cuenta, ID remitente, teléfono, IDs de mensajes/request/trace, capturas ni secretos al repo público. Rutas genéricas: GET /health, POST /webhooks/kapso. Código no envía mensajes ni accede a Google. No desplegar automáticamente desde GitHub. Referencias oficiales de contrato y plataforma conservadas en §18; no inferir que todo el contrato productivo queda validado.

### 19.3 Revisión de alcance — propuesta de simplificación

La prueba de transporte se justifica porque el motor de reglas necesita saber qué eligió el cliente sin depender de IA. No hace falta construir un sistema de mensajería genérico, ni seguir extendiendo el Sandbox una vez acreditados los tres tipos de entrada. El objetivo comercial sigue siendo recepción breve: motivo → tipo de proyecto → ubicación/descripción → aviso/transferencia a humano, con registro en base existente.

- **Ahora, estrictamente:** un botón y una lista reales; mantener Live en Observability, usar mensajes interactivos existentes si siguen habilitados. Pulsar Obtener información (ID motivo_informacion) y seleccionar Comercial (ID comercial); verificar event=sandbox_received, kind=button_reply/list_reply y selection exacto. Si mensajes anteriores no permiten selección, enviar uno nuevo de cada tipo, no repetir toda la batería. Verificar si Kapso Logs confirma 2xx y Settings conserva Invocation logs desactivado. Cerrar prueba de transporte y actualizar evidencia; no hace falta probar cada categoría real en esta etapa.
- **Después, antes de respuesta automática real:** revisar resolución de YCloud y control del número empresarial; decidir proveedor explícitamente. El motor mínimo necesita estado por conversación, dedup de eventos antes de efectos, pausa/transferencia humana y un control de apagado. Una sola persistencia pequeña si hace falta, no varias capas. La dedup/replay no se considera opcional cuando el bot envíe o cree registros; tampoco es motivo para ampliar el receptor pasivo hoy.
- **Diferir:** D1/KV/colas/Durable Objects como recursos hasta definir la mínima persistencia; CRM propio, dashboard, IA/LLM, RAG, campañas, conectores adicionales, multiagente, alta disponibilidad, automatización CI/CD de Cloudflare, dominios nuevos y optimización prematura. No abrir WEB-020/021 con este checkpoint. Si se desea maqueta de flujo antes de G1, requerir autorización separada, simulación local sin datos/efectos comerciales. No sustituir Forms ni abrir canal web sin gates correspondientes.
- **Salida alternativa simple a evaluar, no aprobada:** atención manual por WhatsApp Business como complemento del formulario, una vez autorizado el canal y actualizado aviso de privacidad/operación. Permitiría valor comercial sin automatización API si bloqueo se prolonga. No publicar ni modificar frontend en este checkpoint.

### 19.4 Handoff exacto

Mantener conexión empresarial YCloud y revisar respuesta técnica de soporte antes de rebind; no migrar línea. Abrir Cloudflare → Workers & Pages → fracxa-whatsapp-sandbox → Observability → Live. En WhatsApp personal abrir Kapso Sandbox; realizar únicamente las dos selecciones pendientes y comprobar campos sanitizados. Si no aparece registro, inspeccionar Kapso Logs y código HTTP antes de modificar receptor. No repetir las siete pruebas de seguridad salvo cambio de código/config que las afecte. No activar respuestas, no añadir nueva infraestructura. Si se interrumpe la sesión, considerar pausar el webhook experimental con aprobación del usuario; verificar estado al reanudar. No confundir estado Active del webhook con aprobación comercial.

**Cierre documental:** usuario operó paneles y compartió evidencias; acceso directo al Worker no disponible. Código de referencia corregido y tests preservados en rama separada; 17 PASS ejecutados en contenedor, siete remotos reportados por usuario. npm run check del sitio y git diff --check local del repo NOT_RUN (sin checkout de equipo, sin cambios frontend); revisión remota de paths, privacidad y consistencia. Playbooks globales locales inaccesibles. No costo efectivo verificado, no nuevas respuestas soporte acreditadas, no dedup persistente ni Coexistence de producción. No tocar infraestructura previa ni su advertencia de seguridad. No nuevos despliegues ni cambios de servicios realizados por esta actualización documental. Preview v0.3 y Forms sin cambios.

## 20. Cierre de transporte y adopción de Kapso — CP-WEB-022 (2026-12-12)

**DEC-WEB-014 aprobado.** WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. Sustituye instrucciones de reanudación §14–19, sin borrar evidencia. Kapso + Cloudflare seleccionado para continuar; no se afirma que número empresarial ya funcione con Kapso.

### 20.1 Evidencia de cierre funcional

12/12/2026: Cloudflare registra sandbox_received / button_reply / motivo_informacion y sandbox_received / list_reply / comercial tras selecciones reales. Kapso Logs confirma whatsapp.message.received / delivered, HTTP 200: Obtener información 13:19:56 y Comercial 13:21:15; tres textos previos 12:58:07, 13:00:22 y 13:01:00 (horas del panel). 3/3 modalidades reales y 2/2 nuevas selecciones con entrega PASS. 17 fixtures y 7 HTTP PASS heredados de CP-WEB-021, no reejecutados. Evidencia: registros y captura aportados por usuario, sin copiar identificadores privados.

| Control | Resultado | Evidencia |
|---|---|---|
| Texto real | PASS | kind text CP-WEB-021; tres HTTP 200 en Kapso |
| Botón real | PASS | button_reply, motivo_informacion; HTTP 200 |
| Lista real | PASS | list_reply, comercial; HTTP 200 |
| SB-04c.6 transporte | PASS | Tres modalidades reales; dos nuevas selecciones verificadas |
| SB-04c.7 operación | PARCIAL / NOT_RUN | Costos efectivos, Invocation logs y dedup/replay no acreditados |
| G1 empresarial Kapso | NOT_RUN / no aprobado | Número FRACXA no vinculado en piloto |

Código preservado en [ec7dc58](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e), rama agent/web-019-wa-sandbox-receiver, copia funcional no exportación exacta del panel. No modificar ni fusionar. No copiar logs completos, teléfonos, URLs privadas, IDs, secretos ni capturas al repo público.

### 20.2 Cambio de proveedor y alcance

WA-INC-001 CLOSED por decisión de abandonar YCloud; entrega FAIL 131031 permanece evidencia histórica, causa sin establecer. No continuar recuperación/soporte YCloud ni afirmar resolución de Meta. No acredita Coexistence FRACXA, eco humano, dedup/replay, costo efectivo ni persistencia de ajuste Invocation logs. No repetir pruebas funcionales ni añadir infraestructura. Preservar número y activos YCloud sin desconexión/rebind automático; no continuar diagnóstico ni soporte. Preparar G1 Kapso: titularidad, elegibilidad, vinculación/desvinculación oficial, entrega API y espejo en app, eco humano en dispositivos, seguridad, continuidad y costos; autorización específica antes de vincular o modificar activos. Presupuesto sin suscripciones adicionales durante piloto; confirmar costos y límites Kapso/Cloudflare antes de operar. Precios, contratos y QA específicos YCloud anteriores son históricos, no tarifas/contratos Kapso.

### 20.3 Contrato funcional de referencia

Google Forms aprobado CP-WEB-011/014 es referencia funcional: un proceso comercial, dos entradas, una base Sheets. Conservar nueve preguntas como referencia sin exigir todas por chat. Homologar siete categorías y servicios múltiples; comprobar opciones exactas del formulario vigente antes de implementar. Reutilizar lógica Apps Script/Gmail mediante interfaz privada a definir; escritura directa en Sheets no dispara activador Forms. Mantener 16 columnas A:P y revisar propuesta Q/R antes de cambiar. Datos mínimos, aviso, atención humana, motor propio de reglas sin IA; sin otro formulario ni CRM.

| Tipo de proyecto aprobado en Forms | ID en receptor |
|---|---|
| Industrial | industrial |
| Comercial | comercial |
| Residencial | residencial |
| Edificación | edificacion |
| Remodelación | remodelacion |
| Urbanización e infraestructura | urbanizacion |
| Otro | otro |

Motivos WhatsApp: motivo_cotizacion, motivo_informacion, motivo_asesor. Orden y número de preguntas a definir en WEB-020; maqueta no es contrato aprobado. No forzar correo, empresa ni datos redundantes. Servicios múltiples aunque lista WhatsApp sea de selección única. Validar catálogo, selección y aviso antes de implementar. Una oportunidad y aviso único, dedup y transferencia humana antes de efectos reales.

### 20.4 Handoff y gates vigentes

- WEB-019-SB: DONE solo transporte experimental. No repetir batería ni ampliar infraestructura. Costos/logs pendientes operativos.
- WEB-019: READY para preparar G1 Kapso; revisar requisitos oficiales y estado de línea, preservar activos y solicitar aprobación específica antes de ejecutar. G1 conserva criterios generales §7 (entrega, recepción, eco humano, seguridad, duplicación, titularidad, continuidad, costos). Sandbox no sustituye pruebas empresariales.
- WEB-020: BLOCKED hasta G1 PASS; recuperar formulario vigente y desarrollar incremento mínimo de reglas, estado, dedup, handoff y registro/aviso. WEB-021 BLOCKED hasta G2 y WEB-012/013, aprobación expresa.
- Preview v0.3, Forms y registros existentes intactos. Sin recursos nuevos, gastos, migración, cambios de código, servicios o publicación.

Validación documental remota; playbooks globales locales inaccesibles, npm/navegador/git diff --check local NOT_RUN. No reejecutar pruebas heredadas; resultados basados en evidencia aportada y preservada. Aplicar AGENTS.md y WORKFLOW.md versionados.

## 21. Transición empresarial y bloqueo de facturación — CP-WEB-023 (2026-12-12)

**Estado vigente.** WEB-019 BLOCKED por WA-INC-002 (Meta 3441091, facturación de socio anterior); G1 empresarial no aprobado. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED y WA-INC-001 (131031) cerrado sin resolución técnica; WEB-020/021 BLOCKED por gates. DEC-WEB-014 se mantiene. No se reabre YCloud como alternativa; solo salida administrativa. Sustituye handoff §20.4, sin borrar evidencia.

### 21.1 Evidencia de incorporación

Capturas del usuario 12/12/2026: WhatsApp Business muestra YCloud conectado como socio; Meta Business Suite muestra solo activos ajenos a FRACXA en la sesión actual, sin acceso administrativo acreditado al portafolio/WABA. Kapso Default project muestra 0/1 números propios y una sesión Sandbox. Set up number → Connect WhatsApp Business App (Coexistence) → Connect your app → Meta Embedded Signup. Tras aceptar condiciones de incorporación (incluida opción de compartir eventos para marketing, pendiente revisar/desactivar si procede), el asistente solicita número y muestra error 3441091 al introducir el número dedicado con MX +52: WABA facturada por otro socio. No se completó verificación SMS, QR, conexión ni migración.

| Control | Resultado |
|---|---|
| Socio anterior conectado en app | PASS visual: YCloud |
| Control administrativo WABA/portafolio | No acreditado; vista Meta de otros activos |
| Cupo Kapso | 0/1 número propio; Sandbox activo según captura |
| Modalidad Coexistence | Disponible; asistente abierto |
| Conexión número FRACXA | FAIL: Meta 3441091; no verificación/alta final |
| Reporte a Kapso | Enviado según aviso reportado; ticket/respuesta no acreditados |
| Solicitud liberación YCloud | SENT confirmado Gmail; liberación pendiente |

Kapso UI advierte: app activa con historial establecido, posibles restricciones temporales Meta de hasta 24 h (no garantía para 131031/3441091), sincronización inicial potencialmente incompleta a escala, 5 mensajes/s y mensaje desde la app al menos cada 14 días. Son condiciones mostradas, no pruebas de elegibilidad/capacidad real FRACXA.

### 21.2 Seguimiento de comunicaciones

Usuario pulsó Informar del error a Kapso; confirmó aviso emergente de envío, sin ticket/respuesta acreditados. Con autorización expresa se envió por Gmail el 12/12/2026 una respuesta al hilo anterior de soporte YCloud (asunto original: Coexistence QR onboarding — Business Portfolio access and error 131031), en inglés, solicitando revocar asignación de línea de crédito WABA, confirmar liberación y procedimiento de salida preservando número y app. Gmail devuelve SENT; no acredita recepción humana ni ejecución. Buscar el hilo en Enviados por asunto y proveedor; consultar Kapso por error 3441091. No publicar IDs privados de correo, sesión, cuenta, WABA, teléfono ni capturas. No seguir diagnóstico 131031 ni pedir recuperación YCloud.

### 21.3 Ruta de desbloqueo

Fuente oficial revisada 12/12/2026: [Migrate from YCloud](https://docs.kapso.ai/docs/migrate/from-ycloud), sección Coexistence; no aplicar pasos de eliminación del flujo API-only. Primero obtener confirmación de titularidad/autorización y verificar otros números, plantillas y activos de la WABA; la revocación de crédito afecta a toda la WABA. Si no hay control administrativo, solicitar aclaración a soporte. Tras confirmación de liberación y revisión de impactos, pedir aprobación específica para desconectar YCloud únicamente desde WhatsApp Business (Ajustes → Cuenta → Aplicaciones y servicios comerciales/Business Platform); no eliminar número ni WABA. La guía indica esperar unos diez minutos tras desconexión antes de repetir flujo Coexistence Kapso. No garantizar plazo ni resolución de restricciones Meta. La guía indica nueva WABA para Kapso en Coexistence; revisar titularidad, plantillas, facturación y permisos; no importar historial sin aprobación. Verificar recepción, respuesta API, eco humano, continuidad y costo según G1 antes de automatizar. Si persiste bloqueo, escalar con Kapso y no repetir intentos a ciegas.

### 21.4 Trabajo paralelo y recuperación

Trabajo paralelo propuesto, solo diseño documental: recuperar Google Forms vigente y homologar preguntas, tipos de proyecto, servicios múltiples, aviso de privacidad y campos mínimos con Sheets A:P; preparar borrador de flujo y criterios de handoff/dedup. No se autoriza implementar motor, cambiar código, configurar recursos ni enviar mensajes comerciales; WEB-020 sigue BLOCKED hasta G1 PASS. Simulación ejecutable requiere aprobación separada.

Al reanudar: leer §21 y DEC-WEB-014, comprobar HEAD y respuestas de soporte, mantener cierre Sandbox y no repetir pruebas. Si no hay respuesta, seguir solo diseño documental y preparar una consulta de seguimiento, sin afirmar liberación ni ticket abierto. No enviar nuevos correos sin autorización. Sin cambios adicionales a Cloudflare, Kapso Sandbox, YCloud, Meta, Google o frontend por la actualización documental; no se desconectó socio ni se eliminó cuenta, no se adquirió SIM ni plan. Preview v0.3 intacta. Costos efectivos, Invocation logs, dedup/replay y Coexistence empresarial pendientes. Revisión remota de consistencia, privacidad y diff; npm/navegador/git diff --check local NOT_RUN, playbooks globales locales inaccesibles. No reejecutar pruebas Sandbox.

### 21.5 Aclaraciones del asistente Kapso — seguimiento WA-INC-002

**Fecha:** 2026-12-12. Evidencia adicional aportada por el usuario: respuesta del asistente Kap dentro de Kapso tras consultar el intento fallido y preguntar por identidad del proveedor, acceso al portafolio, escalamiento, desconexión e historial. No equivale a intervención humana de soporte ni a confirmación de Meta/YCloud. Complementa §21.2–21.4 y precisa el handoff sin cambiar los gates ni el proveedor seleccionado. No se reejecutó onboarding.

| Aspecto | Respuesta del asistente / límite |
|---|---|
| Proveedor de crédito | Error 3441091 confirma facturación mediante otro socio, pero no su identidad. YCloud plausible por historial; ni 3441091 ni 131031 identifican al proveedor. |
| Portafolio anterior | Sin bypass soportado por Kapso para tomar control de la WABA anterior. Recuperar acceso mediante titular del portafolio o Meta; continuar solicitud de liberación a YCloud. |
| Nueva WABA | Coexistence crea nueva WABA bajo el portafolio seleccionado; no transfiere WABA anterior ni elimina una asociación de crédito persistente. Elegir portafolio bajo control administrativo legítimo. |
| Escalamiento | Kapso Support puede revisar y evaluar escalamiento a Meta, sin poder revocar directamente la asignación de YCloud. Posibilidad limitada si WABA no accesible o compartida. Entregar evidencia por canal privado autorizado, no en Git público. |
| Desconexión | Esperar confirmación de salida y revocación de crédito por YCloud; después, si aún figura conectado en app, desconectar únicamente socio con autorización antes de un solo reintento. No borrar cuenta/número/WABA. |
| Historial | Respaldar y exportar chats indispensables antes de emparejar. El asistente indica elección Share all chats / Don't share chats no modificable después; verificar pantalla y decidir explícitamente antes de aceptar. Importación concierne historial de app; no asumir transferencia de registros API de YCloud. No compartir chats sin aprobación. |

**Secuencia vigente:** revisar respuesta al correo enviado, confirmar titularidad e impacto de salida sobre activos, proteger conversaciones, confirmar revocación y offboarding, obtener aprobación específica para desconectar socio si permanece listado, esperar aproximadamente diez minutos según §21.3 y efectuar un único intento Coexistence. Si no hay respuesta o persiste el error, preparar consulta a Kapso Support con intentos de contacto y evidencia sanitizada para evaluar escalamiento, no insistir a ciegas. No crear portafolio/WABA para evadir bloqueo. La opción de compartir historial queda pendiente de decisión del usuario. No se ha confirmado quién factura, ni liberación, ni respuesta humana, ni control administrativo. WA-INC-002 abierto; WA-INC-001 cerrado; Sandbox PASS. Trabajo paralelo únicamente diseño documental Forms, sin implementación antes de G1.

Registro complementario CP-WEB-023, plan v1.8 sin cambio de alcance. Solo documentación remota; sin nuevos correos, cambios de infraestructura, código, permisos o despliegues. Pruebas locales y playbooks globales NOT_RUN/no accesibles.

## 22. Control de activos Meta y vinculación parcial Kapso — CP-WEB-024 (2026-12-12)

**Estado histórico al CP-WEB-024 (sustituido por §23).** WEB-019 BLOCKED por WA-INC-003 (Meta 3441112, emparejamiento/finalización Coexistence); G1 no aprobado. WA-INC-002 (3441091) MITIGATED en el último intento, revocación de crédito anterior no acreditada. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. DEC-WEB-014 permanece. Sustituye el handoff §21.3–21.5 como instrucciones operativas, no borra antecedentes. El error 3441091 se superó en el nuevo intento; no afirmar liberación formal. Se introduce WA-INC-003 para separar fallo de emparejamiento/finalización del conflicto de facturación.

### 22.1 Cronología y alternativas

Usuario informa línea adquirida recientemente, sin conversaciones importantes ni automatizaciones comerciales dependientes de YCloud. Alternativa A: solicitud de salida/revocación enviada en CP-WEB-023, sin confirmación. Alternativa B: usuario desconectó YCloud desde WhatsApp Business; una nueva sesión Meta volvió a mostrar 3441091 y segundo reporte a Kapso confirmado visualmente. B FAIL como solución de facturación. Alternativa C: usuario registró temporalmente el número FRACXA como segunda cuenta en WhatsApp Messenger, sin sustituir cuenta personal, luego reabrió y registró el mismo número en WhatsApp Business, recuperó chats y reconfiguró perfil. Meta reconoció el perfil empresarial y permitió superar paso 3441091 en nueva sesión, seleccionar crear portafolio, introducir datos y llegar al QR. C PASS parcial; no prueba revocación antigua ni elegibilidad definitiva. El procedimiento se apartó del orden recomendado por Kapso (liberación antes de desconexión); se conserva como resultado observado, no receta general ni acción a repetir.

En el flujo Meta Embedded Signup, etapa de importación de contactos/historial, se mostró error 3441112 (no se pudo conectar con WhatsApp Business, obtener código nuevo). App mostró transitoriamente 'Te conectaste a Kapso' y 'Finaliza la configuración en Kapso'; después la pantalla de aplicaciones y servicios comerciales no mostró socio conectado. No se confirma si el emparejamiento se revirtió, expiró o quedó incompleto en backend; no consta elección de compartir historial ni finalización. Kapso Phone numbers continúa 0/1 números propios, 0 cuentas WhatsApp, 0 Meta apps, Sandbox con una sesión activa según captura. No inferir causa raíz, token, permisos, webhook, facturación o restricción a partir de este síntoma.

### 22.2 Auditoría de activos

Capturas Meta del 12/12/2026: portafolio Fracxa Ingeniería Civil visible y acceso total del usuario; activo WhatsApp visible, una persona asignada con acceso total; número empresarial correcto con estado Conectado, calidad Unavailable, límite mostrado 250 clientes/24 h (no throughput ni capacidad probada). Socios 0 y botón Asignar socio deshabilitado; Linked WhatsApp accounts sin asociaciones visibles (no requisito por sí mismo). Facturación → cuentas de mensajes: sin método de pago, saldo 0,00; líneas de crédito sin asignaciones visibles y aviso de permisos de edición financiera insuficientes. No confundir esta vista nueva con la WABA anterior ni confirmar ausencia global de crédito. Identificación automática de eventos desactivada en pantalla; no equivale a verificar todos los ajustes de marketing. Estado de cuenta/propiedad legal, permisos API de Kapso, elegibilidad, sincronización, entrega manual/API bidireccional y costo real no verificados.

| Control | Resultado |
|---|---|
| Portafolio Meta FRACXA visible y acceso total | PASS visual |
| Activo WhatsApp, usuario con acceso total | PASS visual |
| Número Conectado en Meta | PASS visual, no API |
| WA-INC-002 3441091 | MITIGATED en último intento; revocación sin confirmar |
| Emparejamiento QR / WA-INC-003 3441112 | FAIL finalización; confirmación transitoria app |
| Kapso número propio | 0/1, no conectado en panel |
| Socios / cuentas vinculadas | 0 / ninguna visible |
| Facturación nueva | Sin método, saldo cero, sin crédito visible; permisos financieros insuficientes |
| Historial local | Recuperado según usuario; importación a Kapso no acreditada |
| Mensajería empresarial API, eco, dedup, costos | NOT_RUN / pendientes G1 |
| Sandbox | PASS heredado CP-WEB-022; sesión visible, no reejecutado |

### 22.3 Comunicaciones y seguimiento

Con autorización expresa del usuario, se envió correo en inglés a dev@kap.so, canal oficial confirmado en https://kapso.com/contact, asunto 'FRACXA — Coexistence onboarding incomplete after QR pairing (Meta error 3441112)'. Gmail confirmó SENT el 12/12/2026. Describe A/B/C, error QR y asociación temporal, auditoría Meta y Sandbox; solicita revisar sesión fallida, estado y causa, recuperar/reanudar incorporación, usar portafolio existente, preservar cuenta/número/activos y aclarar si requiere intervención Kapso/Meta y si crédito anterior sigue relevante. Se facilitó sufijo del número y ventana aproximada de fallo 14:15–14:18 Monterrey (20:15–20:18 UTC) solo por correo; se ofrecieron IDs/capturas/recording por canal privado si necesarios, no se enviaron adjuntos ni IDs completos. No se autorizaron cambios de activos por soporte. Búsqueda Gmail previa no encontró respuesta técnica a solicitud YCloud ni respuesta humana Kapso; no equivale a recepción, ticket abierto ni escalamiento. No se mandó nuevo correo a YCloud. Mantener solicitud de revocación en seguimiento para confirmar cierre administrativo.

### 22.4 Handoff operativo

Primero conservar portafolio y activo WhatsApp visibles, número y cuenta personal; comprobar que la mensajería manual sigue operativa sin modificar configuración. No reiniciar registro, repetir transferencia Messenger, desconectar/eliminar WABA, asignar socio manualmente, cambiar permisos financieros, añadir pago, crear otro portafolio/WABA ni generar nuevos QR mientras se aclara la sesión. Revisar respuestas Kapso/YCloud; si Kapso requiere evidencia, obtener ID de sesión y activos exactos en canal privado con autorización, no publicar QR/IDs/teléfono. Pedir a Kapso confirmación del estado backend, recuperación o reintento guiado usando portafolio existente (puede crear nueva WABA según flujo, no autorizar duplicación innecesaria), intervención/escalamiento Meta y facturación. Solo con instrucción específica y visto bueno ejecutar recuperación; si pide QR nuevo, comprobar estado actual y realizar un intento controlado. No garantizar respuesta ni plazo. Antes de G1 PASS comprobar número propio en Kapso, app y API bidireccionales, sincronización/eco humano, titularidad y permisos, seguridad, dedup, costos y continuidad; luego preparar receptor empresarial separado/ajuste autorizado sin afectar Sandbox. Google Forms es referencia: en paralelo únicamente diseño documental, pendiente aprobación de implementación WEB-020 tras G1. WEB-021 tras G2 y WEB-012/013.

Fuente vigente de recuperación: [Kapso Coexistence troubleshooting](https://docs.kapso.ai/docs/how-to/whatsapp/coexistence-troubleshooting) (consultada 12/12/2026): no borrar WABA ni cuenta como rutina; escalar tras intento fallido. La guía no identifica causa específica de 3441112 en este caso. Las rutas alternativas B/C se documentan como intervenciones históricas con resultado observado, no como procedimiento oficial garantizado para Kapso.

Actualización exclusivamente documental remota; no se reejecutaron pruebas Sandbox, no se tocaron código, frontend, servicios, permisos o despliegues por este commit. Las intervenciones móviles/Meta anteriores fueron realizadas por usuario, evidencias de capturas y confirmaciones; no son operaciones ejecutadas por agente. npm, navegador y git diff --check local NOT_RUN, playbooks globales locales inaccesibles. Sin secretos, números completos, identificadores de activos/sesión/Gmail ni capturas en repo público. Preview v0.3 conservada; v0.4 objetivo. Rama experimental ec7dc58 intacta.

## 23. Incorporación empresarial confirmada — CP-WEB-025 (2026-12-12)

**Estado histórico al CP-WEB-025 (sustituido por §24).** WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. DEC-WEB-014 permanece. Sustituye las instrucciones operativas de §22.4; mantiene historia, evidencia y restricciones. Etiqueta RESOLVED se refiere al síntoma de incorporación en último intento, no a diagnóstico causal ni cierre G1.

### 23.1 Respuesta de soporte y autorización

Gmail verificado: correo enviado a dev@kap.so a las 14:27:25 Monterrey (20:27:25 UTC) y respuesta desde support@kap.so a las 14:30:59 (20:30:59 UTC), 3 min 34 s después. Kapso explicó que 3441112 identifica fallo de emparejamiento, no su causa ni recepción de autorización; no podía confirmar recuperación sin identificadores. Indicó un reintento nuevo por Kapso, QR fresco si lo requiere el flujo, mantener navegador abierto y grabar teléfono; elegir portafolio FRACXA existente, no seleccionar ni eliminar WABA parcial; Coexistence puede crear WABA de un número. No habían cambiado activos ni presentado caso Meta. Si se repitiera, pidió evidencia completa (grabación, hora/zona, número, proyecto, sesión, portafolio/WABA, perfil/rol y enlace de alta) para evaluar escalamiento por número. No se verifica si la respuesta fue humana o automatizada. No se ha enviado seguimiento ni evidencia en este checkpoint; no escalar automáticamente dado éxito observado. Solicitud YCloud anterior sigue sin confirmación en la evidencia disponible.

### 23.2 Secuencia de recuperación observada

Usuario autorizó y ejecutó un único reintento controlado desde Kapso; capturas del 12/12/2026, aproximadamente 14:36–14:42 Monterrey (20:36–20:42 UTC). Meta Embedded Signup reconoció el número existente con etiqueta Registrado; confirmó perfil empresarial, seleccionó automáticamente portafolio FRACXA existente, mostró cuenta WhatsApp y zona America/Mexico City (UTC−06:00), solicitó acceso continuo a empresa y cuenta (administración WhatsApp, conversaciones y registro de eventos). Usuario avanzó y confirmó; misma sesión visible en pantallas sucesivas. Meta mostró 'Tu cuenta está conectada a Kapso' y 'Assets successfully created' para cuenta de mensajes. No se observó otra pantalla de QR en la secuencia aportada ni reaparecieron 3441091/3441112; no afirmar que se escaneó QR nuevo, se importó historial, se grabó el flujo completo o se recuperó la sesión anterior. El usuario continuó a configuración de función y volvió a Kapso. No repetir transferencia Messenger, alta, desvinculación o eliminación de activos. No inferir causa raíz del fallo anterior a partir de este éxito.

### 23.3 Evidencia de configuración

Meta Administrador de WhatsApp → Guía de configuración: integración Kapso, cuenta conectada, número vinculado y cuenta activa (3 de 7 tareas completadas); 0 de 250 conversaciones iniciadas por empresa según vista. Meta informó que revisaría cumplimiento y contactaría en 24 h si detectaba problema; no equivale a verificación de empresa ni garantía de aprobación. QR de consejos/actualizaciones en guía no es prueba de Coexistence. Kapso mostró toast 'WhatsApp Business App connected successfully!', después 'Phone number connected', y Phone numbers 1/1, WhatsApp accounts 1, Meta apps 0; fila FRACXA con Phone Number ID y WABA ID asignados. El WABA ID mostrado en Kapso coincide con el ID de la cuenta de mensajes observado antes en Meta (comparación visual privada; no acredita relación con WABA YCloud ni creación de otro activo). Sandbox visible, una sesión activa. Health check Issues y Status Payment issue. Usuario confirmó posteriormente que Kapso aparece conectado en WhatsApp Business → Ajustes → Cuenta → Aplicaciones y servicios comerciales; evidencia declarada por usuario, no captura de este último paso ni validación de persistencia a largo plazo. No se han enviado mensajes de prueba empresariales, comprobado webhook empresarial ni conectado segundo dispositivo en CP-WEB-025.

| Control | Resultado al CP-WEB-025 |
|---|---|
| Portafolio/activo con acceso total | PASS visual previo; portafolio reutilizado |
| Autorización y finalización Meta | PASS visual |
| Kapso número propio y cuenta WhatsApp | PASS visual: 1/1 y 1 |
| Kapso en app WhatsApp Business | PASS según comprobación declarada por usuario |
| WABA/Phone Number ID | Presentes; WABA coincide con cuenta de mensajes Meta previa |
| WA-INC-003 3441112 | RESOLVED operativo; causa raíz no identificada |
| WA-INC-002 3441091 | MITIGATED; liberación anterior no acreditada |
| Facturación | Payment issue / health Issues; método efectivo no acreditado |
| WA-Q01 | PARCIAL; incorporación PASS, continuidad, costo y controles pendientes |
| WA-Q02/03/04/11 empresarial Kapso | NOT_RUN |
| Sandbox | PASS heredado CP-WEB-022; sesión visible, no reejecutado |
| G1 empresarial | Pendiente; no GO para WEB-020 |

### 23.4 Facturación y alcance

Tras éxito de incorporación, Kapso ofreció Use Kapso credits (intermediación de pago) y Pay Meta directly (método en Meta). Se recomendó facturación directa para reducir dependencia financiera por experiencia 3441091; usuario avanzó a pantalla final sin evidencia de tarjeta, saldo o cargo y sin confirmación independiente de configuración efectiva de modalidad. Mantener facturación directa como preferencia propuesta, no declararla operativa ni irrevocable. No autorizar crédito Kapso, tarjeta, recarga, upgrade ni gasto; Meta alerta falta de método válido; Kapso advierte algunos mensajes iniciados por empresa podrían no entregarse. No asumir que mensajes de servicio quedan garantizados o gratuitos por este estado. Validar recepción y respuesta de conversación iniciada por contacto de prueba; revisar códigos de error/entrega y uso/costos reales. Si el pago impide responder, detener pruebas y revisar condiciones oficiales, tarifas México, permisos financieros y opciones con usuario antes de decisión. El aviso actual no se equipara con WA-INC-002. No asumir límites, precio, condiciones de cambio de modalidad o ausencia de costos sin evidencia.

### 23.5 Próximo paso y gates

Siguiente prueba mínima (pendiente de ejecutar): desde WhatsApp personal/contacto controlado enviar texto sintético único al número empresarial, observar recepción en app FRACXA y Kapso Inbox, luego responder desde Inbox en la conversación iniciada por el contacto y verificar llegada real al teléfono de prueba y reflejo en app FRACXA. No usar plantilla, botón Send a test message para iniciar conversación, ni mensajes a clientes reales; capturar hora/estado/errores sin PII y comprobar que no dispara flujos o webhooks comerciales. Si falla, detener y diagnosticar sin repetir alta ni configurar pagos automáticamente. Después probar respuesta humana desde app, eco y sincronización (incluido equipo vinculado según DEC-WEB-012 antes del cierre definitivo G1), notificaciones y continuidad. Inspeccionar alcance/allowlist de webhook actual antes de habilitar cualquier receptor empresarial; mantener Sandbox aislado, no cambiar Worker ni secretos hasta autorización. Tras aprobación específica, validar API empresarial y webhook firmado, rechazo firma inválida/replay, dedup y no duplicación de efectos, controles TEST/OFF, titularidad/permisos, continuidad y costo observado. WA-Q01 PARCIAL (incorporación PASS, costo/continuidad pendientes); WA-Q02/03/04/11 empresariales NOT_RUN para Kapso, no trasladar PASS Sandbox ni pruebas YCloud. G1 exige todos los controles §7, aprobación expresa; WEB-020 solo después (diseño documental Forms en paralelo permitido); WEB-021 tras G2 y WEB-012/013. No publicar CTA ni captar datos reales.

Checkpoint documental remoto en rama canónica agent/initial-mvp desde 327d5bd; rama experimental ec7dc58 sin cambios. Preview v0.3 permanece última referencia publicada (328ad50), Preview v0.4 objetivo. Sin correos nuevos, código, permisos, cambios de infraestructura, pagos o despliegue por el agente. Evidencias de capturas y declaración del usuario, correo de soporte leído en Gmail; no acceso directo a paneles ni al teléfono. No publicar número completo, IDs, QR, credenciales, emails personales, grabaciones o capturas. Preservar evidencia original en canal privado; grabación no confirmada. npm/build/browser/git diff --check local NOT_RUN; playbooks globales locales inaccesibles; protocolo versionado aplicado. Revisión remota de alcance, privacidad, consistencia y enlaces del nuevo checkpoint.

## 24. Validación parcial y bloqueo de envío — CP-WEB-026 (2026-12-12)

**Estado histórico al CP-WEB-026 (sustituido por §25).** WEB-019 BLOCKED por WA-INC-004 (fallo de envío empresarial Business Account locked en Kapso; código numérico por confirmar); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. WA-INC-003 RESOLVED operativo para incorporación, WA-INC-002 MITIGATED sin revocación anterior acreditada, WA-INC-001 (131031 YCloud) archivado sin resolución causal; WEB-019-SB DONE/PASS, WEB-019-YC CLOSED; WEB-020/021 BLOCKED por gates. Se introduce WA-INC-004 para distinguir fallo funcional actual en Kapso de incidente histórico YCloud y de incorporación resuelta. No implica nueva sanción demostrada. Sustituye instrucciones §23.5; preserva DEC-WEB-014.

### 24.1 Prueba funcional y evidencia

Pruebas del 12/12/2026, hora Monterrey UTC−06:00: 14:44 mensaje saliente de prueba visible en conversación empresarial de Inbox con doble marca azul (origen exacto no acreditado por captura); 14:47 mensaje entrante de contacto controlado visible en Inbox, separado del Sandbox. Propiedad de contacto synced_from_business_app=true y synced_at visible: evidencia de sincronización de contacto, no de todos los mensajes ni evento echo. 14:48 respuesta de texto desde Kapso Inbox, dentro de la conversación iniciada por contacto un minuto antes, falla con 'Business Account locked / Business account has been locked'. No consta código numérico, detalle crudo, trace ID ni mensaje entregado al destinatario. Similar al antecedente YCloud 131031, sin afirmar mismo código o causa. No se ejecutó código propio ni receptor Cloudflare en esta prueba; no demuestra envío API directo por nuestro código. No repetir envío hasta diagnóstico. No consta verificación independiente en teléfono del mensaje entrante o eco saliente de esta prueba; la conexión app sí fue confirmada en CP-WEB-025.

### 24.2 Health y auditoría Meta

Kapso Overview (aprox. 14:50): Coexistence, Meta message fees Paid directly to Meta (modalidad confirmada por interfaz, no método válido), Meta business verification Not verified, inbound On, calls Off, username Not set, webhooks propios 0, billing needs attention, un check failing WhatsApp account. Health inicial visto a las 18:00 (Checked 3h ago), actualizado con Run check aprox. 18:02 (Checked just now): connection CONNECTED; access token y scopes public_profile, whatsapp_business_management, whatsapp_business_messaging; phone number access PASS, quality UNKNOWN; verificación y suscripción webhook Kapso PASS (interno Meta–Kapso, no nuestro Worker); Application AVAILABLE; Phone Number LIMITED por nombre visible pendiente de aprobación; WABA LIMITED por facturación. Estado global y BUSINESS del portafolio no visibles en capturas; no afirmar ausencia de nodos BLOCKED. El diagnóstico no cambió en controles visibles tras refrescar. Meta WhatsApp Manager muestra aviso de método válido faltante, 3/7 tareas, 0/250 conversaciones iniciadas, cuenta visible, número/ID coinciden visualmente con Kapso, calidad sin datos. Insights seleccionado hasta 11/12 no cubre pruebas del 12/12; cero métricas no prueban ausencia de recepción. Nombre mostrado 'Fracxa Ingeniera Civil' distinto de marca 'Fracxa Ingeniería Civil'; no modificar hasta diagnóstico. Meta Business Support Home del portafolio correcto, aprox. 18:10–18:11: 0 páginas, sin cuentas publicitarias visibles, un origen de datos sin incidencias mostradas, Cuentas de mensajes (0), mensaje de que no hay cuentas o no se tiene acceso. Contraste con acceso total previo y WABA visible en Manager/Settings; no demuestra sanción ni la descarta, ni permite apelar desde esa vista.

| Control | Resultado |
|---|---|
| Incorporación Coexistence | PASS heredado CP-WEB-025 |
| Entrada empresarial Inbox | PASS visual |
| Sincronización contacto Business App | PASS visual de propiedad; echo no probado |
| Respuesta empresarial Inbox | FAIL Business Account locked |
| Código numérico/trace/causa | Pendientes |
| Token/acceso/webhook interno Kapso | PASS según Health |
| Número / WABA / app | LIMITED / LIMITED / AVAILABLE |
| Estado global / BUSINESS | No visible |
| Facturación directa Meta | Confirmada modalidad; método válido pendiente |
| Verificación empresarial | Not verified |
| Webhook propio empresarial y API propia | NOT_RUN / 0 webhooks configurados |
| Support Home | 0 cuentas mensajes; no revisión visible |
| G1 | NO-GO temporal |

### 24.3 Diagnóstico y fuentes

Fuentes revisadas 12/12/2026: [Meta error codes](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/error-codes) exige code y details y distingue errores síncronos/asíncronos; solicitar payload del fallo, estado de entrega y trace ID si disponible. [Meta Health Status](https://developers.facebook.com/documentation/business-messaging/whatsapp/support/health-status) diferencia AVAILABLE, LIMITED y BLOCKED por entidad, incluyendo BUSINESS y estado global; LIMITADO no equivale a prohibición total. Solicitar diagnóstico completo por número/WABA/portafolio/app. [Kapso account restrictions](https://docs.kapso.ai/docs/how-to/whatsapp/account-restrictions) explica que 131031/141008 sin aviso visible puede ser bloqueo técnico; soporte puede abrir caso técnico Meta, no apelar sanciones por titular. Si sanción, revisión del administrador o canal WhatsApp Support para Coexistence según guía; no eludir restricciones mediante otro número/proveedor. Hipótesis: restricción técnica, integridad/eligibilidad, facturación u otra condición Meta; no hay causa acreditada. Nombre no aprobado y facturación son limitaciones reales, no atribuir causalidad. No usar tarjeta, verificación, cambio de nombre o nuevo proveedor como experimento. Si soporte confirma requisito, evaluar documentos reales, costo, permiso financiero y autorización; no declarar formalización legal.

### 24.4 Comunicaciones

Seguimiento enviado en el hilo existente a support@kap.so con autorización del usuario; Gmail SENT verificado el 12/12/2026 a las 18:12:20 Monterrey (13/12 00:12:20 UTC). Comunica incorporación exitosa y recepción, error Business Account locked y antecedente YCloud 131031, Health actualizado y discrepancia Support Home, solicita código subyacente, diagnóstico técnico/facturación/política, escalamiento Meta si procede y confirmación de requisitos de pago/verificación. Sin adjuntos ni identificadores completos. Hilo leído al actualizar: aún sin respuesta al seguimiento, sin ticket/escalamiento Meta acreditado; búsqueda Gmail no halló confirmación YCloud. No enviar duplicados. Evidencia privada disponible si soporte la pide: hora/zona, proyecto, WABA/número/portafolio, sesión y capturas; recuperar logs del mensaje ya fallido en modo lectura si están disponibles, no repetir envío, excluir tokens/PII del repo. Si se recibe respuesta, registrar literal pertinente y acción autorizada.

### 24.5 Viabilidad y alternativas

Evaluación de viabilidad solicitada por usuario: distinguir viabilidad del producto de la automatización. Preview v0.3, Google Forms→Apps Script→Sheets/Gmail funcionales según pruebas previas; WhatsApp Business puede ser canal manual condicionado a prueba manual bidireccional y autorización de publicación/privacidad. La automatización propia de reglas es técnicamente plausible (Sandbox texto/botón/lista y transporte firmado PASS), pero NO-GO operativo con número actual mientras salida falla; sin garantía de desbloqueo ni fecha. No abrir WEB-020 ni construir backend comercial para compensar fallo de plataforma. Opciones PROPOSED, no aprobadas: A) conservar integración y esperar diagnóstico Kapso, resolver requisito confirmado y validar G1 mínimo; B) MVP comercial simplificado Forms + atención manual por WhatsApp, opcional enlace con texto prellenado a aprobar y validar bajo WEB-012/013 y gate específico, no chatbot/API ni promesa de sincronización comercial; C) si WhatsApp manual tampoco es fiable, mantener Forms como única entrada y posponer WhatsApp. No contratar otra API ni comprar SIM para eludir restricción; evaluar nueva arquitectura/número solo si causa resuelta, elegibilidad y autorización explícitas. No es necesario esperar a chatbot para diseñar/validar propuesta comercial, pero no publicar sin gates correspondientes. Costos: [Kapso pricing](https://kapso.com/pricing) muestra 2,000 mensajes gratuitos del plan, tarifas Meta separadas según categoría/país; [guía Kapso](https://kapso.com/guides/whatsapp-pricing/how-pricing-works/what-meta-charges-for) describe franquicia mensual de 1,000 respuestas de servicio desde 01/10/2026. No equivalen a garantía de servicio gratuito ni cuota del proyecto verificada; medir cargos y límites en cuenta real, tiempo humano/mantenimiento, privacidad y beneficio antes de invertir. No plan de pago aprobado.

| Alternativa | Estado | Condición |
|---|---|---|
| A. Chatbot Kapso + Cloudflare | BLOCKED | Diagnóstico y G1 PASS, después G2/G3 |
| B. Forms + WhatsApp manual | PROPOSED | Prueba manual, responsable de atención, privacidad y aprobación específica |
| C. Forms como única entrada | Base funcional existente | Mantener y validar gates de publicación; no depender de API |
| Cambiar proveedor/número | No recomendado ahora | No eludir restricción; causa y elegibilidad primero |

### 24.6 Handoff y decisión de continuidad

Ruta propuesta de decisión (no compromiso ni plazo proveedor): revisión única lunes 14/12/2026 y corte de evaluación miércoles 16/12/2026 si usuario lo aprueba; no bloquear lanzamiento del MVP Forms por espera indefinida. Si soporte confirma solución específica y usuario aprueba, aplicar solo esa acción, actualizar Health y hacer una prueba entrante + respuesta de texto con contacto controlado y confirmar entrega; si falla, volver a soporte con evidencia, no bucle de reintentos. Si no hay solución verificable al corte, pausar automatización y valorar opción manual/Forms con usuario; mantener activos y evidencia, no desconectar por defecto. Para G1 GO: salida real entregada, recepción y espejo en app, API/webhook empresarial autenticado con allowlist y TEST/OFF, firma/replay/dedup, eco humano y segundo dispositivo, continuidad, permisos y costos aceptables. WA-Q01 PARCIAL, WA-Q02 FAIL parcial (Inbox entrante PASS, salida FAIL, webhook/nuestro API NOT_RUN), WA-Q03/04/11 empresariales NOT_RUN, G2/G3 NOT_RUN. No duplicar Sandbox ni alterar Worker. G1 no aprobado; no WEB-020/021. Mantener diseño documental únicamente y decisión de alcance pendiente de usuario.

Documentación remota desde 658ab18, rama canónica agent/initial-mvp. No se realizaron nuevos envíos, pagos, cambios de código/configuración ni despliegue durante este checkpoint; el correo fue enviado en turno anterior y verificado. Evidencias de capturas del usuario y Gmail, no acceso directo a paneles ni logs crudos. Playbooks globales locales inaccesibles, npm/build/browser/git diff --check local NOT_RUN; revisión remota documental y privacidad. No publicar números, IDs, capturas, credenciales, correos personales, trace IDs ni logs. Sandbox ec7dc58 y Preview v0.3 (328ad50) preservados.

## 25. Escalamiento y estrategia de integración comercial — CP-WEB-027 (2026-12-12)

### 25.1 Evidencia de soporte (12/12/2026, hora Monterrey UTC−06:00)

- 18:15:28: Kapso asocia el texto a 131031 y pide identificadores y evidencia para confirmar el registro de envío; facturación/nombre pendiente no prueban causalidad. Indica vía técnica si no hay aviso de enforcement; si existe, titular debe contactar soporte WhatsApp. No había presentado caso.
- 18:20:12: respuesta autorizada enviada por Gmail, con identificadores empresariales solicitados, hora de fallo y captura recortada sin datos del contacto. Solicita localizar registro, diagnóstico y escalamiento, preservar activos. No se dispone de message ID ni payload crudo.
- Aproximadamente 18:22: usuario abre consulta desde app WhatsApp Business. Dos respuestas automatizadas remiten al proveedor; no ofrecen revisión humana ni confirman/descartan sanción. Referencia de app registrada en evidencia privada, distinta de Meta Direct Support.
- 18:25:35: seguimiento autorizado enviado con referencia de WhatsApp y solicitud de escalamiento. Ambos envíos Gmail SENT.
- 18:26:45: Kapso incorpora referencia de app a solicitud técnica existente; petición interna de presentar caso por número sigue abierta, sin caso Direct Support presentado ni ID.
- 18:27:21: Kapso confirma en su registro el error Meta 131031 a las 14:48:12, ~un minuto después del entrante. Declara evidencia suficiente y que nada más requiere del usuario por ahora. Pedirá a Meta identificar causa y remedio para la conexión Coexistence existente cuando presente el caso. No hay garantía de solución.
- Hilo Gmail releído durante CP-WEB-027: última respuesta sigue siendo 18:27:21; no se acredita presentación posterior ni intervención de Meta. Esto actualiza el código pendiente de CP-WEB-026, no resuelve WA-INC-004. El antecedente YCloud es el mismo código, no prueba de misma causa raíz. Evidencia privada conservada en Gmail/capturas; no copiar referencias de caso, números, IDs de activos, emails personales, tokens ni archivos de soporte al Git público.

### 25.2 Evaluación de riesgo y continuidad

La investigación discutida con el usuario identificó reportes de 131031 incluso con cuentas nuevas, verificadas o recepción operativa. Ejemplos orientativos de terceros: [n8n Community](https://community.n8n.io/t/whatsap-cloud-api-test-message-failing-with-error-131031-bussiness-account-locked/297595), [Microsoft Q&A](https://learn.microsoft.com/en-us/answers/questions/5983698/azure-communication-services-whatsapp-message-fail), [guía Wassenger](https://console.wassenger.com/help/waba-account-locked). Son testimonios/diagnóstico de terceros, no estadísticas ni confirmación de la causa FRACXA; enlaces de la investigación anterior, no reverificados en este checkpoint. Referencias técnicas de §24 siguen aplicando. Riesgo de dependencia Meta existe tanto en API como en app; no hay tasa de recurrencia ni garantía de recuperación acreditada. No confundir Health limitado por nombre/facturación con causa del 131031. No repetir altas, cambiar proveedor, comprar SIM ni pagar para experimentar; no eludir restricciones.

### 25.3 DEC-WEB-015 — integración preferente y contingencia

**APPROVED — dirección estratégica, no implementación:** el usuario confirma el 12/12/2026 intentar la resolución del bloqueo con Meta vía Kapso para conservar la API oficial como canal preferente de conexión con una futura base propia de clientes/CRM. Si no resulta viable, usar WhatsApp Business nativo y registrar solicitudes manualmente, previa validación bidireccional y autorización de operación; si tampoco funciona, mantener Forms/correo. El CRM es independiente del chatbot y de Meta; no se aprueba proveedor de base de datos, backend, nueva interfaz, migración, alta, pago o lanzamiento. Se mantienen DEC-WEB-011/012/014 en su alcance original, salvo la prioridad/contingencia aquí acordada; no ampliar el MVP a CRM.

| Escenario | Arquitectura y límites | Condición |
|---|---|---|
| A preferente | WhatsApp Business + Kapso Coexistence → API/webhooks autorizados → adaptador propio → datos comerciales comunes. Atención humana y eventual bot de reglas; el bot no es requisito del CRM. | Diagnóstico, solución autorizada, G1 PASS; G2/G3 según alcance. |
| B contingencia | WhatsApp Business nativo, atención humana, respuestas rápidas/etiquetas si proceden, registro manual en Sheets/futuro CRM. Web y Forms conservados. No prometer sincronización automática sin API. | Si A no viable; validar app bidireccional, política/privacidad, responsable y aprobación de publicación. |
| C mínimo independiente | Google Forms → Apps Script → Sheets/Gmail. Sin WhatsApp si tampoco es fiable/permitido. | Gates WEB-012/013 y autorización de operación general. |

Arquitectura conceptual futura (no implementada): canales web/Formulario, WhatsApp y correo → adaptadores desacoplados → base de clientes, contactos, oportunidades y comunicaciones → CRM propio, seguimiento/cotizaciones/proyectos según fases futuras. El repositorio público no es base de datos de clientes. Sheets actual es registro preliminar, no CRM. Migración relacional, permisos/roles, minimización, consentimiento/aviso, deduplicación, retención y respaldo requieren diseño y aprobación separados. No cambiar A:P ni Forms; Q/R siguen propuesta. Si API falla, desactivar automatización, no reintentos repetitivos; atención humana solo si app permitida y validada, de lo contrario web/correo. La posible modalidad semiautomática (eventos entrantes/eco de mensajes manuales sin envío API) queda PROPOSED para estudio posterior, no validada ni autorizada durante bloqueo. Asistente web propio queda alternativa conceptual, no nueva tarea aprobada.

### 25.4 Handoff y gates

WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por registro Kapso); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. Solicitud interna de escalamiento abierta; caso Meta Direct Support aún no presentado según última respuesta. Causa y remedio pendientes. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. DEC-WEB-015: intentar recuperar API Kapso como integración preferente con futuro CRM independiente; contingencia WhatsApp Business nativo y registro manual, condicionada a prueba y autorización. Forms/Sheets/Gmail intactos. No construir CRM ni publicar todavía. WA-INC-003 RESOLVED operativo; WA-INC-002 MITIGATED sin revocación acreditada; WA-INC-001 archivado por abandono YCloud, no resuelto causalmente. WA-Q01 PARCIAL; WA-Q02 FAIL parcial (recepción Inbox PASS, salida FAIL, webhook/API propio empresarial NOT_RUN); WA-Q03/04/11 empresariales y G2/G3 NOT_RUN. No trasladar PASS Sandbox a número real. Próxima acción única: consultar nueva respuesta de Kapso y verificar número de caso Meta Direct Support, diagnóstico y remedio. No nuevo correo duplicado ni prueba mientras soporte declara evidencia suficiente. Si Meta confirma acción, pedir autorización específica, ejecutar solo esa acción y validar recepción + entrega real a contacto de control, app y eco humano; completar G1 seguridad/continuidad/facturación/costos y aprobación antes de WEB-020/021. Si no se consigue recuperación, decidir con usuario activación B (o C); no desconectar por defecto. Fechas sugeridas en §24.6 siguen sin aprobación, sin plazo impuesto al proveedor. Gates WEB-012/013 y P2/P3/P4/P5 no cambian; no lanzamiento comercial general ni Preview v0.4.

### 25.5 Alcance documental y límites de verificación

Rama canónica agent/initial-mvp, base 79c3bdc; sin PR abierto al consultar. Sandbox ec7dc58 y último deployment Preview v0.3 328ad50 / Actions 48429461847 SUCCESS conservados como referencias. Actualización solo Markdown [skip ci]; no código, configuración, API, infraestructura, pagos, correos ni despliegue en este turno. Verificación remota de documentos, consistencia, enlaces internos, alcance y privacidad; sin acceso a terminal local ni playbooks globales, npm/build/browser/git diff --check local NOT_RUN. Confirmación del error por correo de Kapso, no inspección independiente de registros crudos. No publicar evidencia privada.

## 26. Alcance mínimo del Plan A — CP-WEB-028 (2026-12-12)

**APPROVED — alcance documental del Plan A:** WhatsApp Business nativo mínimo + Kapso API como principal plataforma de integración y automatización. El usuario prioriza API y descarta sobredimensionar la app. La aplicación es canal de atención humana y continuidad incluso cuando la API funcione; no es un segundo CRM ni motor conversacional paralelo. Complementa DEC-WEB-015 sin autorizar configuración, pruebas, pagos, publicación o desarrollo de CRM.

### 26.1 Alcance y criterios observables

| Componente | Prioridad / límite | Aceptación y fase |
|---|---|---|
| Mensajería manual | Esencial | Una conversación sintética bidireccional entregada y confirmada en app y teléfono de control; no repetir pruebas mientras soporte solicita preservar conexión. Validar en secuencia G1 autorizada. |
| Perfil empresarial | Esencial, sin rehacer lo existente | Revisar nombre, logotipo y descripción aprobados; completar solo faltantes. No alterar nombre pendiente de Meta como intento de desbloqueo. |
| Bienvenida básica | Esencial como capacidad mínima | Un mensaje breve; antes de activarlo comprobar que no duplique o interfiera con automatización Kapso. Si interfiere, una sola capa emite bienvenida; no activar ambas. Texto y activación a revisar. |
| Atención compartida | Esencial para cierre G1 | Vinculación oficial del equipo de Xavier y prueba de continuidad/eco; respetar DEC-WEB-012: primero equipo principal, segundo después de primeras pruebas API, antes del cierre definitivo. |
| CTA WhatsApp web | Esencial para publicación | Un enlace oficial visible y validado, sin duplicar formulario; aprobar privacidad y WEB-012/013, G2/G3 según Plan A. No editar ni publicar ahora. |
| Mensaje de ausencia | Opcional | Solo si necesidad operativa; sin duplicar mensajes API. |
| Catálogo de servicios | Fuera del alcance | No crear catálogo. |
| Biblioteca de respuestas rápidas y etiquetas | Diferidas | No diseñar clasificación comercial paralela ni cargar mensajes en masa. |
| CRM, base relacional y portal | Fase futura | No construir ni elegir motor/proveedor por este MVP. |

La distribución es deliberadamente mínima: app nativa para recepción, respuesta humana y contingencia; Kapso API/webhooks oficiales + integración propia para transporte, automatización determinista homologada con Forms, eco humano, registro estructurado, controles de entrega/dedup y eventual integración con CRM. Kapso no sustituye la base comercial ni garantiza el acceso a mensajes históricos. CRM futuro independiente de Meta, con permisos, privacidad y retención a definir. No añadir otro formulario, proveedor, servidor o servicio por este ajuste. Mantener Google Forms → Apps Script → Sheets/Gmail y A:P; no cambiar Q/R propuestos ni desplegar Worker empresarial.

### 26.2 Secuencia y contingencia

1. Consultar respuesta Kapso y confirmación del caso Meta, causa/remedio; no insistir con envíos, rebind o pago. Si existe solución, autorización específica y prueba real de entrega G1. Sin causa confirmada no hacer cambios como experimento.
2. Tras autorización, revisar y completar solo mínimos de app en orden G1; conservar conexión Coexistence. Verificar compatibilidad bienvenida nativa/bot antes de activar automatización. Completar G1 previo a WEB-020 (G2); CTA y publicación WEB-021 (G3) con WEB-012/013 y aprobación expresa. No adelantar vinculación segundo equipo contraviniendo DEC-WEB-012.
3. Plan B si A no viable y usuario decide activarlo: mismos mínimos nativos aplicables, sin API/bot, registro manual/Forms y atención humana solo si permitida y validada; no extender funciones. Plan C si app tampoco viable: Forms/correo. La salida B/C requiere decisión de operación/publicación, no desconectar Kapso por defecto. Sin fecha de corte aprobada.

WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por Kapso); G1 NO-GO temporal. Según última evidencia CP-WEB-027, solicitud interna abierta, caso Meta Direct Support no presentado, causa/remedio pendientes; no se consultó correo nuevamente en este checkpoint. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Forms/Sheets/Gmail y Preview v0.3 intactos. WA-Q01 PARCIAL, WA-Q02 FAIL parcial; API/webhook propio empresarial, WA-Q03/04/11, G2/G3 NOT_RUN. No reabrir Sandbox ni trasladar sus PASS a producción. Se preservan historial y evidencia §25, DEC-WEB-011/012/014/015 y demás gates. Este checkpoint precisa alcance, no modifica diagnóstico ni aprobación de implementación.

### 26.3 Registro y verificación

Base 98a9a19, rama canónica agent/initial-mvp, sin PR abierto al consultar. Sandbox ec7dc58 y último deployment Preview v0.3 328ad50 / Actions 48429461847 SUCCESS preservados. Actualización exclusivamente Markdown [skip ci], sin código, configuración, nuevos correos, pagos ni despliegue. Revisión remota de consistencia, enlaces internos, diff y privacidad; playbooks globales y terminal local inaccesibles, npm/build/browser/git diff --check local NOT_RUN. No publicar identificadores de soporte ni datos privados.

## 27. Configuración nativa mínima — CP-WEB-029 (2026-12-12)

Plan A / DEC-WEB-015 y CP-WEB-028 sin cambio de alcance. Usuario confirma logo, descripción y bienvenida guardados en app empresarial; perfil mínimo parcialmente configurado, funcionamiento NOT_RUN. WEB-019 BLOCKED / WA-INC-004 OPEN, 131031 confirmado; G1 NO-GO temporal. Hilo Kapso releído, última respuesta 18:27:21 Monterrey del 12/12: evidencia suficiente, escalamiento interno abierto, caso Meta Direct Support aún no presentado según ese correo. No repetir pruebas/envíos ni alterar vinculación, nombre o facturación mientras se investiga. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Segundo dispositivo y CTA diferidos según gates. Forms/Sheets/Gmail y Preview v0.3 intactos.

### 27.1 Evidencias y configuración

- Captura del perfil antes del ajuste: nombre con errata 'Fracxa Ingeniera Civil', categoría Empresa de construcción, ubicación Monterrey N.L. México, horario 24 horas, descripción anterior, sin logo ni enlace web. Nombre visible pendiente de Meta; no cambiar para experimentar. Horario no revisado; no asumir disponibilidad efectiva 24/7. Categoría y ubicación conservadas.
- Usuario confirma carga del logotipo de perfil; se preparó una adaptación cuadrada/circular inspirada en la identidad del portal, con símbolo y nombre debajo, mediante generación de imagen. No confundir la variante generada con el SVG exacto BrandMark de Preview v0.3 (328ad50, src/App.tsx). También se había preparado una versión de isotipo a partir de trazados originales. No se acredita cuál archivo exacto quedó cargado ni se archiva un binario nuevo en Git; falta captura posterior si se requiere identidad exacta. Sin cambio de marca del portal.
- Usuario confirma actualización de descripción propuesta: 'Proyectos de ingeniería civil, supervisión y construcción de infraestructura industrial, comercial y residencial.' No se ha verificado por captura posterior.
- Captura de mensaje de bienvenida muestra interruptor activo, destinatarios Enviar a todos y texto: '¡Bienvenido a FRACXA Ingeniería Civil! Gracias por contactarnos. Ofrecemos servicios de proyectos de ingeniería, supervisión y construcción. Cuéntanos brevemente qué necesitas y nuestro equipo te atenderá.' Usuario confirma Guardar. Configuración observada + guardado reportado; no se ha probado entrega. App indica primer contacto o 14 días sin actividad y conexión activa a internet.
- No configurar catálogo, etiquetas, respuestas rápidas, ausencia, portada, username, Meta One, Instagram ni enlace web por este paso. No modificar nombre ni desconectar Kapso. Sin comprobación directa del estado de los paneles en este turno; conservar activos.
- Antes de retomar bot, revisar bienvenida nativa y asegurar una sola respuesta automática por evento según CP-WEB-028. Activación de bienvenida nativa reportada no autoriza captación pública ni supone funcionamiento de API.

### 27.2 Siguiente paso

Conservar configuración actual y resolver WA-INC-004 con soporte; no repetir pruebas mientras evidencia suficiente. Tras remedio y autorización, validar entrega real de respuesta API y conversación manual bidireccional, observar bienvenida en contacto de control si procede, eco y no duplicidad; segundo dispositivo conforme DEC-WEB-012 antes de cierre G1, CTA tras WEB-020/G2, WEB-012/013 y aprobación WEB-021/G3. No desarrollar CRM, no comprar servicios. B/C como contingencias sin activar. Sin fecha de corte aprobada.

Base 72da967, rama agent/initial-mvp, sin PR abierto; rama Sandbox ec7dc58 y última publicación 328ad50 / Actions 48429461847 SUCCESS verificadas. Solo Markdown [skip ci]; cambios móviles ejecutados por usuario, no agente. Sin código, pagos, correo nuevo, cambios de paneles o despliegue por esta actualización. Revisión remota documental/diff/privacidad; sin terminal local ni playbooks globales, npm/build/browser/git diff --check local NOT_RUN. No publicar identificadores privados ni capturas.

## 28. Validación nativa y propuesta de CTA independiente — CP-WEB-030 (2026-12-12)

Plan A / DEC-WEB-015 vigente. Usuario confirma actualización del mensaje prellenado, apertura de enlace oficial desde WhatsApp Web y recepción/respuesta manual PASS reportado; bienvenida automática, eco Kapso y segundo dispositivo NOT_RUN. WEB-019 sigue BLOCKED / WA-INC-004 OPEN (131031); G1 NO-GO temporal, WEB-020/021 BLOCKED. No nueva consulta de soporte en este checkpoint. Propuesta de CTA nativo independiente en sección Contacto, no aprobado para implementación/publicación; preservar Forms, Sandbox y Preview v0.3.

### 28.1 Evidencia

Captura del usuario muestra enlace directo oficial wa.me/message en app WhatsApp Business y opción de mensaje prellenado inicialmente desactivada. Usuario comparte enlace exacto en chat y confirma que actualizó el mensaje sugerido ('¡Hola! Me gustaría recibir información sobre los servicios de FRACXA Ingeniería Civil.'), abrió conversación FRACXA desde su computadora mediante WhatsApp Web y pudo recibir y responder mensajes. PASS reportado para apertura y mensajería manual bidireccional; sin inspección independiente de dispositivo, entrega de bienvenida, eco, sincronización Kapso o texto prellenado exacto. No repetir envío para probar API mientras incidencia abierta. Enlace completo conservado en conversación privada, no incorporado al repo público sin aprobación.

### 28.2 Propuesta de implementación acotada

**PROPOSED — DEC-WEB-016:** separar el CTA nativo de G2/G3 de automatización mediante un incremento mínimo de frontend, sin cambiar Plan A. Enlace oficial wa.me/message aportado por usuario, validado en WhatsApp Web según su reporte. No publicar enlace exacto en Git público hasta autorización expresa. Un botón secundario 'Contactar por WhatsApp' en sección Contacto junto al CTA Forms, con indicación de atención humana y aviso de privacidad aplicable; sin widget, botón flotante, SDK, dependencia, backend, tracking ni API. Reutilizar configuración/estilos existentes, preservar Google Forms y aviso. Proponer WEB-021-NATIVE (PROPOSED, sin rama/PR de implementación) con gate propio: aprobación de alcance/brief y enlace público, revisión WEB-012/013 de aspectos aplicables, responsable y capacidad de atención, pruebas responsive/accesibilidad/enlace/regresión, aprobación explícita antes de merge/publicación. WEB-021/G3 automatizado sigue bloqueado; mismo enlace podrá reutilizarse si se conserva número y enlace activo. No activar B ni renunciar a Kapso.

Código inspeccionado: src/App.tsx sección id=contacto, siteConfig.contact.captureEnabled/respondentUrl, CTA actual 'Cuéntanos sobre tu proyecto' y privacy-link; src/styles.css contiene reglas de .contact__status y .button; package.json define npm run check (lint, typecheck, build). Codex debe recuperar AGENTS.md y playbooks locales si disponibles, verificar HEAD, usar rama separada tras autorización, revisar configuración existente, añadir solo CTA secundario sin tocar comportamiento Forms. Validar que enlace apunta al negocio correcto y abre WhatsApp Web/app, no envía automáticamente; estado visible y foco/contraste, ancho móvil/tablet/escritorio, aviso aplicable y regresión de CTA actual. Usar enlace exacto facilitado en privado durante implementación autorizada; no inventar número ni publicar secretos. No merge/deploy antes de autorización. Si se desactiva CTA, Forms sigue operativo; rollback por revert del cambio aislado. No prometer registro automático de chats ni disponibilidad 24 h.

### 28.3 Handoff

Próximo: revisar y aprobar propuesta DEC-WEB-016/WEB-021-NATIVE y autorización de exposición pública del enlace; después Codex implementa en rama de revisión. Independientemente, continuar seguimiento Kapso y preservar conexión. Si no se aprueba, no modificar web. No alterar nombre, facturación, Worker ni webhook empresarial. G1, WEB-020/021, WEB-012/013 y fases pendientes no cerrados. No nueva fecha de corte.

Base 7464034, rama agent/initial-mvp, sin PR abierto; Sandbox ec7dc58, Preview v0.3 328ad50 verificados. Actualización Markdown [skip ci] solamente, sin código, configuración, nuevos correos, pagos ni deployment. Pruebas nativas efectuadas por usuario; no prueba de CTA desde web. Revisión documental remota, privacidad/diff, playbooks locales inaccesibles, npm/build/browser/git diff --check local NOT_RUN.

## 29. Cierre del CTA nativo y handoff — CP-WEB-036 (2026-12-12)

WEB-021-NATIVE DONE — CTA nativo y aviso integral v1.1 autorizados, publicados y verificados por Codex (CP-WEB-034/035; PR #27/#28). Publicación actual 381dd0a, Actions 49053271089 SUCCESS. Forms sigue principal, WhatsApp secundario con atención humana, bienvenida nativa y enlace oficial. Plan A/DEC-WEB-015 vigente; DEC-WEB-016 APPROVED para CTA nativo exclusivamente. WEB-019 BLOCKED / WA-INC-004 OPEN (131031), G1 NO-GO temporal; WEB-020 y WEB-021 automatizado BLOCKED. WEB-019-SB DONE/PASS y WEB-019-YC CLOSED. No declarar Preview v0.4 automatizada ni Production v1.0; WEB-012/013 generales siguen abiertos.

### 29.1 Evidencias consolidadas (no nuevas pruebas)

- CP-WEB-031: implementación local b0a6907, npm run check y git diff --check PASS reportados; Chrome en 320/390/768/1440 px con Forms ON/OFF, foco visible, aviso y enlace; sin envíos reales en QA de interfaz.
- CP-WEB-032: cinco PASS confirmados por usuario: enlace oficial abre FRACXA desde WhatsApp Web, mensaje prellenado, recepción, respuesta manual y bienvenida automática al primer contacto probado desde otro número. No acredita bienvenida en todas las condiciones ni eco/entrega API. Configuración mínima CP-WEB-029 conservada.
- CP-WEB-033/034: aviso v1.1 incluye canal humano, datos de chat, Meta y Kapso; folio/confirmación solo Forms. Responsable aprobó el texto, aplicación de conservación y ARCO a chats y capacidad humana; autorizó publicación. Fuente integral privada local fuera de Git, inyectada mediante FRACXA_PAGES_NOTICE. Aprobación operativa no prueba ejecución de eliminación/ARCO ni cumplimiento jurídico general. No reproducir texto privado aquí.
- CP-WEB-034: PR #27 fusionado en 8304d90, Actions 49052526976 SUCCESS; Codex cotejó aviso publicado con aprobado, enlace Forms original primero y CTA WhatsApp secundario con enlace oficial y atención humana. Verificación pública de lectura. CP-WEB-035: PR #28 fusionado en 381dd0a, [Actions 49053271089](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/49053271089) SUCCESS. SVG decorativo a izquierda, texto/icono/borde #25D366, fondo transparente, hover con refuerzo interior; contraste reportado 6,86:1, medidas 335 × 50 px (390 px) y 191,08 × 50 px (1440 px) conservadas. npm run check y git diff --check PASS reportados para la entrega. [PR #27 / CP-WEB-034](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/27#issuecomment-7663845132) y [PR #28 / CP-WEB-035](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/28#issuecomment-7663949499).
- Código revisado: src/App.tsx, src/styles.css, src/siteConfig.ts y workflow; CTA con destino oficial ya autorizado/publicado, nueva pestaña y rel noopener noreferrer, sin SDK ni widget. No registrar chats automáticamente en Sheets/Gmail por esta vía. Coexistence Kapso puede recibir mensajes; bloqueo de envío API no impide el canal nativo validado. Worker Sandbox no recibe tráfico comercial acreditado.
- Usuario observó visualización intermitente de versión anterior tras despliegues cercanos y necesidad de F5. Caché de navegador/propagación de Pages son hipótesis, no causa confirmada. No se abrió tarea ni se modificó código: si persiste después de estabilizar publicación, contrastar incógnito/recarga forzada y otros dispositivos antes de diagnosticar.

### 29.2 Próxima acción y límites

Hilo Kapso releído: última respuesta disponible del 12/12 a las 18:27:21 Monterrey confirma 131031 y evidencia suficiente; solicitud interna abierta, sin confirmación de presentación ni referencia de Meta Direct Support. No se ha confirmado causa o remedio; no repetir envíos API, rebind, cambios de nombre o facturación mientras se investiga. Mantener el canal nativo publicado y Forms operativo, sin desarrollo adicional ni consumo de Codex por este checkpoint. Tras respuesta de soporte y autorización, validar respuesta API entregada, webhook empresarial, eco humano, deduplicación y bienvenida sin doble automatización; segundo dispositivo según DEC-WEB-012 antes del cierre G1. G2/G3 automatizados y CRM siguen condicionados. No activar proveedor nuevo ni pagos, no reemplazar Kapso. El enlace público existente puede conservarse si sigue activo; no rehacer CTA al recuperar API. WEB-012/013 mantienen requisitos generales pendientes (acceso, tratamiento, retención/borrado efectivo, recuperación y pruebas); no inferir cierre por publicación nativa. No fecha de corte aprobada.

### 29.3 Persistencia y recuperación

Base 381dd0a, rama agent/initial-mvp, sin PR abierto al consultar. Sandbox ec7dc58 preservado. Publicación actual 381dd0a; CP-WEB-034 8304d90 y baseline Forms 328ad50 recuperables como referencias de código, no como copia de datos ni de configuración externa. Si se requiere deshabilitar CTA o revertir aviso, revisar dependencias del aviso y configuración de Pages antes de hacerlo; no ejecutar rollback ahora. Solo Markdown [skip ci], sin código, secretos, configuración, pagos, correos enviados o despliegue. Verificación remota de PRs, Actions, diff, enlaces y privacidad; terminal/playbooks locales inaccesibles, npm/build/browser/git diff --check local NOT_RUN en este checkpoint (PASS previos de Codex se conservan). No publicar números, IDs de soporte, datos de contactos o credenciales.

## 30. Auditoría y reclamación financiera — CP-WEB-038 (2026-12-13)

**Estado vigente del subproyecto — plan v2.7:** CP-WEB-038 — WEB-019 BLOCKED / WA-INC-004 OPEN (131031 reproducido con WABA AVAILABLE); G1 NO-GO. WA-INC-005 OPEN: método de pago añadido en prueba autorizada, Meta rechazó retirarlo; saldo visible 0 MXN, cargos/autorizaciones pendientes no descartados. BUSINESS LIMITED / 141010 según correo Kapso; causalidad del 131031 no demostrada. Solicitudes técnica y financiera separadas, autorización de escalamiento enviada; no hay casos Meta acreditados. Prioridad: retirada segura del método de pago, preservar activos y no repetir pruebas ni cambios financieros. Portal CP-WEB-037 (`37f40d8`), Forms y canal nativo conservados; WEB-020/021 automatizado BLOCKED.

### 30.1 Auditoría administrativa y prueba fallida

- Inspección de capturas del usuario: portafolio FRACXA correcto, acceso total del administrador visible, número conectado, Kapso como socio con acceso total al activo WhatsApp, cuenta de mensajes vinculada y aprobada, identificadores cotejados en privado. No se observó YCloud como socio activo ni línea de crédito visible; esto no excluye asignaciones internas residuales. En facturación, moneda MXN, saldo visible cero, sin gasto reciente y sin método de pago previo. Advertencia de permisos financieros al consultar líneas de crédito desapareció en pantalla posterior; cambio exacto de rol no acreditado.
- El responsable autorizó registrar una tarjeta para probar si desaparecía el bloqueo, con intención de retirarla si no funcionaba. Meta confirmó alta y método predeterminado en la cuenta de mensajería; no se confirmó la reversibilidad antes de recomendarlo. No se registra dato de tarjeta, domicilio, información fiscal, ni se afirma alta definitiva de sociedad.
- Health posterior al alta: WABA AVAILABLE, desaparece aviso Payment Issue, conexión CONNECTED, token y webhook previamente PASS. Prueba nativa personal ↔ Business confirmada por usuario; se había interpretado erróneamente como envío desde Kapso y se corrigió antes de cerrar el gate.
- Prueba 03: entrada a Kapso Inbox a las 11:27:03 Monterrey según soporte, PASS. Prueba 04: respuesta desde Inbox a las 11:30:30 según asistente y registro de soporte a las 11:30:31 (UTC−06:00); FAIL, Meta 131031 Business Account locked. No se usó código propio. No repetir. La configuración financiera eliminó una advertencia pero no el fallo de envío; no atribuir causalidad exclusiva ni afirmar recuperación.
- Consulta de solo lectura del asistente Kap: snapshot 11:30:31 Monterrey, overall LIMITED; PHONE_NUMBER LIMITED (nombre visible pendiente, explicación de límite); WABA AVAILABLE, review APPROVED, enforcement null; APP AVAILABLE; BUSINESS LIMITED sin error/detalle en el snapshot expuesto. No es JSON crudo de Graph. Correo posterior de Kapso 11:41:45 reporta BUSINESS LIMITED con 141010 (business verification not passed), nombre pendiente, WABA APPROVED/AVAILABLE con fuente primaria de fondos. Este dato complementa, no sustituye la evidencia previa; Kapso expresamente no atribuye 131031 a estas limitaciones. WAMID localizado por proveedor, payload crudo y trace ID no disponibles. Causa de 131031 indeterminada: restricción o posible discrepancia de datos, sin demostración. No inferir ausencia de sanción global por enforcement null.
- WA-INC-004 permanece OPEN. No iniciar verificación empresarial, corrección de nombre, reconexión, nuevo proveedor o nueva prueba como experimento.

### 30.2 WA-INC-005 — Incidencia financiera independiente (OPEN)

Tras la prueba fallida, el usuario intentó eliminar el método de pago. Meta rechazó la retirada; permanecía asociado, saldo visible 0 MXN y sin gasto reciente. No se conoce motivo preciso ni se ha verificado ausencia de autorizaciones pendientes. Alta no equivale a recarga limitada; existe riesgo de cargos. No se garantiza que se pueda eliminar la última tarjeta. Se reconoce fallo de procedimiento: se recomendó el alta sin verificar condiciones y reversibilidad y se interpretó inicialmente mal una prueba nativa. El responsable manifestó inconformidad y pidió resolver y documentar. No añadir sustituto, no iniciar cobros, no eliminar activos ni desvincular Coexistence; no afirmar que tarjeta fue retirada. Priorizar reclamación de retirada y confirmación de cargos/autorizaciones. Cualquier intervención bancaria corresponde al titular y no sustituye la desvinculación en Meta.

### 30.3 Comunicaciones y canal de soporte

Tiempos del 13/12/2026, Monterrey (UTC−06:00), confirmados por Gmail:
- 10:59:50: seguimiento técnico SENT. 11:01:44: Kapso confirma que aún no presentó caso a Meta, sin referencia ni fecha de presentación; estimación de respuesta inicial de Meta solo después de presentar, sin plazo de resolución.
- 11:38:02: evidencia de nueva prueba, Health y solicitud de investigar BUSINESS LIMITED/discrepancias de datos, preservar payload/trace si existen, escalamiento técnico, consulta de ruta financiera SENT en hilo existente.
- 11:41:11: solicitud de incidencia financiera separada SENT. 11:41:45: Kapso confirma 131031 en nuevo registro, 141010, estado WABA, petición técnica interna abierta, sin caso Meta; ofrece solicitar por canal partner la categoría WABiz: Billing, Credit & Pricing > Payment Method Update (Cards), pide confirmación.
- 11:44:53: confirmación expresa SENT para que Kapso presente ambos casos y proporcione referencias separadas; solicita retirar último método sin reemplazarlo, sin borrar activos ni desconectar, confirmar cargos y autorizaciones; no autoriza nuevas pruebas, cobros, verificación empresarial ni cambios de configuración.
- Última revisión del hilo financiero: autorización enviada, sin respuesta posterior acreditada. El usuario informa que enlace de soporte directo Meta no funciona en su sesión. No se ha localizado correo directo verificado para facturación de WABA, no se ha enviado correo directo a Meta ni abierto caso por nuestra parte. [Documentación oficial de soporte WhatsApp](https://developers.facebook.com/documentation/business-messaging/whatsapp/support): clientes de partner deben dirigirse a su proveedor; Direct Support corresponde a desarrolladores empresariales elegibles. No presentar enlaces inaccesibles como solución ni reenviar a soporte app que ya remitió el asunto al proveedor. La categoría financiera procede del correo de Kapso, no de inspección independiente del panel partner.
- Evidencia íntegra y referencias privadas en Gmail y capturas del usuario, no en Git público. No registrar números, IDs externos de activos/conversaciones/mensajes/soporte, tarjetas, datos personales, credenciales o capturas sin anonimizar.

### 30.4 Decisión y handoff

DEC-WEB-018: suspender cambios experimentales y aplicar control previo de riesgo y reversibilidad. Prioridad financiera WA-INC-005, técnica WA-INC-004 en paralelo mediante casos separados. Criterios: número de caso, confirmación de estado y procedimiento seguro de retirada; luego confirmación de desvinculación y cargos/autorizaciones. Para incidente técnico: causa/remedio verificable, autorización específica y solo entonces prueba controlada. No se declara recuperación ni cierre G1. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-021-NATIVE DONE; WEB-020/021 automatizado BLOCKED; WEB-012/013 generales abiertos. Plan A no cancelado ni ampliado. Portal público CP-WEB-037 y Forms preservados; último despliegue `37f40d8`, Actions 49132551427 SUCCESS; Sandbox `ec7dc58` preservado. No nueva implementación, configuración, pago ni despliegue por este checkpoint.

### 30.5 Validación documental

Base `1646276`, rama canónica agent/initial-mvp; sin PR abierto al consultar. Solo Markdown [skip ci]. Revisión de registros de Gmail, comparación de cambios remotos, consistencia, privacidad y enlaces documentales. No acceso directo a Meta, Kapso, banco ni terminal/playbooks globales locales; npm/build/browser/git diff --check local NOT_RUN. Correos enviados según autorización, no confirmación de envío directo a Meta. La evidencia de pruebas y de pantallas procede del usuario y de Kapso, no de una nueva ejecución independiente.

## 31. Pausa operativa y revisión financiera — CP-WEB-039 (2026-12-13)

**Estado actual del plan v2.8:** CP-WEB-039 — pausa operativa acordada; WEB-019 BLOCKED, G1 NO-GO, WA-INC-004/005 OPEN. Asistente automatizado de Meta reporta restricción de antigüedad de administrador desde 2026-12-12, fin estimado 2026-12-19; diagnóstico no corroborado, no garantiza retirada. Revisión manual el 2026-12-20 (Monterrey), previa consulta de soporte, saldo/autorizaciones y estado de restricción. Prioridad WA-INC-005; mantener casos solicitados a Kapso, sin referencias Meta acreditadas al corte. Sin nuevas pruebas de envío, verificación empresarial, cambios de permisos, pagos, reemplazo de método, eliminación de activos ni desconexión. Portal y captación nativa autorizada intactos.

### 31.1 Diagnóstico adicional de autoservicio Meta

Fuente: respuestas del asistente automatizado de Meta compartidas por el responsable el 13/12/2026; no se inspeccionaron registros originales ni se dispone de acceso independiente al sistema interno.

- El asistente consultó inicialmente dos cuentas publicitarias, una de solo lectura y otra administrada por el usuario. Se corrigió el alcance: la tarjeta pertenece a la cuenta de mensajería WABA, no a una cuenta publicitaria. No se autoriza cambiar permisos ni medios de pago de cuentas de anuncios.
- Tras identificar la WABA correcta, el asistente reportó cuenta activa, saldo 0 MXN y tarjeta única como fuente primaria. No pudo transferir a un especialista humano. La afirmación de cuenta activa no acredita funcionamiento de API ni ausencia de obligaciones pendientes.
- Inicialmente planteó verificación de negocio, antigüedad del administrador inferior a siete días y reporte técnico como posibles vías. Tras solicitud de consulta de solo lectura, afirmó haber encontrado una restricción de seguridad activa por rol otorgado/confirmado el 12 de diciembre de 2026, de siete días, con finalización estimada el 19 de diciembre; sostuvo que la verificación pendiente acentúa la restricción. No facilitó código de restricción, registro original, hora de expiración, política específica aplicable a retirada de último método WABA ni número de caso.
- Los enlaces generales de verificación y seguridad proporcionados por el asistente no permitieron corroborar independientemente la regla específica. No elevar estas afirmaciones a causa raíz demostrada, plazo garantizado ni requisito de verificación. La antigüedad exacta del rol no está acreditada independientemente.
- El asistente indicó que podía facilitar una vía para reporte técnico, pero no abrió un ticket ni entregó una referencia en las respuestas aportadas. No registrar como caso Meta presentado. Se mantiene el escalamiento por Kapso de CP-WEB-038.

### 31.2 Decisión operativa del responsable

El responsable aceptó documentar el plan de pausa y revisión del 20/12/2026. Se suspende la ejecución de la integración automatizada, sin cancelar Plan A ni desconectar la cuenta existente. No se inicia verificación de empresa, no se alteran roles ni activos, no se agrega otro método de pago ni se prueban envíos. Mantener Forms como vía principal y WhatsApp Business nativo como contacto secundario con atención humana, según alcance autorizado. No ampliar gates ni declarar publicación automatizada.

| Momento | Acción y criterio |
|---|---|
| 13/12/2026 | Titular puede consultar al banco sobre cargos/autorizaciones y opciones de restricción específica de futuros cargos de Meta. No asumir bloqueo bancario ejecutado ni que sustituye retirar la tarjeta. |
| Hasta 19/12/2026 | Mantener abiertas solicitudes independientes a Kapso; obtener referencias de ambos casos y cualquier instrucción verificable. No esperar si soporte ofrece una vía segura antes. |
| 20/12/2026, Monterrey | Revisar respuestas, estado de cuenta, saldo y autorizaciones; consultar si cesó la restricción. Intentar exclusivamente la retirada del método de pago WABA si procede y el titular lo autoriza/ejecuta; no aceptar sustitución ni cambios colaterales. Fecha elegida como margen posterior al fin estimado, no como garantía. |
| Retirada exitosa | Verificar que ya no está asociado el método en la cuenta correcta y consultar cargos/autorizaciones. Registrar evidencia anonimizada y resultado antes de cerrar WA-INC-005. |
| Retirada fallida o restricción sin aclarar | Registrar error sin repetir ensayos ni cambiar otros activos; mantener WA-INC-005 OPEN, reclamar solución por caso financiero de Kapso/Meta. |

La revisión fechada es un pendiente documental/manual, no un recordatorio automático ni una tarea ejecutada. Si hay movimientos no reconocidos, el titular debe consultar de inmediato a su banco y soporte, sin esperar al 20. WA-INC-004 permanece independiente: 131031 no resuelto, BUSINESS 141010 reportado por Kapso, causalidad desconocida. El cierre financiero no implica recuperación API.

### 31.3 Seguimiento y persistencia

Consulta de Gmail previa a este checkpoint: el hilo financiero termina con autorización enviada el 13/12 a las 11:44:53 Monterrey; hilo técnico termina con evidencia enviada a las 11:38:02. No se acreditan respuestas posteriores ni referencias Meta en dichos hilos. No nuevos correos en este checkpoint. No se ha comprobado retirada ni efectuado nueva prueba. DEC-WEB-019 registra pausa y próxima revisión; DEC-WEB-018 conserva control de riesgos.

Base `15bb056`, rama agent/initial-mvp, sin PR abierto al consultar. Portal CP-WEB-037, despliegue `37f40d8`, Forms, aviso y canal nativo sin cambios; Sandbox `ec7dc58` preservado. Solo Markdown [skip ci]. Revisión documental remota, comparación y privacidad; sin acceso a terminal/playbooks globales locales, panel Meta o banco. npm/build/browser/git diff --check local NOT_RUN; no nueva publicación. No registrar datos de tarjeta, identificadores privados ni capturas sin anonimizar.

## 32. Caso combinado ante Meta — CP-WEB-041 (2026-12-14)

**Estado vigente del plan v2.9:** CP-WEB-041 — Kapso confirma por correo del 14/12/2026, 12:34:03 Monterrey, que Meta Direct Support recibió un caso combinado para WA-INC-004 (131031) y WA-INC-005 (retirada del último método de pago). Referencia única custodiada en Gmail privado; no hay casos separados. Pendiente respuesta de Meta, causa de bloqueo, restricción de siete días, cargos/autorizaciones y procedimiento de retirada. WEB-019 BLOCKED, G1 NO-GO; ambas incidencias OPEN; WA-INC-005 prioritaria. Pausa y revisión manual 20/12 vigentes salvo solución segura anterior. Sin nuevas pruebas ni cambios de activos/pagos. Recepción y envío nativo operativos según Kapso; envío Inbox no revalidado.

### 32.1 Evidencia y trazabilidad

- Correo de soporte Kapso de 13/12/2026, 12:22:13 Monterrey (18:22:13 UTC): solicitudes de presentación técnica y financiera abiertas, sin referencias Meta; diagnóstico automatizado de siete días agregado, no verificado.
- Correo de soporte Kapso de 14/12/2026, 12:34:03 Monterrey (18:34:03 UTC), asunto «Re: FRACXA — Separate billing escalation: unable to remove payment method from WABA»: confirma recepción por Meta Direct Support de un caso combinado que cubre ambos asuntos. Es un cambio respecto a CP-WEB-039, no una resolución. Referencia exacta y mensajes originales custodiados en Gmail privado; no publicar identificadores externos de soporte ni enlaces privados en Git. No se inspeccionó directamente el panel Meta.
- Alcance confirmado: fallos 131031 en Kapso Inbox; solicitud de retirar el último método de pago; reporte de posible restricción de antigüedad de administrador de siete días; preguntas sobre autorizaciones pendientes y procedimiento seguro.
- Meta no ha confirmado la restricción, ni la causa del error 131031, ni instrucciones para retirar el método de pago. No se han proporcionado referencias separadas. Kapso reporta que no realizó cambios de pago o cuenta, que continúan llegando mensajes y que los envíos desde WhatsApp Business App se entregan. No dispone de resultado posterior de envío Inbox para confirmar que cesó 131031; no requiere nuevas pruebas para mantener abierto el caso.
- No se acredita fecha/hora exacta de presentación, plazo de resolución ni intervención humana. La fecha de recepción confirmada por proveedor no equivale a confirmación independiente de Meta. No confundir entrada o entrega nativa con entrega API.

### 32.2 Control de incidencias y siguiente acción

| Registro interno | Estado vigente | Criterio de cierre |
|---|---|---|
| WA-INC-004 | OPEN — caso combinado recibido según Kapso; 131031 sin recuperación acreditada | Causa/remedio verificable y entrega real desde Inbox/API tras autorización; G1 requiere sus demás comprobaciones. |
| WA-INC-005 | OPEN — prioridad financiera; caso combinado recibido según Kapso | Comprobar desvinculación del método en WABA correcta y aclarar cargos/autorizaciones pendientes. |
| Meta Direct Support | RECEIVED según proveedor; una referencia privada común, pendiente de respuesta | Respuesta concreta para ambos asuntos, no cerrar uno por resolver el otro. |
| Revisión 20/12/2026 | PENDIENTE manual; fin estimado 19/12 no corroborado | Seguir DEC-WEB-019 y §31.2; proceder antes solo si soporte aporta vía segura. |

No es necesario enviar otro correo inmediatamente ni repetir envíos. Dar seguimiento en hilo existente, citar referencia privada y solicitar resolución diferenciada de cada incidencia. Si Meta proporciona una vía segura de retirada antes del día 20, priorizarla con autorización del titular. No verificar empresa, cambiar roles, reemplazar tarjeta, eliminar activos, reconectar ni realizar pruebas adicionales como experimentos. No afirmar saldo actual cero ni ausencia de autorizaciones a partir de pantallas históricas. El titular conserva control de las consultas y acciones bancarias. Preservar Coexistence y captación autorizada con Forms y WhatsApp nativo.

### 32.3 Persistencia y límites del checkpoint

Base `4449315`, rama agent/initial-mvp, sin PR abierto al consultar. CP-WEB-040 visual queda fuera de alcance; no se modifica WEB-040 ni se aprueba logotipo. Solo Markdown [skip ci]; comparación remota, enlaces, consistencia y privacidad. Sin acceso directo a Meta, Kapso ni banco, terminal/playbooks globales locales no disponibles; npm/build/browser/git diff --check local NOT_RUN. No nueva prueba, correo, configuración, pago ni despliegue. Portal CP-WEB-037 (`37f40d8`, Actions 49132551427 SUCCESS), Sandbox `ec7dc58` preservados. DEC-WEB-018/019 mantienen vigencia; WEB-020/021 automatizados BLOCKED; WEB-021-NATIVE DONE; WEB-012/013 generales no cerrados.

## Seguimiento transversal — CP-WEB-061 (17/12/2026)

Dominio fracxa.com Verificado ante Meta mediante TXT DNS y URL canónica registrada. Verificación jurídica diferida: acta constitutiva en trámite y documento oficial exigido. Sin nuevos envíos ni cambios facturación, socios, activos WhatsApp o Kapso. G1 NO-GO y WA-INC-004/005 OPEN según último gate documentado; dominio verificado no equivale a habilitar Cloud API. No mezclar con caso combinado. [Plan maestro v1.20 y reanudación](WEB-009-DOMAIN-HOSTING.md#cp-web-061--verificación-del-dominio-corporativo-ante-meta-2026-12-17).

## Seguimiento transversal — CP-WEB-063 (18/12/2026)

[Inventario WEB-041-A v1.1, §7](WEB-041-DIGITAL-ECOSYSTEM.md#7-inventario-consolidado--cp-web-063-2026-12-18) DONE en lectura. Capturas aportadas por responsable muestran activo de número Conectado y cuenta de mensajes Aprobada propiedad del portafolio FRACXA, vínculo mutuo, control total de responsable y Kapso en ambos; método de pago aún asociado. Un listado de socio muestra dos activos (FRACXA y unknown), identidad exacta del segundo PENDING; no se acredita segundo número, residuo ni causalidad de fallo. Verificación jurídica no completada. Sin cambios en nombre, permisos, vínculo, pago, cuenta o pruebas; no inferir recuperación API, saldo o capacidad de envío. CP-WEB-041 y DEC-WEB-019 siguen vigentes (WA-INC-004/005 OPEN, G1 NO-GO, revisión manual 20/12); WEB-020/021 BLOCKED, Forms y CTA nativo preservados. No rebind ni crear usuarios/apps; consultar matriz sanitizada para futuras decisiones, no duplicar evidencia ni abrir caso nuevo. No se revalida diagnóstico ni se levanta gate por observar estados de panel.

## Seguimiento transversal — CP-WEB-065 (18/12/2026)

[WEB-041 v1.3 §9](WEB-041-DIGITAL-ECOSYSTEM.md#9-vinculación-parcial-de-página-y-dominio--cp-web-065-2026-12-18): página Facebook principal del portafolio y asociada a dominio previamente verificado. No vínculo directo WhatsApp/Facebook acreditado ni nuevas pruebas API. Capturas muestran opción de eventos Cloud API activada frente a desactivada en CP-WEB-063; origen/efectos PENDING, eventos de marketing siguen desactivados. No inferir uso de API, transmisión de datos, consentimiento ni causalidad; aclarar con el responsable y revisar privacidad WEB-012/013 sin reintentos ni cambios por ensayo. No modificar WABA, número, socios, permisos, pagos, conexiones ni nombre durante pausa. WA-INC-004/005 OPEN, G1 NO-GO, unknown PENDING y revisión manual 20/12 intactos; no cambio de plan ni gate. Consultar §9 para evidencia sanitizada.

## Seguimiento transversal — CP-WEB-066 (18/12/2026)

[WEB-041 v1.4 §10](WEB-041-DIGITAL-ECOSYSTEM.md#10-configuración-y-vinculación-de-instagram--cp-web-066-2026-12-18): alta profesional Instagram y conexión portafolio/página Facebook acreditadas; el campo específico WhatsApp Number de Instagram sigue vacío y no se solicita vínculo WhatsApp. Responsable no recuerda activación de compartición de eventos Cloud API observada en CP-WEB-065 y pide conservarla por ahora; no hay evidencia de autor, transmisión, consentimiento ni efecto, revisar WEB-012/013 antes de ampliar uso. No modificar por ensayo. WA-INC-004/005 OPEN, G1 NO-GO, unknown PENDING y revisión manual 20/12 intactos; ningún cambio WABA/Kapso, socios, número, pago, API ni pruebas reportado; no cambia el plan maestro v2.9.

## 33. Recuperación operativa de mensajería — CP-WEB-067 (2026-12-19)

**Resultado:** WEB-019 IN_PROGRESS (validación G1); entrada y entrega Inbox empresarial PASS en contacto controlado, 131031 no reproducido; WA-INC-004 OPEN con recuperación funcional observada, causa no acreditada; WA-INC-005 OPEN, retirada no permitida; G1 NO-GO para automatización, WEB-020/021 BLOCKED; revisión financiera 20/12 conservada. El responsable confirma que la entrega llegó a su WhatsApp personal. Solicita continuar el formulario automático de cotización ya definido en §3, con motor de reglas propio (sin IA). No autoriza por inferencia gastos, cambio de tarjeta, nombre, roles, vínculos, ni activación LIVE.

| Control | Resultado y evidencia (hora Monterrey, capturas aportadas por responsable) |
|---|---|
| Health Kapso | CONNECTED; token/scopes, acceso al número, verificación y suscripción Meta–Kapso PASS visual. WABA y app AVAILABLE; número LIMITED por nombre visible no aprobado, calidad UNKNOWN. Meta muestra número Conectado y límite 250/24 h; no acredita envío ni ausencia de otras restricciones. |
| Facturación | Paid directly to Meta; responsable reporta que no permite eliminar el método. No se cambió a créditos Kapso ni sustituyó tarjeta; saldo/cargos/autorizaciones actuales no verificados. WA-INC-005 OPEN; revisión 20/12 mantenida. |
| Entrada Inbox | PASS: dos mensajes de contacto controlado a 12:31 y 12:32. |
| Salida Inbox | PASS: respuesta a 12:33 muestra doble marca y responsable confirma recepción; 131031 no reproducido. En envío previo la interfaz informó ventana de 24 h expirada; se abrió conversación desde contacto y se respondió dentro de ventana, sin plantilla. No demuestra API propia, entrega futura, ausencia de cargos ni causa del fallo histórico. |
| Webhook propio / seguridad / handoff | NOT_RUN para número empresarial: Health solo acredita webhook interno de Kapso. Reutilizar código de Sandbox en rama experimental, no repetir pruebas ya acreditadas del mismo artefacto sin cambio. Firma/replay/dedup, eco manual, segundo dispositivo, coincidencia con app, notificaciones, costos y continuidad pendientes de G1. |

**Soporte:** último correo del 17/12 (19:43 Monterrey) informa último estado Meta abierto 16/12, sin diagnóstico ni ETA; Meta reportó no encontrar restricciones, esperaba que API funcionara y sostuvo que no retira el último método de pago sin sustitución. Restricción de siete días no corroborada. Correo/capturas originales privados; no publicar identificadores ni datos personales. No se envió nuevo correo. La causa de WA-INC-004 permanece desconocida: conservar seguimiento abierto, recuperación funcional observada, no cerrar caso combinado por este PASS.

**Reanudación inmediata (G1, no G2):** comprobar de solo lectura Integrate → Webhooks del número real y Cloudflare Workers & Pages: ¿existe receptor propio empresarial? Baseline reutilizable: rama experimental `agent/web-019-wa-sandbox-receiver`, commit `ec7dc58`, `services/whatsapp-sandbox/worker.mjs` y pruebas §19–20; no conectar número empresarial al sandbox sin adaptación ni tocar Worker público. Tras confirmar inventario y autorización específica del ambiente de prueba, adaptar receptor firmado, allowlist contacto controlado, modo TEST/OFF, sin captar datos comerciales ni responder automáticamente; acreditar recepción, API propia, dedup y prioridad humana (app y segundo dispositivo) y demás criterios §7; revisión financiera/permiso antes de continuar con servicios o costos. Solo al cerrar G1, implementar WEB-020: motivo → cotización → tipo de proyecto → ubicación/descripción → registro Sheets + aviso Gmail y transferencia a asesor. No repetir Inbox PASS, crear otro plan, CRM, bot de proveedor o formularios paralelos.

**Persistencia:** base canónica `a6499e6`, PR abiertos 0 al consultar; evidencia de usuario, no acceso directo a paneles ni logs crudos. Markdown únicamente, no cambio de infraestructura, código, captación, pago ni despliegue. Playbooks globales locales no disponibles en entorno; npm/build/browser/git diff --check local NOT_RUN. Mantener CP-WEB-061, CP-WEB-066, Forms y CTA nativo. 

## 34. Receptor empresarial TEST operativo — CP-WEB-068 (2026-12-19)

WEB-019 IN_PROGRESS: Inbox bidireccional PASS (CP-WEB-067) y receptor propio empresarial TEST recepción firmada PASS (CP-WEB-068). G1 NO-GO para automatización; salida API propia, dedup/replay, eco humano, segundo dispositivo y controles de continuidad/costo pendientes. WA-INC-004 OPEN con recuperación funcional observada, causa no acreditada; WA-INC-005 OPEN, revisión financiera 20/12 conservada. WEB-020/021 BLOCKED; WEB-021-NATIVE DONE.

- Inventario: Sandbox histórico localizado en cuenta personal anterior, preservado. Responsable autorizó expresamente creación de Worker separado `fracxa-whatsapp` en cuenta corporativa FRACXA exclusivamente Free; lo creó y desplegó manualmente. Sitio `fracxa-production` y `fracxa-preview` no modificados. Pantalla Observability confirma Workers Free con cuota mostrada 0.5 GB/día; factura/consumo efectivo no auditados.
- Código aislado: [PR borrador #67](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/67), rama `agent/web-019-g1-business-test`, commit `be3ce53` (3 archivos `services/whatsapp-g1`, adaptación de `ec7dc58`). 22/22 pruebas sintéticas Node 24.24.0 PASS, sintaxis/whitespace PASS. Firma HMAC y allowlist, modo OFF/TEST, v2, sin batch, sin API key, sin persistencia, sin respuestas ni registro comercial. npm run check del sitio NOT_RUN sin checkout completo; no merge ni despliegue automático. El responsable realizó el despliegue en panel; no exportación byte a byte ni comparación de versión remota efectuada.
- Variables privadas configuradas, nombres y estado visibles, no valores guardados en Git: modo inicialmente OFF, luego TEST; secretos de firma, ID empresarial y contacto controlado. Prueba terminal reportada: GET /health 200; POST sin firma 503 en OFF, corregido a TEST; GET /health 200 y POST sin firma 401 PASS. No repetir controles válidos salvo cambio que los afecte.
- Kapso: un webhook empresarial configurado por responsable, Kapso events / Message received / v2, batch desactivado, secreto compartido con Worker. Prueba real de contacto autorizado: Cloudflare Observability 13:13:41 Monterrey registra POST y evento personalizado `g1_test_received`, `kind: text`. PASS recepción autenticada según código; log no contiene cuerpo ni contacto, plataforma registra metadatos técnicos. HTTP 200 del webhook esperado por código, confirmación Kapso Logs no observada; no inferir entrega saliente ni dedup. No copiar URL completa, identificadores, trazas ni capturas al repositorio público.

**Reanudación:** siguiente control G1 es una sola respuesta de texto por API propia a contacto controlado dentro de ventana de servicio, usando credencial autorizada para cuenta empresarial (no copiarla al repositorio ni al chat; consultar Integrate → API keys en Kapso; no reutilizar credencial Sandbox por inferencia). Utilizar contrato API ya acreditado en §17 y comprobar recepción real; conservar Free y facturación directa sin cambios. No almacenar ni desplegar automatización con efectos mientras falten dedup/replay e intervención humana. A continuación validar únicamente controles G1 pendientes, no repetir Inbox, transporte Sandbox, Health o recepción autenticada. Después activar WEB-020: motivo → proyecto → contexto → registro/aviso → asesor, con alcance original. No nuevos Workers, subproyectos ni planes de pago.

**Persistencia:** base `dc24c7b`; #67 borrador aislado continúa abierto y sin merge. Evidencia aportada por responsable (terminal/panel/log sanitizado); agente no accedió a las cuentas ni repitió pruebas remotas. Revisión documental de enlaces/diff/privacidad; playbooks globales locales no disponibles; npm/build/browser/git diff --check local de canónica NOT_RUN. Sin nueva modificación a infraestructura por este checkpoint; conservar WEB-009, WEB-041, Forms y CTA nativo. Revisión financiera 20/12 permanece, no afirmar cero cargos.

## 35. Formulario de cotización TEST operativo — CP-WEB-069 (2026-12-19)

WEB-019 IN_PROGRESS: transporte bidireccional por API propia y recorrido de cotización TEST E2E PASS (CP-WEB-069), con registro privado y aviso Gmail. G1 NO-GO para LIVE: dedup/replay, eco humano, segundo dispositivo, continuidad/costo y privacidad pendientes; WA-INC-004/005 OPEN y revisión financiera 20/12 conservada. WEB-020/021 BLOCKED para activación pública; candidato WEB-020 validado funcionalmente en TEST; WEB-021-NATIVE DONE. Próximo: homologar `PRIVACY_URL` con el aviso del dominio productivo; no repetir recorrido PASS.

- Arquitectura mínima instalada por el responsable: Worker corporativo `fracxa-whatsapp` Free, webhook Kapso v2, API key dedicada y puente HMAC a Web App del Apps Script original. Un archivo separado `WhatsApp.gs`, propiedades de modo TEST y secreto compartido, pestaña privada `WA_Control`; inicialización 13:42 y Web App v1 13:47 Monterrey. No otro Worker, CRM, IA ni base de datos; no cambio a Forms ni al sitio. Código candidato aislado en [PR borrador #67](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/67), commit inicial integrado del formulario `823a95dc`, ajuste de compatibilidad `a38e2e49`, documentación hasta `3e2bed74`. Despliegue manual por responsable; equivalencia literal con versión remota no exportada.
- Incidencias resueltas durante instalación: HTTP 503 inicial por modo OFF; POST sin firma 401 tras configuración; puente recibió POST pero no registraba estado, corregido al sincronizar `WA_BRIDGE_SECRET`. Después primer evento persistió como reserva sin envío. El código usaba `redirect:'error'` que exige compatibilidad no ofrecida en panel antes de su fecha por defecto (22/12/2026; [documentación Cloudflare](https://developers.cloudflare.com/workers/configuration/compatibility-flags/#reject-redirects-in-fetch)); corregidos ambos fetch a `redirect:'manual'`, rechazando respuestas no-2xx y sin seguir saltos no autorizados. No se cambió fecha ni se desactivó HMAC. Con autorización del responsable se reinició únicamente el JSON de sesión TEST en `WA_Control!B2` desde reserva sin envío a NEW, preservando ID de evento y formato; escritura/readback confirmados. Tras desplegar la corrección, responsable confirma recepción del menú.
- Validación integrada real: responsable confirma completar saludo, menú, cotización, tipo de proyecto, contexto y cierre. Connector Sheets acredita una fila TEST, 5 eventos acumulados (incluye evento anterior conservado), tipo y contexto presentes, estado HUMAN_ACTIVE, folio TEST, notificación ENVIADO, confirmación ACEPTADO_API, sin reserva pendiente; registro creado a 14:30 Monterrey. Gmail devuelve un mensaje coincidente con asunto de aviso CONTROL WhatsApp. No se publicó folio, contacto, contexto, URL de puente, secretos, correo o trazas. HUMAN_ACTIVE es estado del motor, no prueba del eco/toma de control real por asesor; aceptación API no certifica todos los estados de entrega, aunque usuario confirma recorrido y recepción. No escribir TEST a Solicitudes comerciales; no se modificó directamente esa pestaña.
- **Hallazgo de aceptación / pendiente de privacidad:** responsable informa que el menú/cierre enlaza al aviso en GitHub Pages/repositorio, a pesar de estar el sitio en producción. Sustituir la propiedad existente `PRIVACY_URL` del Apps Script (compartida con el flujo Forms; confirmar impacto y preservar `PRIVACY_VERSION`) por la URL canónica corporativa propuesta **https://www.fracxa.com/#aviso-de-privacidad**. El ancla exacta `aviso-de-privacidad` está presente en `src/App.tsx` de canónica; verificar que el enlace HTTPS productivo abre el aviso integral vigente v1.1, incluido en móvil y navegación directa, antes de cambiar la propiedad. Mantener una sola fuente del aviso; no duplicarlo ni modificar el texto legal por este ajuste. Tras autorización del cambio, comprobar enlace afectado en mensaje/acuse y Forms sin repetir recorrido integral ya PASS. Pendiente explícito del responsable; **no se cambió la propiedad en este checkpoint**. Revisar WEB-012/013/021 antes de LIVE.
- Pendientes G1/G2/G3: dedup/replay, eco manual y prioridad/toma de control humana efectiva, sincronización segundo dispositivo, seguridad/continuidad, restricciones Meta y costos (sin cambio de tarjeta, créditos ni plan), privacidad y autorización pública explícita. No afirmar saldo cero ni cerrar WA-INC-004/005; revisión financiera 20/12. WEB-020 permanece bloqueado para aprobación formal del gate pese al candidato TEST funcional; LIVE bloqueado por código. No reabrir pruebas ya PASS sin cambio relevante.

**Persistencia:** base canónica `2801766`, PR #67 abierto en borrador y no fusionado, rama documental `agent/web-019-cp069-formulario-test`. Solo Markdown, sin código productivo/despliegue, sin gastos/servicios. Evidencia directa de Sheets y búsqueda Gmail, relato de responsable y commits corregidos; logs crudos y claves omitidos. Playbooks globales locales no disponibles; npm/build/browser/git diff --check local NOT_RUN por alcance documental. Próxima acción acotada: homologar aviso de privacidad al dominio oficial, sin repetir validaciones completadas.

## 36. Candidato LIVE instalado en TEST y pausa — CP-WEB-070 (2026-12-19)

WEB-019 IN_PROGRESS: candidato LIVE instalado y probado en TEST, E2E real PASS (CP-WEB-070); aviso canónico configurado, acceso móvil pendiente. LIVE no confirmado, último modo acreditado TEST. G1/G2/G3 pendientes: eco anticipado, dedup/replay real restante, revisión privacidad/facturación y decisión de continuidad; S25+ diferido por el responsable. WA-INC-004/005 OPEN; WEB-020/021 BLOCKED para activación pública, WEB-021-NATIVE DONE. PAUSA por cuota solicitada; reanudar con verificación de modo y decisión de activación acotada, no repetir formulario PASS.

**Entregado:** candidato LIVE condicionado en [PR #67](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/67) borrador, código `cc983ec2`, evidencia y guía `0ca5d1d3`. Mismo Worker corporativo, Apps Script original, WA_Control, Solicitudes A:P y Gmail. Aprobación doble, límite de intentos diarios, separación TEST/LIVE por clave, reserva y dedup, registro comercial por folio, correo de aviso y receptor raw Meta para eco humano. No añadir infraestructura ni servicios de pago. Simulación integrada offline PASS (TEST aislado, LIVE sintético, folio/aviso únicos, firma, dedup, eco y cap); sintaxis Node PASS; npm general/local completo NOT_RUN sin clon. No fusionar PR #67 ni confundir candidato con activación.

**Instalación y evidencia real (hora Monterrey):** usuario informa actualizar `PRIVACY_URL` a `https://www.fracxa.com/#aviso-de-privacidad`, instala WhatsApp.gs actualizado, ejecuta `prepararWhatsAppLIVE` 15:11:28 con resultado «Tabla de control preparada; LIVE sigue desactivado», actualiza implementación existente y Worker en TEST, agrega secreto independiente y Raw Meta webhook preservando receptor v2. Sheets verifica encabezado TEST/LIVE. Primer intento no generó menú por sesión HUMAN_ACTIVE existente (v2 HTTP 200); con autorización se archivó clave de la fila TEST anterior sin eliminar folio, JSON ni formato. Responsable confirma menú recibido desde número personal y recorrió otra vez el formulario completo. Sheets confirma dos registros TEST (uno archivado, otro HUMAN_ACTIVE, 4 eventos, notificación ENVIADO, confirmación ACEPTADO_API). Atención manual desde WhatsApp Business confirmada por recepción del usuario. Observability muestra 34 éxitos y cero errores; ambos endpoints HTTP 200; dos eventos raw 15:28:45 de 0 ms no prueban eco efectivo, ni que se interrumpa un menú a mitad del recorrido. No copiar contactos, folios, secretos, trazas ni payloads a Git.

**Decisiones y pendientes:** el responsable pospone vinculación S25+; mantener atención desde equipo principal, revaluar criterio de continuidad antes de cierre formal. Carga de aviso en datos móviles sigue pendiente por incidencia de dominio, no afirmar privacidad cerrada. Revisión financiera 20/12 y WA-INC-004/005 pendientes. Responsable pidió pasar a LIVE sin más pruebas; se explicó que los controles pendientes no estaban acreditados y se propuso un piloto de 20 intentos de respuesta/día (cifra propuesta, no presupuesto monetario ni aceptación de cargos). Última guía, **no confirmada como ejecutada**: Apps Script `WA_LIVE_APPROVED=YES`, `WA_LIVE_MAX_SENDS_PER_DAY=20`, `WA_MODE=LIVE`; Worker `KAPSO_LIVE_APPROVED=YES`, `KAPSO_MODE=LIVE` al final. No afirmar LIVE ni establecer aprobaciones por inferencia; no consta que se haya cambiado ningún valor ni captado una solicitud real. El responsable ordena detener por agotamiento de cuota y retomar posteriormente. Sin nuevos cambios operativos en esta sesión de cierre.

**Reanudación mínima:** leer este checkpoint y PR #67 en `0ca5d1d3`; comprobar modo actual sin revelar secretos. Último modo comprobado TEST; si hay modo LIVE no autorizado/reconciliado, detener Worker mediante `KAPSO_MODE=OFF` y coordinar Apps Script. Resolver únicamente el hallazgo concreto de eco (evidencia de entrega raw `smb_message_echoes`, sin repetir E2E), aviso móvil y decisión expresa de riesgo/costo/alcance y tope, suspender segundo dispositivo hasta que el responsable lo indique. Si decide piloto limitado con operador principal, registrar aceptación y ajustar gates con evidencia; no reprogramar por rutina. Solo tras autorización y condiciones operativas acordadas, configurar ambas aprobaciones y modos (Worker al final), confirmar una solicitud comercial real controlada en Solicitudes y mantener OFF como parada. NO repetir instalación, receptor, menú, formulario, correo o validaciones ya acreditadas. Cierre por cuota solicitado: **objetivo de atención automática a público general aún no logrado**.

**Persistencia:** base canónica `39ee6ad`; rama documental `agent/web-019-cp070-pausa-live`; solo Markdown, no cambio al sitio, WhatsApp, permisos, datos, pagos o despliegues. Evidencia de usuario, readback de Sheets y PR de código. Playbooks locales globales no disponibles; pruebas de código del sitio y git diff --check local de canónica NOT_RUN; comparación remota documental.

## 37. Operación LIVE acotada confirmada — CP-WEB-071 (2026-12-19)

WEB-019 IN_PROGRESS / GO acotado autorizado: LIVE configurado en ambos entornos, 40 intentos globales por día UTC; un registro comercial de control, folio recibido, correo localizado y handoff anticipado PASS. WEB-020 REVIEW (E2E LIVE de control PASS); WEB-021 BLOCKED para apertura general/aceptación G3, WEB-021-NATIVE DONE. Aviso abre según responsable; datos móviles/DNSSEC, privacidad/retención, dedup/replay real, facturación 20/12 y continuidad S25+ pendientes. WA-INC-004/005 OPEN; no ampliar tope, publicación ni servicios. CP-WEB-071 prevalece; no repetir controles PASS.

**Autorización y alcance:** responsable confirma piloto en producción y sustituye propuesta de 20 por 40 intentos de respuesta automática diarios globales (aproximación de diez cotizaciones completas; contador UTC de intentos, no cupo por cliente ni límite monetario). Acepta posibles cargos y pospone verificación específica del aviso con datos móviles/DNSSEC y segundo dispositivo S25+; mantiene atención desde equipo principal. Activación GO acotado, excepción explícita de prioridad operativa; no cierre formal de G1/G2/G3 ni autorización de campaña/plantillas, alta de proveedores, gastos nuevos o apertura comercial general.

**Handoff humano, evidencia real:** se verificaron ambos modos en TEST; se pausó Worker OFF y con valores originales se convirtieron los secretos del bridge y webhook Meta a tipo Secret; se reanudó TEST. Se archivó únicamente clave de sesión TEST anterior, preservando historial. Nueva sesión ASK_REASON: mensaje manual no detenía bot; raw POST HTTP 200 no acreditaba procesamiento. Diagnóstico TEST-only sanitizado en PR #67, `cace502`: Kapso entregó un smb_message_echoes del número empresarial (1 campo, 1 coincidencia de número y 1 eco recibido, 0 elegibles). Corrección focalizada `7eac64a6`: admite alias mexicano 52/521 exclusivamente de longitud correspondiente como una identidad de sesión, mantiene destino API original y filtros/firmas; causa concreta de alias no se acredita con registro sanitizado posterior, corrección sí. Pruebas sintéticas focalizadas PASS (identidad, rechazo de otro contacto, destino original, sin red), sintaxis y whitespace PASS. Usuario desplegó Worker corregido y envió mensaje manual; Sheets comprobó transición ASK_REASON → HUMAN_ACTIVE; usuario seleccionó opción previa y no recibió respuesta automática; Sheets conserva HUMAN_ACTIVE, 1 evento, sin reserva ni lead. Eco anticipado y silencio PASS real. Código sigue en [PR #67 borrador](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/67), head `7eac64a6200ee7c8ef6a3c09fc46063ece8e7211`, no merge ni despliegue desde GitHub; instalación manual confirmada por responsable.

**Activación y evidencia real:** con Worker OFF el responsable configuró Apps Script `WA_MODE=LIVE`, `WA_LIVE_APPROVED=YES`, `WA_LIVE_MAX_SENDS_PER_DAY=40`; después Worker `KAPSO_LIVE_APPROVED=YES`, `KAPSO_MODE=LIVE` (capturas). Ambos modos LIVE acreditados. Un teléfono distinto envió saludo y cotización sin menú; Sheets nueva sesión HUMAN_ACTIVE sin lead, compatible con protección de hilos existentes (contrato Kapso v2 `is_new_conversation`; no se leyó payload, no atribuir causalidad definitiva). En teléfono original, primera interacción LIVE con intención explícita cotización abrió lista de proyectos; responsable completó recorrido y confirmó folio y acceso al aviso oficial. Sheets: una sesión LIVE HUMAN_ACTIVE, tres eventos, sin reserva, lead registrado, confirmación ACEPTADO_API, notificación ENVIADO; folio comercial coincide exactamente una vez en Solicitudes, fila A:P completa en esquema, modo LIVE y estados concordantes; Gmail localiza un mensaje con el mismo folio. **E2E LIVE de control PASS**, no prospecto externo confirmado. La descripción no contiene literalmente la etiqueta PRUEBA DE CONTROL LIVE; identificar control en gestión privada, no borrar ni contabilizar como oportunidad real. Acceso al aviso confirmado por responsable, sin evidencia específica de red móvil; privacidad integral/retención no cerradas. Sin repetir E2E TEST ni generar más cotizaciones artificiales.

**Pendientes y continuidad:** operación limitada autorizada con operador principal; WEB-019 IN_PROGRESS, G1 funcional para piloto pero formalmente pendiente de dedup/replay real, continuidad y costo/revisión WA-INC-004/005 (20/12); WEB-020 REVIEW por E2E LIVE PASS con controles formales G2 pendientes; WEB-021 BLOCKED para ampliación/aceptación G3 y publicación adicional, WEB-021-NATIVE DONE. No se acredita recepción nueva de cliente no relacionado, cumplimiento de privacidad, facturas o ausencia de cargos, ni QA de segundo dispositivo. Revisar el comportamiento ante un contacto genuinamente nuevo únicamente si se detecta un caso o falla; ruta para hilos anteriores es humana, salvo intención explícita inicial antes de un estado HUMAN_ACTIVE. No rearmar hilos HUMAN_ACTIVE automáticamente. Revisar costo/retención y DNSSEC/aviso con datos móviles; sin cambiar límite de 40 salvo decisión expresa. Si emerge anomalía, costo no aceptado, enlace indisponible o pérdida de control humano, detener Worker mediante KAPSO_MODE=OFF y coordinar WA_MODE=OFF, conservar Forms y app. No repetir pruebas acreditadas. Revisar nota de control privado del folio con responsable.

**Persistencia:** base canónica `1a2860f`, rama documental `agent/web-019-cp071-live`, solo Markdown con [skip ci]; PR #67 permanece borrador por gates. PR de código con diagnóstico y ajuste; pruebas focalizadas locales de Worker PASS, npm general/frontend NOT_RUN sin checkout completo, playbooks globales de Lenovo no disponibles. No publicar cambios de sitio ni iniciar infraestructura adicional. Evidencias sanitizadas; no contactos, folios, claves, trazas ni payloads en Git.

**Complemento CP-WEB-071 — ajuste editorial autorizado (19/12/2026):** responsable confirma funcionamiento también desde otro teléfono y solicita preguntas más limpias; acepta conservar referencia de privacidad en primera interacción y cierre. En `WhatsApp.gs` del [PR #67](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/67), commit `d96d6221db42b89537c20de4b6c534f5eeafa7b0`, seis cambios exclusivamente de textos: bienvenida y pregunta antes del aviso, aviso al pie de primera lista cuando la intención explícita inicia por proyecto, preguntas intermedias sin repetir el enlace, contexto y confirmación cordial con folio/enlace; se mantiene aviso en derivación inicial y texto sin éxito si falla notificación. Sintaxis, whitespace y simulación focalizada de mensajes/estados PASS offline (sin red ni escrituras); usuario confirma actualización de implementación Apps Script existente; visualización real de textos nuevos no comprobada aún. Worker permanece `7eac64a6`, modos LIVE y tope de 40 sin cambios, no modificar ni rearmar sesiones por rutina. Sin cambio a lógica, datos, URL, infraestructura, publicación ni gates formales. Verificar texto en próxima interacción legítima, no repetir E2E. Para recuperar código Apps Script usar `d96d622`, para Worker `7eac64a6`; PR #67 sigue borrador. No afirmar cumplimiento jurídico cerrado.

**Rectificación del complemento editorial (19/12/2026; prevalece sobre la anterior):** el responsable precisa que el aviso debe aparecer únicamente con el cierre exitoso (folio); se retira de bienvenida, primera pregunta/lista, derivación inicial y demás mensajes previos. Se conserva acceso al aviso en cierre y en el fallback de cierre sin afirmar éxito. Responsable acepta expresamente el riesgo de diferir el aviso; revisión jurídica y privacidad integral pendientes, sin presumir consentimiento. Apps Script `c96cd9e3334ae822f90574b7d147345cbcd40767` en PR #67: textos y etiqueta de privacidad sin afirmar aceptación; simulación focalizada offline, sintaxis y whitespace PASS. Responsable confirma nueva versión de la implementación existente; recepción real del texto pendiente. Para comprobación se archivaron tres sesiones de control identificadas en WA_Control, preservando claves históricas, estados y fechas, sin borrar solicitudes; quedan dos no identificadas intactas. No rearmar automáticamente sesiones de clientes. Worker `7eac64a6`, LIVE y límite global 40 sin cambios. PR #67 permanece borrador. Próximo: verificar solo presentación del texto en un recorrido de control autorizado, sin repetir validaciones acreditadas.

**Complemento operativo CP-WEB-071 — bienvenida sin palabras clave y cierre validado (19/12/2026):** responsable desactivó respuestas automáticas nativas de bienvenida/ausencia en WhatsApp Business para evitar duplicidad (atención manual disponible). Contacto de prueba con frase natural no recibió respuesta; sesión HUMAN_ACTIVE sin lead, compatible con regla anterior de Kapso (causa específica no demostrada). Responsable aprueba usar WA_Control como autoridad: `NEW` muestra bienvenida y menú en un envío sin exigir `is_new_conversation` ni palabra clave; conserva bloqueo HUMAN_ACTIVE, derivación explícita a asesor y tipo no soportado. Apps Script `7f4c622d98143d357cb09d205a5d12ac00bb69a2` en PR #67, Worker `7eac64a6` sin cambios. PASS offline 18 combinaciones de mensaje/flag, selección siguiente, protección humana y ausencia de enlace previo. Implementación manual seguida de recepción real en teléfono personal; segundo teléfono continuaba HUMAN_ACTIVE por prueba previa. Sesión de control archivada preservando historial y solicitudes. Responsable confirma recorrido completo del segundo teléfono, folio recibido y aviso únicamente en mensaje final; WA_Control confirma cuatro eventos, HUMAN_ACTIVE, lead registrado, confirmación ACEPTADO_API, notificación ENVIADO, sin reserva pendiente. **PASS funcional real de nueva bienvenida y posición del aviso**, control autorizado, no prospecto externo. No repetir las pruebas; no rearmar sesiones de identidad no confirmada. LIVE acotado y 40 intentos globales/día UTC sin cambios; privacidad jurídica/retención, acceso móvil, dedup/replay real, costos y continuidad pendientes según gates previos. PR #67 código permanece borrador; no merge ni publicación adicional. Recuperar Apps Script desde `7f4c622d`.
