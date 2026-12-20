# FRACXA — Lead Capture MVP v0.4 / Preview web v0.3

**CP-WEB-081 — coordinación de notificaciones (20/12/2026):** Apps Script v6 activo con misma URL y permisos, respaldo privado v5; Forms aviso doble Para/CC y confirmación independiente PASS en Gmail del responsable. WhatsApp modificación desplegada, prueba real NOT_RUN pendiente de un contacto nuevo autorizado; confirmación de segundo buzón pendiente. WEB-041-E IN_PROGRESS; WEB-010/019/020 y gates vigentes, sin cambios de infraestructura o portal. [Checkpoint](CHECKPOINTS.md#cp-web-081--notificaciones-comerciales-a-dos-destinatarios-2026-12-20).

**Estado histórico (2026-12-09):** CP-WEB-014 consolidado. Preview v0.3 desplegada, CTA activo y enlace comprobado desde navegador del administrador. E2E LIVE de control PASS; recepción pública por terceros y gates de operación no acreditados. No es Production v1.0.

## Objetivo y alcance original (piloto histórico)

El usuario autoriza adelantar el prototipo de captación mientras se recopila material corporativo (P2), usando su cuenta personal de Google como administradora temporal. Mantener la demo FRACXA v0.2 estática y no habilitar recepción pública todavía. Sin dominio nuevo ni servicios de pago contratados. Esto no equivale a aprobar arquitectura productiva ni cerrar P4/P5.

## Arquitectura provisional vigente

Sitio React/Vite en GitHub Pages → CTA de enlace directo al Google Form publicado para control → activador instalable Apps Script v0.4 (LIVE) → registro privado en Google Sheets → folio y confirmación al solicitante + aviso al responsable comercial → atención humana. El acceso de encuestados no se confirmó para visitantes ajenos al administrador; el sitio público y el acceso al formulario son controles independientes.

Google Sheets es el registro operativo provisional, no un CRM ni base relacional definitiva. Gmail personal es el remitente temporal; el nombre mostrado puede ser FRACXA, pero no oculta la dirección de origen. Los destinatarios y Reply-To quedaron configurados en propiedades privadas; la confirmación se envía al correo introducido en el formulario y el aviso al responsable comercial. El administrador es remitente y no recibe una copia interna en LIVE por defecto. No se necesita un dominio para el piloto; dominio/correo corporativo y migración permanecen en el roadmap.

## Recursos externos y recuperación

- Hoja nativa privada **FRACXA — Solicitudes comerciales (MVP)**, pestañas **Solicitudes** y **Operación**. Propiedad y acceso exclusivo del administrador verificados al crearla.
- Proyecto Apps Script **FRACXA — Lead Capture MVP**, vinculado a la hoja y autorizado por el titular. Archivo de trabajo inicial `FRACXA_Lead_Capture_v01.gs`, reemplazado por v0.2.1, v0.3 TEST y finalmente `FRACXA_Lead_Capture_v04` instalado en el editor por el usuario. No guardar el código con configuración privada en Git público. No se exportó ni auditó el código ejecutado completo desde el conector en este checkpoint.
- Funciones observadas: `prepararFormulario` (creación de formulario sin publicar, modo TEST, sin instalar activadores) y `probarCircuito` (solicitud ficticia y dos correos dirigidos exclusivamente al administrador).
- Recuperar desde la cuenta autorizada por nombre del recurso; abrir la hoja → Extensiones → Apps Script. Los IDs de hoja, formulario, proyecto, enlaces de edición, direcciones de correo, registros y capturas privados no se incorporan a Git. Mantener copia privada del código/configuración antes de cambios; respaldo independiente y recuperación aún no probados.

## Esquema verificado del registro

| Grupo | Campos |
|---|---|
| Identificación | Folio, Fecha de recepción, ID respuesta |
| Solicitante | Nombre, Empresa, Correo, Teléfono |
| Proyecto | Ciudad / estado, Servicios, Descripción, Tipo de proyecto (columna P desde v0.2) |
| Privacidad | Aviso aceptado |
| Operación | Estado comercial, Confirmación, Aviso interno, Modo |

Estados comerciales configurados: Nuevo, Contactado, Visita, Cotización, Negociación, Ganado, Perdido. En prueba: modo TEST, aceptación SIMULADO y estados de envío ENVIADO. El folio de prueba tiene prefijo FRACXA-TEST- y un identificador largo; en LIVE se utiliza el prefijo FRACXA-REQ- con identificador largo. No usar la fila sintética como prospecto real.

## Evidencia inicial del 2026-12-09 — v0.1 (histórica)

| Control | Resultado | Fuente y límite |
|---|---|---|
| Creación de formulario y autorización | PASS | Captura del registro de ejecución de prepararFormulario, 15:20 h; sin publicación ni activadores según log |
| Hoja privada y esquema | PASS | Lectura de metadatos, permisos y encabezados con conector Drive/Sheets |
| Registro sintético | PASS | Lectura de Solicitudes!A1:O10: una fila ficticia, modo TEST, 15:21 h |
| Folio | PASS para esta prueba | Mismo identificador en hoja y dos correos; unicidad bajo concurrencia y repetición no probada |
| Confirmación simulada | PASS | Mensaje encontrado en Gmail INBOX/SENT, 15:21:58 h, destinatario administrador |
| Aviso interno simulado | PASS | Mensaje encontrado en Gmail INBOX/SENT, 15:22:01 h, destinatario administrador |
| Estado de envío | PASS | Ambas columnas ENVIADO; no prueba entrega a otras cuentas |
| Envío desde formulario y activador | NOT_RUN | Función de prueba ejecutada manualmente; no se recibió respuesta real del formulario |
| Validación negativa, abuso, duplicación y errores/reintentos | NOT_RUN | No se verificaron mediante esta prueba |
| Aviso de privacidad, retención y recuperación | PENDING | Aprobación previa a recepción pública |
| Integración web y destinatarios comerciales | PENDING | No se modificó frontend ni se enviaron mensajes a terceros |

La prueba inicial demuestra persistencia de una solicitud sintética y recepción de dos correos de prueba. La evidencia integral posterior consta en CP-WEB-011 al final de este documento.

## Plan inicial (histórico; reemplazado por CP-WEB-011)

1. Revisar formulario, campos mínimos, textos, aviso y destinatarios; confirmar que los recursos y el código siguen en TEST.
2. Revisar código/validaciones y guardar versión privada; preparar activador instalable en entorno restringido con datos sintéticos. Verificar envío real desde formulario, registro, folio, correo a administrador, deduplicación, fallas parciales, cuota, controles antiabuso y mecanismo de desactivación. No reintentar a ciegas envíos de estado incierto.
3. Completar gate WEB-012: responsable y aviso aplicable, finalidades, acceso mínimo, retención/borrado, protección contra abuso, recuperación y tratamiento de datos. Aprobación de remitente/destinatarios y canal de respuesta. Evitar datos sensibles y adjuntos en MVP.
4. Preparar integración local/preview de formulario con identidad FRACXA. No exponer enlaces de edición ni credenciales, no habilitar captación pública hasta QA y autorización expresa. Mantener demo pública intacta durante el piloto.
5. Evaluar límites, operación y migración a correo corporativo/API/base de datos futura según demanda. P2 y P3 continúan pendientes; no sustituir WEB-010–018 por la prueba.

## Persistencia

Registro exclusivamente documental y público-safe. No se anexan correos completos, folios exactos, respuestas, IDs privados, script con configuración personal, ni screenshots. Los resultados de Gmail/Sheets se verificaron por lectura; no se volvieron a enviar correos. El playbook global local no está disponible desde el conector; se aplican AGENTS.md y WORKFLOW.md. No se ejecutan npm ni git diff --check local en este cambio documental. El sitio público conserva FRACXA v0.2; no se activa ningún servicio nuevo en este checkpoint.

## CP-WEB-011 — Formulario aprobado y prueba integral v0.3 TEST

**Fecha:** 2026-12-09. El usuario aprueba campos, organización y apariencia del formulario; solicita consolidar los siguientes cambios para evitar sobreingeniería.

- Nueve preguntas aprobadas: nombre completo, empresa (opcional), correo, teléfono (opcional), ciudad/estado, tipo de proyecto (Industrial, Comercial, Residencial, Edificación, Remodelación, Urbanización e infraestructura, Otro), servicios (selección múltiple, incluida opción Necesito orientación), descripción y lectura de aviso provisional.
- Apps Script v0.2 tuvo error de conversión de tipo de pregunta (TypeError en actualizarFormulario); la columna P ya existía y el registro anterior se conservó. v0.2.1 corrigió la conversión; ejecución 15:38 h PASS, nueve preguntas, A:O conservadas, sin envío ni activador. No se reconstruyeron recursos.
- v0.3 TEST: instalarActivadorPrueba ejecutado 15:45 h PASS según captura. Usuario reportó publicación restringida y envío mediante enlace de encuestado; vista previa no permitió enviar.
- Verificación directa Gmail y Sheets a partir del envío de 15:56 h: una fila nueva en Solicitudes!A1:P10, ID con prefijo FORM-TEST-, tipo Industrial, modo TEST, aviso SIMULADO, ambas columnas ENVIADO; dos mensajes en INBOX/SENT del administrador a las 15:56:05 y 15:56:07, mismo folio. Registro previo de 15:21 conservado. Total: dos filas sintéticas y cuatro correos de prueba. Sin destinatarios externos en los mensajes verificados.
- PASS para el camino exitoso de extremo a extremo Forms → activador → Sheets → dos correos al administrador. No equivale a validar entrega externa, seguridad pública, concurrencia, duplicados o fallas parciales.
- Se indicó ejecutar cerrarPruebaFormulario para retirar el activador TEST y despublicar; ejecución y estado final de acceso no confirmados. Verificar cierre antes de sustituir código o abrir recepción real. No copiar IDs, direcciones, folios exactos ni datos de respuestas a Git.

## Único incremento siguiente — Preview v0.3 / captación mínima

Conservar mismo Forms, Sheets, esquema de 16 columnas, identidad, frontend React/Vite y servicios Google existentes. No abrir ciclos separados de migración por cada cambio ni crear CRM/CMS/backend/domino nuevo. Separar la actualización del script de la activación pública, no crear proyectos adicionales. Usar un solo checkpoint de implementación y una revisión final proporcional.

1. Consolidar una versión de Apps Script a partir de v0.3 TEST, previa inspección del archivo fuente y copia privada. Retirar la restricción a la respuesta sintética exacta solo en modo comercial autorizado. Configurar destinatarios y Reply-To en propiedades privadas; confirmación al correo validado del solicitante y aviso al responsable designado, con respuesta humana. No inventar/copiar direcciones privadas a Git; copia a familiares solo con confirmación. Mantener IDs de respuesta, folio único, persistencia previa al envío, bloqueo/deduplicación, estados de envío, límite de cuota y revisión manual de fallas ambiguas. Validar campos/longitudes y neutralizar fórmulas; control de abuso proporcional (límites de envío por día y por destinatario, suspensión y seguimiento de cuota). En modo TEST todos los correos se redirigen al administrador; no emitir nuevos envíos sin acción autorizada. Un activador para operación; no duplicarlo.
2. En el mismo incremento preparar aviso de privacidad para revisión competente: responsable y domicilio/contacto confirmados, finalidades, datos, derechos y medios de ejercicio, retención y transferencias/servicios aplicables. Sustituir aviso provisional en Forms y vincular desde la web; registrar versión aceptada. No activar hasta aprobar texto y verificar acceso privado a Sheets, conservación/borrado, copia recuperable y destinatarios. No pedir adjuntos ni datos sensibles.
3. Codex: integrar el mismo Google Form mediante enlace oficial de encuestado o iframe soportado, privilegiando una integración visual limpia, accesible y con alternativa de apertura; no replicar el formulario React ni usar endpoints no documentados de Forms si no es necesario. Mantener contacto desactivado/preview hasta aprobación. No exponer URL de edición, IDs privados de configuración, credenciales ni datos reales. La URL pública de encuestado solo se incorporará al autorizar la publicación.
4. Una ronda enfocada de QA: prueba sintética de la nueva versión en modo TEST con destinatario controlado; verificar registro, tipo, folio, confirmación y aviso, duplicado, dato inválido, cuota/falla simulada y desactivación; validar permisos, aviso, responsive y enlaces. Usar mocks para fallas cuando sea suficiente y no duplicar pruebas previas sin cambios. Registrar PASS/FAIL/NOT_RUN. Solo tras autorización expresa y gates WEB-012/013: habilitar destinatarios reales, publicar y comprobar sitio público y flujo con una solicitud de control autorizada. No afirmar publicación verificada solo por Actions: el usuario reportó ver la versión anterior/sin formulario; rama canónica contiene FRACXA y contacto provisional, smoke test público pendiente. Distinguir v0.2 sin captación de v0.3 candidata con captación.
5. Mantener P2/P3 pendientes en paralelo y P4/P5 abiertos hasta cumplir gates. Sin nuevas dependencias, servicios de pago o infraestructura para este MVP.

Documentación únicamente; no se modificó script en Google, formulario, hoja, permisos ni frontend en este checkpoint. No se repitieron pruebas de correo. Playbook global local no accesible desde conector; aplicar AGENTS.md/WORKFLOW.md. Build, navegador y git diff --check local NOT_RUN. Cierre de TEST y copia privada independiente pendientes.

## CP-WEB-012 — Integración de contacto en preview

El usuario reporta preparación v0.4 PASS sobre los mismos recursos: nueve preguntas, dieciséis columnas, un activador TEST, formulario sin publicar y sin envíos en la preparación. El E2E exitoso anterior corresponde a v0.3. No se verificó ni modificó la cuenta Google desde este incremento.

Se eligió enlace directo al formulario existente. La configuración de sitio queda vacía hasta autorización del enlace público de encuestado. Contacto y footer enlazan al apartado local `#aviso-de-privacidad`. La preview muestra un marcador de aviso pendiente y el CTA deshabilitado.

**Activación manual pendiente.** El administrador debe validar el circuito v0.4 TEST con acceso restringido, una solicitud sintética, una fila nueva y dos correos al administrador. Comprobar duplicados, datos inválidos, cuota/falla y suspensión; despublicar tras la prueba. Revisar privacidad, permisos, retención y tratamiento por el proveedor. Antes de abrir solicitudes, aprobar y comprobar la accesibilidad pública del aviso vigente, completar la configuración privada y autorizar expresamente la operación y el enlace. Ante una incidencia, suspender la captación y mantener el CTA deshabilitado.

PASS local: lint, typecheck, build, diff y Chrome a 390/1440 px (CTA deshabilitado, ambas anclas con Enter, foco en el título y continuación con Tab al footer, sin overflow). Integración real, E2E v0.4 y verificación pública: NOT_RUN. WEB-012/013 abiertos.

### CP-WEB-012 — Complemento de administración y revisión remota (2026-12-09)

- Instalación v0.4: captura de prepararVersionConsolidada a las 16:08 h, PASS instalación (mismos recursos, 9 preguntas, 16 columnas, un activador TEST y formulario despublicado). El código de preparación reemplaza los activadores propios anteriores; cierre independiente v0.3 no acreditado. No equivale a E2E v0.4 PASS.
- Destinatarios comerciales y Reply-To definidos por el usuario e introducidos en propiedades privadas según captura; persistencia del guardado aún no comprobada. Administrador como responsable del tratamiento y contacto de privacidad; atención comercial a cargo de responsable designado. No publicar valores personales en documentación técnica.
- Aviso integral y simplificado v1.0: texto, responsable, domicilio autorizado, correo de privacidad y plazo propuesto de 12 meses para prospectos no convertidos aprobados por el usuario en conversación. Aprobación interna no equivale a dictamen de cumplimiento. Verificar condiciones del proveedor Google, acceso, confidencialidad, retención/borrado, recuperación y guardado de PRIVACY_VERSION/URL/SUMMARY; aviso definitivo y URL pública aún no implementados. Conservar fuente del aviso y configuración en privado hasta autorización de publicación.
- Revisión remota del incremento de Codex efb9eaf: PR #26 abierto, no merge; App.tsx, siteConfig.ts y styles.css incorporan CTA condicional por respondentUrl (vacío), enlace directo y ancla de privacidad provisional. No se repiten pruebas locales PASS reportadas por Codex; no se inspecciona servidor localhost desde el conector. Mantener elección de enlace directo y evitar rediseño o un segundo formulario.
- Siguiente acción: comprobar propiedades privadas y MODE TEST, publicar solo con acceso restringido al administrador y enviar una sola respuesta sintética idéntica a la prueba anterior. Contrastar nueva fila FORM-TEST, folio coincidente, tipo Industrial, M/N ENVIADO, dos correos exclusivos al administrador. Despublicar manualmente después; verificar modo/activador antes de preparar LIVE. Usar evidencia local existente de controles negativos y pruebas focalizadas faltantes, sin dar por aprobada seguridad en producción. Conservar límites y cierre de WEB-012/013. No ejecutar prepararOperacionComercial hasta aprobar condiciones y verificar aviso público; habilitar CTA y enlace autorizado en un solo cierre de configuración, sin más cambios de diseño. No repetir sustitución del script salvo defecto.
- Esta actualización documental no cambia frontend, Apps Script, formulario, hoja, permisos ni publicación. No incluye aviso con datos personales, enlaces de edición/encuestado restringido ni identificadores privados. No se ejecutan pruebas npm o navegador (solo documentación); playbook global local no accesible.

## CP-WEB-013 — Candidata v0.3 local

El usuario confirma E2E v0.4 PASS, funcionamiento de Sheets y Gmail, destinatarios comerciales configurados y captación suspendida en OFF. No se repitieron envíos. El aviso integral v1.0 está aprobado para esta revisión; la autorización para publicarlo junto con el enlace de encuestado sigue pendiente.

En el equipo preparado, ejecutar `npm run dev -- --mode candidate --host 127.0.0.1 --port 5197`. Solo este modo de desarrollo carga los valores privados de la configuración local ignorada por Git. El build ordinario conserva el marcador público. El CTA se habilita únicamente al servir el modo candidate con un enlace configurado; abre otra pestaña. En cualquier build queda deshabilitado. El aviso usa details/summary: cerrado al cargar sin su ancla; contacto y footer lo abren y llevan el foco al resumen. Revisar la fecha efectiva y el aviso público al autorizar publicación y antes de abrir solicitudes.

## CP-WEB-014 — Publicación v0.3 y prueba LIVE restringida (2026-12-09)

- Usuario aprobó candidata visual y publicación del aviso integral v1.0. Configuración productiva terminada localmente tras límite de Codex: commit `fc47ebd`; builds ON/OFF con valores ficticios, lint, typecheck y diff PASS. Secrets del aviso y enlace y variable de captación configurados fuera de Git; no copiar valores privados.
- PR #26 integrado en `801acb7`. Actions 48427540590: build/deploy SUCCESS. Captura de usuario confirma sección de contacto y aviso integral visibles en web pública, CTA OFF. No se verificó independientemente todo el contenido publicado.
- E2E v0.4 TEST 16:33: una fila nueva, folio coincidente y dos mensajes recibidos por administrador; registros previos conservados. Suspensión OFF PASS por captura 16:37.
- Preparación LIVE 17:10 PASS según registro. A las 17:13 se verificó una solicitud de control con folio comercial, aviso LEÍDO 1.0, modo LIVE y ambos envíos registrados en Gmail/Sheets. El responsable comercial confirmó recepción de su aviso. Entrega de confirmación al solicitante no acreditada: se introdujo una dirección de prueba que no consta bajo control del usuario. No reenviar.
- Usuario solicita nuevo despliegue del CTA. Se registra este checkpoint documental para disparar workflow de la rama canónica; no se cambia código ni configuración de Google. Usuario mostró variable CAPTURE en edición con valor true; guardado no verificable desde conector. Comprobar resultado de Actions y botón público. Mantener Google Forms restringido para comprobación: apertura a clientes reales no autorizada por esta acción.
- WEB-012/013 siguen abiertos: condiciones de Google y GitHub Pages para uso comercial, retención/borrado y recuperación, pruebas negativas pendientes, permisos finales y entrega al solicitante. No declarar Production v1.0 ni captación pública validada. Cierre de emergencia: suspenderCaptacion y CAPTURE=false seguido de despliegue. El playbook local no está accesible; no se repiten pruebas ni se incluyen datos personales.

### Consolidación CP-WEB-014 — cierre técnico y handoff (2026-12-09)

**Alcance aceptado:** primer MVP de recepción de solicitudes, sin segundo formulario, backend propio, CRM, nuevos servicios ni cambios a identidad aprobada. Se termina la implementación del camino funcional exitoso y se conserva el gate de apertura comercial. El sitio mantiene su etiqueta de demo. No se incorpora WhatsApp al alcance.

| Evidencia | Resultado | Fuente y límite |
|---|---|---|
| Aprobación visual final | PASS | Usuario aprobó CTA y aviso colapsable; Codex CP-WEB-013, commit 389ef07 |
| Configuración de producción | PASS | Salida local: builds ON/OFF con valores ficticios, lint, typecheck, build y diff; commit fc47ebd |
| Primera publicación v0.3 | PASS | PR #26 merge 801acb7; Actions 48427540590, build/deploy SUCCESS |
| Redeploy con CTA | PASS | Commit 328ad50; Actions 48429461847, build/deploy SUCCESS verificado directamente |
| Página pública y CTA | PASS | Captura del usuario: nuevo CTA activo, aviso cerrado por defecto; captura posterior de Forms desde CTA, con aviso simplificado y enlace integral; cuenta del administrador iniciada |
| E2E desde web, LIVE | PASS camino exitoso | 17:24 h: usuario reportó envío de control desde web; lectura Sheets/Gmail confirma una fila LIVE, folio FRACXA-REQ-, tipo Comercial, servicio Proyectos, LEÍDO 1.0 y ambas columnas ENVIADO; folio coincide en hoja y mensajes; confirmación al correo introducido a 17:24:06 y aviso comercial a 17:24:08 |
| Recepción de correos | PASS en pruebas de control distintas | Usuario confirmó recepción comercial de la prueba 17:13 y recepción de confirmación en su cuenta corporativa de la prueba 17:24. No se acredita recepción de aviso comercial de la segunda prueba ni entrega al destinatario de la primera confirmación |
| Diagnóstico de ausencia en Gmail personal | Resuelto | No hubo fallo de envío: LIVE confirma al correo declarado en la solicitud, avisa al responsable comercial y no copia al remitente por defecto |
| Base de solicitudes | PASS persistencia | Cinco filas de control observadas en lectura posterior: tres TEST y dos LIVE; no son prospectos reales. Hoja privada con propietario único comprobada previamente; revalidar acceso antes de apertura |
| Acceso anónimo / terceros | NOT_RUN | La captura del formulario tiene sesión iniciada; no prueba permisos públicos ni ausencia de requisito de inicio de sesión |
| Duplicados, abuso, cuotas y fallos parciales | NOT_RUN integral | Existen controles en el código; no se acredita comportamiento integral bajo concurrencia, errores o carga. ENVIADO no significa entrega |
| Cumplimiento y continuidad | OPEN | Condiciones de uso Google personal/GitHub Pages, aplicación de retención y borrado, copia recuperable y autorización comercial pública |

**Configuración operativa (sin valores personales):** en Apps Script, conservar ADMIN_EMAIL, NOTIFY_EMAIL, REPLY_TO, PRIVACY_VERSION, PRIVACY_URL, PRIVACY_SUMMARY y las propiedades internas del formulario, hoja y activador; MODE LIVE es independiente de publicación y permisos. El aviso v1.0 fue aprobado y su publicación expresamente autorizada. No modificar manualmente identificadores ni MODE. El registro guarda versión del aviso; aceptación de lectura no constituye por sí sola verificación de cumplimiento legal.

**Publicación y mantenimiento:** workflow .github/workflows/deploy.yml, rama agent/initial-mvp. Secrets de repositorio FRACXA_PAGES_NOTICE y FRACXA_PAGES_FORM, variable de repositorio FRACXA_PAGES_CAPTURE (true habilita CTA, false lo deshabilita tras nuevo build). FRACXA_PAGES_REQUIRED se fija en el workflow y exige aviso. Los valores del aviso y enlace cuando se incluyen en el bundle son públicos, aunque procedan de secrets; nunca almacenar credenciales allí. No agregar commits de configuración por cada cambio. Para aplicar una variable ejecutar Validate and deploy MVP en la rama canónica y comprobar build/deploy y navegador. No usar los IDs de edición en el frontend.

**Suspensión y recuperación:** ejecutar suspenderCaptacion en Apps Script para pasar a OFF, despublicar y retirar activador propio; conservar filas y propiedades. Configurar CAPTURE=false y relanzar workflow para ocultar el canal; deshabilitar CTA por sí solo no cierra un enlace previamente conocido. Recuperar referencia de código de publicación 328ad50 (run 48429461847), o versión previa 86e2ec1 si procede, sin revertir o forzar ramas automáticamente. La reproducción del build requiere valores externos autorizados; una referencia Git no respalda por sí sola Sheets, Forms o Apps Script. Conservar copia privada de código v0.4, aviso, configuración y datos con acceso restringido; restauración pendiente de prueba.

**Próxima acción:** cerrar revisión WEB-012 y criterios faltantes WEB-013 con verificación de condiciones de proveedores, acceso, retención/borrado, respaldo y pruebas negativas proporcionadas; decisión explícita de apertura y una comprobación de acceso de terceros sin recopilar datos reales prematuramente. No repetir el desarrollo ni la prueba exitosa salvo cambio o defecto. No dar por hecha autorización de captación pública por el despliegue del CTA. Si se requiere impedir acceso hasta el gate, utilizar restricción de encuestados o suspenderCaptacion; estado final de permisos no verificado aquí.

**Persistencia:** actualización exclusivamente Markdown en rama canónica; se conservan los checkpoints históricos. Se utiliza [skip ci] para evitar redeploy innecesario; la versión servida continúa identificada por el run anterior. No se realizan nuevos envíos ni cambios a Forms, Sheets, Apps Script, variables o permisos. Validación documental, revisión de privacidad y comparación remota; npm, navegador independiente y git diff --check local NOT_RUN. Playbook global local no accesible; AGENTS.md y WORKFLOW.md versionados aplicados.

## Referencia funcional del canal WhatsApp — CP-WEB-022 / DEC-WEB-014

Google Forms aprobado CP-WEB-011/014 es referencia funcional: un proceso comercial, dos entradas, una base Sheets. Conservar nueve preguntas como referencia sin exigir todas por chat. Homologar siete categorías y servicios múltiples; comprobar opciones exactas del formulario vigente antes de implementar. Reutilizar lógica Apps Script/Gmail mediante interfaz privada a definir; escritura directa en Sheets no dispara activador Forms. Mantener 16 columnas A:P y revisar propuesta Q/R antes de cambiar. Datos mínimos, aviso, atención humana, motor propio de reglas sin IA; sin otro formulario ni CRM. [Plan WhatsApp v1.7](WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12). No se modifican formulario, script, hoja, permisos, web ni publicación. WEB-012/013 siguen abiertos.

## CP-WEB-036 — Estado del circuito Forms (2026-12-12)

Google Forms conserva posición principal, enlace original y circuito Apps Script/Sheets/Gmail; E2E LIVE de control previo PASS, no repetido. CTA WhatsApp nativo independiente y aviso integral v1.1 publicados con autorización CP-WEB-034, ajuste CP-WEB-035; folio/confirmación solo Forms, chat humano sin escritura automática en Sheets. El aviso público integral v1.1 es vigente; no se presume actualización de propiedades del script, etiqueta de versión guardada en Forms ni cierre de WEB-012/013. Revisar coherencia de versiones del circuito Forms cuando corresponda, sin cambiar configuración en este checkpoint. [Plan maestro v2.6](WEB-019-WHATSAPP-CAPTURE-MVP.md#29-cierre-del-cta-nativo-y-handoff--cp-web-036-2026-12-12).
