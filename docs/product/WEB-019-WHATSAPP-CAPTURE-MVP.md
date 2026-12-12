# FRACXA — WhatsApp Contact & Lead Capture MVP

**Versión del plan:** 1.1 | 2026-12-11 | **CP-WEB-016 — incorporación inicial de YCloud / G1 abierto**
**Objetivo de producto:** FRACXA Preview v0.4 (no publicada).
**Baseline:** Preview v0.3 desplegada en 328ad50, Actions 48429461847 SUCCESS; memoria consolidada en 18f7be2, CP-WEB-014.
**Decisión:** DEC-WEB-011 y ajuste de secuencia DEC-WEB-012. WEB-019 IN_PROGRESS: línea activada, WhatsApp Business registrado y número Connected en YCloud Free; WABA Pending. WEB-020/021 BLOCKED. Sin API, webhook, backend ni publicación del nuevo canal probados.

## 1. Propósito y alcance

Complementar el formulario existente con una recepción conversacional de baja complejidad. El usuario eligió un motor propio de reglas, no un agente de IA: identificar motivo, tipo de proyecto y contexto preliminar; permitir atención humana en cualquier momento; registrar la oportunidad y avisar al responsable comercial. El cliente permanece en la misma conversación de WhatsApp. No se trata de asesorar técnicamente ni vender automáticamente.

- Mantener Google Forms, Sheets, Apps Script y Gmail del MVP actual. La ruta web/formulario debe seguir funcionando de manera independiente.
- Un número mexicano dedicado a FRACXA; WhatsApp Business en un teléfono compatible y acceso mediante dispositivos vinculados para ambos responsables. Equipo principal durante G1: Samsung Galaxy S23+ del administrador técnico (decisión del usuario); vinculación del S25+ del responsable comercial pospuesta. Titularidad, recuperación y custodia por verificar. No registrar de nuevo el número en el segundo equipo.
- YCloud Free como primer candidato para acceso oficial a API, webhooks y Coexistence; no usar su bot, campañas ni CRM. Cloudflare Workers y D1 como candidatos para ejecutar y persistir el motor TypeScript.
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
  B <--> Y[YCloud: Coexistence]
  Y <--> C[Worker: adaptador y motor de reglas]
  C <--> D[D1: sesión, eventos y entregas pendientes]
  C --> I[Adaptador de registro comercial]
  I --> S
  I --> M
```

El navegador no llama a YCloud ni contiene credenciales. Cloudflare ejecutaría el backend aunque los equipos estén apagados. D1 no es un CRM: guarda únicamente datos mínimos de sesión, idempotencia, estado y entregas pendientes. Sheets es el registro comercial canónico. El adaptador de YCloud separa transporte de lógica para poder sustituir proveedor; migración de número, historial, permisos y costos requieren validación independiente.

La vía Sheets/aviso interno se decidirá en WEB-020: preferir reutilizar el servicio existente con una interfaz autenticada y acotada o una integración oficial de Google con mínimo privilegio, sin publicar una hoja ni exponer un endpoint sin autenticación. El activador de Forms **no** se dispara por escritura directa en Sheets; se necesita una ruta explícita de notificación. Validar compatibilidad con el esquema y triggers existentes, y no guardar credenciales en archivos versionados. No desplegar Apps Script como receptor directo de YCloud sin verificación de firma sobre cabecera y cuerpo original.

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

## 5. Contrato técnico inicial de YCloud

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

### WEB-019 — Prueba de viabilidad (IN_PROGRESS)

**No desarrollar chatbot completo antes de G1.**

1. Verificar eSIM de prepago con número mexicano, llamadas/SMS, compatibilidad/desbloqueo del equipo, titularidad y vigencia. Usuario compra y controla la línea; no comprar ni registrar por él. Mantener su cuenta personal independiente.
2. Configurar WhatsApp Business con perfil aprobado. Por DEC-WEB-012, probar primero únicamente con el S23+ principal; vinculación y prueba del segundo teléfono se posponen hasta después de las primeras pruebas de API, antes del cierre definitivo G1. WhatsApp Web es opcional para esta prueba inicial. Verificar límites y restricciones de dispositivos; no garantizar compatibilidad de cliente Windows nativo.
3. Crear cuenta de YCloud bajo control del titular; revisar Free, permisos de API/webhooks, cargos, saldo mínimo, soporte, condiciones de cancelación y propiedad/portabilidad del WABA. Incorporar mediante Coexistence oficial, no onboarding API-only ni migrar/desregistrar por accidente. Sin sincronizar historial innecesario.
4. Tras autorización de servicios de prueba, crear una rama de trabajo y un webhook mínimo HTTPS con firma, allowlist de prueba, estado OFF/TEST y datos mínimos. Sin Sheets real, sin flujos complejos. Probar en ambos dispositivos.
5. Documentar evidencia sanitizada: fecha, modalidad, plan, costo real observado, eventos/estados sin identificadores, pruebas PASS/FAIL y procedimiento de desconexión.

**G1 — GO/NO-GO técnico:** el mismo número sigue operativo en la app; una entrada de contacto controlado llega al webhook; una respuesta API se entrega y aparece en la app; intervención manual desde equipo principal y vinculado genera evento útil y bloquea automatización; notificaciones reales verificadas; firma inválida rechazada; duplicado no vuelve a enviar; plan y límites aceptables, titularidad y desconexión comprobadas. Pruebas no ejecutadas = NOT_RUN. Sin G1 PASS, no WEB-020. Si número nuevo no elegible, mantener uso manual autorizado o evaluar otro proveedor; no inventar periodo de antigüedad, no simular actividad, no contratar plan sin aprobación. Si no hay echo fiable en dispositivos requeridos, no aprobar arquitectura de handoff.

### WEB-020 — Chatbot y registro comercial (BLOCKED por G1)

Un incremento consolidado: TypeScript, Worker, persistencia D1 (candidatos sujetos a G1), motor de reglas, adaptador YCloud, integración privada Sheets/Gmail y control de estados. Desarrollar primero con simulaciones; pruebas con cuenta controlada después. Respaldar esquema, script y datos en privado antes de cambiar. Mantener el circuito Forms operativo sin alterar destinatarios/permiso. Implementar configuración de modo, secretos fuera del código, límite de consumo, recuperación de pendientes y control manual de pausa/rearme.

**G2 — aceptación:** matriz QA aprobada y resultado E2E con folio, una fila y un aviso comercial recibido, respuesta humana sin interferencias, acceso desde ambos teléfonos, fallos recuperables, prueba regresión de Forms y rollback. Requisitos de privacidad de las pruebas resueltos. Costos reales dentro de presupuesto acordado. Sin G2 PASS, no WEB-021.

### WEB-021 — Frontend, lanzamiento y operación (BLOCKED por G2 + WEB-012/013)

Propuesta visual: conservar CTA de Forms y añadir botón secundario WhatsApp en sección Contacto, sin widget ni botón flotante inicialmente. Enlace oficial wa.me con número E.164 autorizado (sin + en URL) y texto codificado; cliente pulsa enviar. Usar configuración independiente de Forms y switch OFF por defecto. Revisar vite.config.ts, siteConfig.ts, App.tsx, styles.css, workflow y tipos existentes antes de implementar; no refactor general. Solo número comercial autorizado y texto público pueden entrar al bundle, nunca credenciales.

Actualizar aviso integral antes de publicación: canal, proveedores, fines, categorías, retención, derechos y transferencias/encargos conforme a revisión competente; no prometer cumplimiento por publicar aviso. Resolver condiciones de GitHub Pages/Google/Meta/YCloud/Cloudflare y acceso de terceros, seguridad y conservación de la base. Solicitar autorización explícita de publicación y operación. Validar 390/1440 px y tablet si procede, teclado, contraste, enlaces, apertura móvil/Web, ruta Forms, estado OFF y caso de proveedor no disponible.

**G3 — aceptación:** usuario aprueba candidata visual, aviso, acceso y presupuesto; pruebas E2E y privacidad/seguridad cerradas; build/deploy SUCCESS y smoke test público confirmado con contacto controlado. Publicar Preview v0.4, no Production v1.0. Si solo se autoriza piloto privado, CTA público permanece OFF. No confundir merge con despliegue o permiso de captación.

## 8. Matriz QA mínima

| ID | Control | Gate | Estado inicial |
|---|---|---|---|
| WA-Q01 | Coexistence activa, propiedad del número, Free y costo efectivo | G1 | PARCIAL — Free y Connected observados, WABA Pending; funcionamiento, titularidad y costo efectivo pendientes |
| WA-Q02 | Mensaje entrante firmado y respuesta API visible/entregada | G1 | NOT_RUN |
| WA-Q03 | Echo humano desde equipo principal y vinculado, pausa sin interferencia | G1/G2 | NOT_RUN |
| WA-Q04 | Firma incorrecta, timestamp/replay, número no autorizado y evento duplicado | G1/G2 | NOT_RUN |
| WA-Q05 | Tres preguntas, todas las opciones, texto libre y asesor inmediato | G2 | NOT_RUN |
| WA-Q06 | Intervención manual anticipada, mensajes simultáneos/fuera de orden, rearme autorizado | G2 | NOT_RUN |
| WA-Q07 | Abandono, multimedia, respuesta inválida, expiración de ventana | G2 | NOT_RUN |
| WA-Q08 | Folio y una fila por oportunidad; campos parciales, BSUID y celdas seguras | G2 | NOT_RUN |
| WA-Q09 | Aviso interno recibido, fallo Sheets/Gmail/YCloud y reintento sin duplicar | G2 | NOT_RUN |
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
    ycloud-adapter.ts             # transporte y eventos normalizados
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
