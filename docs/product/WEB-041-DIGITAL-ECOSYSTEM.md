# WEB-041 — Ecosistema digital e integración de canales comerciales

**Versión:** 1.2 · 2026-12-18 · **IN_PROGRESS — WEB-041-A DONE; B DONE (homologación básica de Facebook, alcance aceptado; QA visitante/móvil pendiente); C–E PROPOSED**.
**Decisión:** [DEC-WEB-026](../decision-log.md#dec-web-026--ecosistema-digital-e-integración-de-canales-comerciales-2026-12-18) — alcance documental aprobado expresamente por el responsable el 18/12/2026.
**Checkpoint vigente:** [CP-WEB-064](CHECKPOINTS.md#cp-web-064--homologación-básica-de-facebook-web-041-b-2026-12-18), [resultado consolidado §8](#8-homologación-básica-de-facebook--cp-web-064-2026-12-18). [CP-WEB-063 §7](#7-inventario-consolidado--cp-web-063-2026-12-18) conserva el inventario histórico, CP-WEB-062 la incorporación. A/B cerradas en sus alcances, no integración de cuentas ni cierre de gates externos.

## 1. Propósito y límite

Coordinar la presencia digital de FRACXA — dominio/sitio, Meta Business Suite, Facebook, WhatsApp Business e Instagram si se decide incorporarlo — con una identidad consistente, administración segura y una ruta comercial común. Es una línea transversal (P2/P3 para identidad y presencia; interfaz con P4/P5 para captación); no es una nueva fase P8, un nuevo repositorio, un CRM ni una nueva arquitectura técnica.

Reutilizar WEB-003/004/040 (identidad), WEB-005/006/007 (contenido), WEB-009 (dominio/hosting), WEB-010/012/013 (captación, privacidad y seguridad), WEB-021-NATIVE (atención directa), WEB-019/020/021 (integración WhatsApp y automatización, actualmente bloqueadas) y WEB-014/015 (gestión futura). Mantener las fuentes rectoras por tema; este documento coordina, no sustituye decisiones ni gates.

## 2. Baseline auditada y evidencia inicial (CP-WEB-062, histórica)

Auditoría remota de solo lectura sobre rama canónica `agent/initial-mvp`, commit `7d61b67576cd3aaa195ab78a54c081a8d332b7b4`, sin PR abiertos al consultar. Inventario de documentos, reglas, árbol, backlog y decisiones; no auditoría directa de paneles ni verificación de permisos. Capturas aportadas por el responsable el 18/12/2026, resumidas sin identificadores ni originales en Git público:

| Activo / antecedente | Evidencia y estado distinguido | Pendiente |
|---|---|---|
| Dominio y sitio | CP-WEB-060/061: transporte y redirecciones PASS documentados; dominio fracxa.com verificado en Meta por TXT; publicación intermedia, no Production v1.0 | WEB-009: QA final, aceptación y DNSSEC conforme a su plan; verificación jurídica diferida |
| Página Facebook FRACXA | Captura Meta Business Suite muestra página empresarial y opción de conectar Instagram; portada y foto de perfil no configuradas en la captura | Acreditar titularidad, portafolio, permisos, datos visibles y vínculos |
| WhatsApp Business | Captura muestra logo y descripción comercial; ubicación general Monterrey; errata en nombre visible ya documentada en CP-WEB-029. Recepción/respuesta manual PASS histórica, CTA WEB-021-NATIVE DONE | Verificar vínculo con portafolio y WABA, campos actuales y procedencia del logo; no modificar nombre, horarios ni perfil por ensayo |
| Instagram | Opción de conexión visible; no se acredita cuenta profesional existente ni vínculo | Decidir necesidad y disponibilidad; no crear por defecto |
| Kapso y WABA | WEB-019-SB DONE (transporte Sandbox); G1 empresarial NO-GO; WA-INC-004/005 OPEN, caso combinado recibido según Kapso; CP-WEB-041 y pausa DEC-WEB-019 | Revisar soporte el 20/12/2026 según plan vigente; sin rebind, pruebas de envío o pagos |
| Captación | WEB-010: Forms → Apps Script → Sheets privado/Gmail, E2E LIVE de control PASS histórico; WEB-012/013 abiertos | Conservar ruta principal; no ampliar captación por este alcance |
| Identidad y contenidos | WEB-003/004/040 aprobados; CONTENT_REGISTER rige derechos, contexto y publicación. Recursos de demo son conceptuales | Derivados sociales y textos aprobados antes de publicación; no inventar obras, trayectoria ni cobertura |

Que se vea una página en Business Suite no acredita control pleno del portafolio/WABA ni que sean activos de la misma entidad. Dominio verificado no equivale a empresa legalmente verificada ni habilita API. No inferir datos no visibles ni tomar una captura histórica como estado en vivo.

## 3. Arquitectura de coordinación (sin implementación)

- Identidad y contenido centralizados documentalmente; sitio y perfiles coherentes en datos publicables aprobados. Facebook aporta presencia; Instagram es opcional; WhatsApp nativo conserva atención humana secundaria.
- Meta Business Suite: usar funcionalidades nativas autorizadas para administrar perfiles y programar contenidos de Facebook/Instagram cuando estén configurados. No crear un scheduler propio ni conectores/API por defecto. Las reglas de contenido de WEB-005/006/007 y el registro editorial aplican también a redes.
- Captación: conservar Forms como ruta principal y WhatsApp como secundaria según DEC-WEB-016. Las consultas de redes podrán dirigirse a canales ya autorizados solo tras revisar alcance, privacidad, permisos y aceptación. No almacenar conversaciones ni leads en Git; no crear otro formulario, CRM, base de datos o motor de reglas.
- Kapso permanece como transporte API preferente condicionado a G1. La automatización y operación general permanecen en WEB-019/020/021 y WEB-012/013; no se duplican en WEB-041. Un único registro comercial existente (Sheets privado) con notificaciones Gmail, no sincronización automática prometida. CRM futuro independiente de Meta (WEB-014/015).
- Vínculos nativos entre activos y códigos de confirmación son distintos del onboarding/API Coexistence. Verificar documentación vigente y efectos antes de actuar; no utilizar un código, QR, token o conexión como diagnóstico o bypass de restricciones.

## 4. Etapas y gates de aceptación

| Etapa | Alcance / entregable | Criterio de cierre y dependencias | Estado vigente |
|---|---|---|---|
| WEB-041-A | Inventario de activos, portafolio, titularidad, administración y relaciones (solo lectura) | Matriz de activos y vínculos, evidencia fechada y sanitizada, titularidad/permisos confirmados o marcados PENDING, riesgos y siguiente acción acotada; no exigir cambios para cerrar lectura | DONE — CP-WEB-063, hallazgos abiertos en §7 |
| WEB-041-B | Homologar identidad, datos comerciales, perfil, foto y portada; preparar recursos y textos | Brief y logo WEB-003/004/040, datos publicables verificados y derivados aprobados; configuración de Facebook solo con autorización; cualquier cambio WhatsApp/WABA sujeto a pausa y gate vigente | DONE — CP-WEB-064, configuración básica y aceptación de recursos; reservas §8, no QA visitante/móvil |
| WEB-041-C | Verificar y, si procede, vincular activos y validar rutas de contacto | A y B revisadas; documentación oficial vigente, permisos, riesgos, costo, recuperación y autorización específica; evidencia antes/después sin afectar canal nativo. Decisión separada para Instagram. Vínculos WABA/roles/proveedores no se ejecutan durante la pausa | PROPOSED |
| WEB-041-D | Calendario y borradores editoriales; utilizar planificador nativo si procede | Contenidos y derechos aprobados conforme a CONTENT_REGISTER, responsables y frecuencia acordados, aprobación de programación/publicación y revisión de resultado. Preparación sin publicar puede avanzar en paralelo | PROPOSED |
| WEB-041-E | Coordinar entradas comerciales y atención humana con rutas existentes | Compatibilidad WEB-010/012/013 y alcance autorizado; cualquier automatización deriva a WEB-019/020/021 y solo progresa tras G1/G2/G3 | PROPOSED |

No sustituir gates de WEB-009 ni alterar el orden de DEC-WEB-012 para segundo dispositivo. A está cerrada como inventario de lectura, no como solución de hallazgos pendientes; B está cerrada para homologación básica Facebook aceptada, sin acreditar QA visitante/móvil ni homologación de WhatsApp. C–E permanecen PROPOSED y solo avanzan por sus autorizaciones específicas. Si falta acceso o aparece una acción crítica, parar en lectura y solicitar al responsable decisión.

### Matriz mínima para WEB-041-A

Una fila por activo existente: tipo y nombre publicable, plataforma, portafolio/titularidad (confirmada/PENDING), acceso administrativo y rol (sin datos personales), vínculos observados, estado de verificación (dominio/empresa/WABA por separado), última evidencia/fecha, riesgo, acción propuesta y dependencia. Separar página, perfil de Instagram, portafolio, WABA, número empresarial, socio Kapso y sitio/dominio; no registrar identificadores de cuenta en el Git público. Registrar solo lo que se vea o sustente; si no se puede acceder, NOT_VERIFIED/PENDING. No crear activos para completar inventario.

## 5. Control operativo y privacidad

- Durante la pausa acordada, mantener activos y método de conexión existentes. No cambiar roles, titularidad, permisos, nombre WhatsApp, vinculación, facturación, socios o número; no probar envíos ni registrar de nuevo. No crear tokens, apps, nuevos proveedores, publicidad, Meta One, catálogos, campañas ni pagos. La revisión del 20/12 es manual y no garantiza resolución.
- No modificar Cloudflare/Spaceship, TXT Meta, NS, DNSSEC, Worker ni publicación web por WEB-041; conservar WEB-009 y su QA/revalidación propios. No repetir pruebas PASS sin cambio o evidencia de falla.
- Antes de una operación crítica, aplicar DEC-WEB-018/019, WORKFLOW y AGENTS: alcance, fuente vigente, permisos mínimos, impactos, costo, reversibilidad comprobada y autorización. El titular ejecuta confirmaciones/códigos privados, no se comparten ni registran. No automatizar el alta o manipular restricciones.
- Aplicar [DATA_CLASSIFICATION](../company-memory/DATA_CLASSIFICATION.md), [CONTENT_REGISTER](CONTENT_REGISTER.md) y WEB-012: originales de capturas, IDs de activos, referencias privadas de soporte, números, datos personales, tarjetas, tokens y clientes quedan en custodia privada autorizada, no en Git, issues, PR, logs o imágenes. Decidir custodia cuando proceda; no presuponer la memoria jurídica como almacén comercial.
- Separar preparación editorial, publicación, vinculación, pruebas, implementación y aceptación. Aprobación documental no autoriza anuncios, gasto, nueva recolección ni cambios críticos.

## 6. Reanudación

1. Consultar este plan, [BACKLOG](BACKLOG.md), [CHECKPOINTS](CHECKPOINTS.md) y la [decisión](../decision-log.md#dec-web-026--ecosistema-digital-e-integración-de-canales-comerciales-2026-12-18).
2. Recuperar inventario cerrado CP-WEB-063 (§7) y homologación Facebook CP-WEB-064 (§8); no repetir consultas, regenerar recursos aprobados ni buscar el activo unknown por ensayo y error. Conservar pendiente QA visitante/móvil, correo corporativo y datos no validados. No interpretar el teléfono de contacto como vinculación de WhatsApp.
3. Proponer WEB-041-C: revisar en solo lectura página principal y vínculo página/dominio por necesidad real. Antes de cada cambio, presentar fuente oficial vigente, alcance, permisos, efectos, costo, reversibilidad y autorización específica; decidir si Instagram aporta valor, no añadirlo por defecto. No modificar WhatsApp/WABA, roles, facturación, socios, nombre ni conexiones durante la pausa. C–E PROPOSED.
4. En paralelo, preservar reanudaciones de [WEB-009](WEB-009-DOMAIN-HOSTING.md) y [WEB-019](WEB-019-WHATSAPP-CAPTURE-MVP.md) según sus fuentes vigentes. No cambiar las prioridades o fechas por esta incorporación.

Referencias rectoras: [brief WEB-003](WEB-003-BRIEF-FRACXA.md), [WEB-040](WEB-040-LOGOTIPO-TURQUESA.md), [Registro de contenido](CONTENT_REGISTER.md), [Arquitectura](ARCHITECTURE.md), [captación Forms WEB-010](WEB-010-LEAD-CAPTURE-MVP.md), [WhatsApp WEB-019/020/021](WEB-019-WHATSAPP-CAPTURE-MVP.md), [Roadmap](../product-roadmap.md), [Workflow](WORKFLOW.md). No generar protocolos o planes adicionales sin necesidad.

## 7. Inventario consolidado — CP-WEB-063 (2026-12-18)

**Alcance y resultado:** el responsable navegó Configuración de Meta Business Suite y aportó 23 capturas (E01–E23) el 18/12/2026; agente revisó visualmente, sin acceder directamente a paneles ni ejecutar acciones. A01–A08 inventariadas (8/8) y WEB-041-A DONE con reservas explícitas; WEB-041 IN_PROGRESS, B–E PROPOSED. No fue necesario resolver todos los hallazgos para concluir la lectura. No se acreditan cambios de configuración; las capturas originales permanecen en la conversación/archivos compartidos, no se incorporan a Git público ni se asegura custodia externa permanente. Referencias E son correlativas locales a CP-WEB-063, no identificadores de plataforma.

### 7.1 Matriz de activos y vínculos

| Activo | Titularidad y acceso observado | Relaciones y estado | Pendiente / acción propuesta |
|---|---|---|---|
| Portafolio FRACXA | Identificado en Ajustes; historial indica creación 12/12/2026; una persona visible (responsable), acceso total y finanzas visualización/administración, usuario activo | 2FA obligatoria para administradores; página principal ninguna; sitio www.fracxa.com declarado; verificación de empresa Sin verificar | Validar datos comerciales; proponer designación de página principal si aporta valor; confirmar correo administrativo y controles de recuperación con autorización. No acreditar constitución legal |
| Página Facebook FRACXA | Meta muestra Propiedad de portafolio FRACXA; 1 persona (responsable) con acceso total; 0 socios asignados | 0 activos conectados visibles en la pestaña; aún sin página principal en portafolio; imagen genérica y portada faltante según captura inicial previa | WEB-041-B: preparar identidad original/portada/texto/datos y aprobar antes de configurar. WEB-041-C: evaluar vínculo directo con WhatsApp y otros activos; no asignar Kapso a Facebook por defecto |
| Instagram | Ninguna cuenta añadida al portafolio | No hay cuenta vinculada visible; no demuestra inexistencia fuera de este portafolio | Opcional, decidir necesidad y si ya existe perfil; sin crear/conectar por inferencia |
| Activo de número WhatsApp | 1 número visible perteneciente al inventario del portafolio; 1 persona con acceso total; 1 socio (Kapso) con control total | Estado Conectado; calidad Unavailable; límite mostrado 250 clientes/24 h (no autorización ni prueba de entrega); pestaña Linked WhatsApp accounts sin otras cuentas vinculadas visibles; 1 cuenta de mensajes relacionada | Conservar número, acceso nativo y vínculo; nombre visible con errata previa no modificar durante pausa. No confundir ausencia en pestaña con falta de vínculo a la cuenta de mensajes |
| Cuenta de mensajes FRACXA | Aplicación WhatsApp Business; Meta muestra Propiedad de portafolio FRACXA; 1 persona con control total, 0 parcial, 1 socio Kapso con control total | Cuenta Aprobada; un número vinculado Conectado, MXN y America/Mexico_City; verificación empresa mostrada En curso / Iniciar verificación (no acredita trámite enviado); sin dirección en esta ficha; método de pago aún asociado | No modificar pago/configuración/dirección/nombre ni iniciar verificación. CP-WEB-041 prevalece: entrega API sin revalidar; WA-INC-004/005 OPEN; revisión manual 20/12, no garantía de desbloqueo |
| Socio Kapso | Único socio visible a nivel portafolio; aparece con acceso total a dos activos listados como Cuenta de WhatsApp: uno FRACXA y otro unknown | Control total corroborado en número WhatsApp y cuenta de mensajes. 0 usuarios del sistema propios visibles. No se observó YCloud como socio en listado portafolio | Preservar relación. No inferir de 0 usuarios propios una falla del proveedor, liberación de crédito anterior o necesidad de crear usuarios. Identidad exacta del activo unknown PENDING, ver §7.3 |
| Dominio fracxa.com | Meta muestra Propiedad de portafolio FRACXA y Verificado, 0 socios | 0 activos conectados en pestaña; Acceso al dominio muestra introducción a opciones de edición de enlaces de anuncios, con Continuar sin pulsar | No se ha verificado política efectiva; no es requisito para web actual ni justificación de conectar activos. Evaluar solo si necesidad autorizada; no asignar socio ni tocar hosting/DNS/TXT |
| Sitio www.fracxa.com | URL declarada en información del negocio; verificación Meta de dominio confirmada en capturas | WEB-009 CP-WEB-061: publicación intermedia y gates propios; no nuevas pruebas de HTTP/DNS | Preservar WEB-009 y su siguiente acción de QA/aceptación/DNSSEC; no repetir verificación ni redeploy por WEB-041 |

Indicadores complementarios: información del negocio contiene dirección/teléfono declarados (datos provisionales; no reproducidos), ubicación principal sin asignar, correo de contacto del responsable con confirmación pendiente; teléfono y WhatsApp de contacto del perfil administrativo no especificados (distintos del número comercial). Compartición de eventos de mensajes Cloud API y marketing desactivada en portafolio; identificación automática de eventos de pedidos/leads desactivada en activo WhatsApp; opción Contact book visible activa (botón Desactivar), revisar solo con privacidad/alcance. Permiso Meta One habilitado en opciones del negocio, no prueba suscripción, pago o verificación. Notificaciones de estado y categoría de plantillas activas; no se probó envío de correo. No publicar datos personales, métodos de pago, identificadores, originales de capturas ni referencias de soporte en Git.

### 7.2 Checklist y registro de evidencias

| ID | Control | Evidencias / resultado | Estado de auditoría |
|---|---|---|---|
| A01 | Portafolio e información del negocio | E01 visión general; E02–E03 información del negocio y opciones | DONE |
| A02 | Personas y permisos | E04 personas; E05 socios; E06 usuarios del sistema (0) | DONE |
| A03 | Página Facebook | E17 personas; E18 socios (0); E19 activos conectados (0) | DONE |
| A04 | Instagram | E20 listado sin cuentas añadidas | DONE — incorporación opcional pendiente |
| A05 | WhatsApp y cuenta de mensajes | E07 resumen; E08 personas; E09 socios; E10 linked WhatsApp accounts; E11 cuentas de mensajes; E12 resumen cuenta de mensajes; E13 personas; E14 socios; E15 número conectado; E16 preferencias | DONE — no revalidación API |
| A06 | Socios/Kapso | E05, E09, E14 y relación E11/E15; ambos roles corroborados, unknown no identificado | DONE con reserva; incidencia técnica/financiera permanece abierta |
| A07 | Dominio y relaciones | E21 dominio verificado/socios (0); E22 activos conectados (0); E23 acceso al dominio pantalla informativa; contraste E02/E19 | DONE — política efectiva no comprobada |
| A08 | Consolidación | Matriz y recomendaciones de §7, 23 capturas analizadas; sin cambios operativos | DONE |

### 7.3 Hallazgos, prioridades y límites de interpretación

1. **Control de activos:** propiedad del portafolio sobre página, cuenta de mensajes y dominio en las pantallas Meta; control total de responsable sobre portafolio, página, activo de número y cuenta de mensajes. No significa verificación legal ni envío API aprobado. Un único administrador visible implica concentración de recuperación; presentar revisión de correo y continuidad, no agregar personas/roles durante pausa.
2. **Relaciones:** número y cuenta de mensajes están vinculados mutuamente según E11/E15 y ambos muestran Kapso. Página Facebook y dominio no muestran activos conectados en sus pestañas. No acreditar ausencia absoluta de vínculos que pudieran mostrarse en otros paneles; no es causa demostrada de 131031 ni justificación de conectar por ensayo.
3. **Activo unknown:** E05 muestra dos activos bajo Cuenta de WhatsApp con control total de Kapso; E07–E11 solo un número visible; E12–E16 una cuenta de mensajes identificada. Son objetos distintos, hipótesis de representación/etiqueta del segundo; no se demuestra correspondencia del unknown, segundo número, cliente ajeno, residuo YCloud ni causa del error. PENDING; conservar sin eliminar/renombrar/revocar/rebind; consultar soporte existente si resulta necesario tras pausa y no duplicar casos.
4. **Verificación y finanzas:** dominio Verificado; portafolio empresa Sin verificar, ficha de mensajes En curso / Iniciar verificación; no acreditar envío de documentos o resolución. Método de pago todavía visible asociado E12; saldos/cargos/autorizaciones no comprobados. WA-INC-005 OPEN prioritario y WA-INC-004 OPEN, G1 NO-GO. Revisión del 20/12 según DEC-WEB-019; no abrir configuración de pagos ni realizar pruebas, cambios o pagos ahora. Estado Conectado, cuenta Aprobada y límite no prueban entrega API.
5. **Identidad:** página principal sin asignar, Facebook sin logotipo/portada según captura inicial previa, nombre comercial y datos a homologar siguiendo WEB-003/004/040 y CONTENT_REGISTER. Errata WhatsApp ya conocida CP-WEB-029: diferir cambios hasta autorización/gate. No utilizar imágenes conceptuales como proyectos reales.
6. **Oportunidades opcionales:** Instagram sin añadir; decidir cuando exista necesidad y contenido. Conectar dominio a página o controlar edición de enlaces solo si la función, efectos, necesidad y reversibilidad se justifican; no es requisito de publicación intermedia ni garante de captar clientes. No asignar socios adicionales a Facebook/dominio ni activar campañas, Meta One o intercambio de datos por conveniencia.

### 7.4 Propuesta histórica al cierre del inventario (no autorización)

Preparar WEB-041-B con un paquete mínimo de identidad y datos publicables para Facebook: logotipo original aprobado, portada ajustada sin atribución falsa, descripción de Proyectos/Supervisión/Construcción, URL canónica y campos de contacto/cobertura solo si validados; mostrar propuesta antes de editar. Evaluación posterior de página principal, vínculos y correo/recuperación administrativos conforme a WEB-041-C y control crítico; Instagram opcional. Las modificaciones de WhatsApp, seguridad/permisos y facturación continúan fuera del alcance operativo actual. B–E PROPOSED; autorización específica de responsable antes de aplicar. WEB-009 y WEB-019 conservan fuentes rectoras, gates, fechas y controles; no nuevo despliegue, captación, pago, cambios de DNS ni reintento de Meta. No abrir otro subproyecto por hallazgo pendiente.

## 8. Homologación básica de Facebook — CP-WEB-064 (2026-12-18)

**Resultado y alcance:** WEB-041-B DONE para la configuración básica de identidad y datos publicables de Facebook acordada con el responsable. Este aprobó los recursos con una única corrección editorial (eliminar la leyenda inferior de la portada), aplicó portada, avatar y datos desde su sesión y aportó evidencia del resultado. Se revisaron 12 capturas de esta actividad (B-E01–B-E12) y los recursos aprobados. La dirección se verificó en el editor Business Suite; teléfono, enlace y presentación se corroboraron posteriormente en la vista de administración de Facebook. No se hicieron cambios en Meta por el agente documental. La vista de visitante no autenticado, móvil/tablet, funcionamiento de enlaces y contacto no fueron probados; son reservas, no resultados PASS. El cierre no acredita integración entre activos ni verificación jurídica, ni modifica el perfil de WhatsApp.

### 8.1 Fuentes rectoras y recursos de identidad

- [Brief WEB-003](WEB-003-BRIEF-FRACXA.md), [WEB-040](WEB-040-LOGOTIPO-TURQUESA.md) y [CSS vigente](../../src/styles.css): identidad FRACXA Ingeniería Civil, Montserrat (jerarquía) y Source Sans 3 (texto), azul profundo y turquesa. Tokens web pertinentes de la fuente actual: header #012139, navy-950 #041426, navy-900 #071D35, navy-800 #0B2A49, cyan-500 #10B9BD, cyan-300 #63D5D5, off-white #F6F8F8. No imponer una paleta nueva ni alterar el sitio.
- Portada: lema **Del terreno a la construcción.**; servicios **Proyectos · Supervisión · Construcción**; URL www.fracxa.com. Se compuso a partir del [logotipo original](references/FRACXA_logo_referencia_WEB040.png) (2172 × 724, sin redibujar) y medios conceptuales existentes [planeación](../../src/assets/fracxa/planeacion.webp), [supervisión](../../src/assets/fracxa/supervision.webp) y [nave](../../src/assets/fracxa/nave.webp). El responsable pidió quitar únicamente la leyenda inferior «Imágenes conceptuales»; se retiró sin cambiar el resto de la composición del máster. Siguen siendo recursos ilustrativos: no atribuir a FRACXA obras ejecutadas, clientes ni resultados reales; en futuros contenidos conservar contexto y derechos según [CONTENT_REGISTER](CONTENT_REGISTER.md).
- La portada instalada corresponde visualmente al recurso aprobado; la interfaz no permite acreditar hash del archivo servido por Facebook. Derivados finales preservados en archivos de la conversación/Library, no se duplican binarios en Git. Huellas SHA-256 de los archivos finales locales verificadas al checkpoint:

| Recurso | Dimensiones / peso | SHA-256 |
|---|---|---|
| FRACXA_Portada_Facebook_V01.jpg | 851 × 315, 98 733 bytes | `fde6eb49a04586d0cf5bd01155b789290f0eb43a9d31c9f6cf61753b4c7e35fa` |
| FRACXA_Portada_Facebook_V01_Master.png | 1702 × 630, 1 218 021 bytes | `57895b06ed362cd184d337b25e3c02064e22e89ed3974c3b2e429ee8d60ded1d` |
| FRACXA_Perfil_WhatsApp_Original.png | 1080 × 1080, recurso existente reutilizado para Facebook; variante circular disponible en Library | No se recalculó huella del avatar en este checkpoint; coincidencia visual del logo |

Se consultó durante la preparación la [orientación Meta para portada](https://es-la.facebook.com/business/learn/lessons/facebook-creator-page) y la [guía de marcación del IFT](https://www.ift.org.mx/sites/default/files/como_marcar.pdf#page=2). No confundir normalización del teléfono público con modificación del número registrado en WhatsApp. No se garantiza disponibilidad permanente de los archivos externos al repositorio; recuperar por nombre y comprobar huella antes de reutilizar.

### 8.2 Checklist de aceptación y evidencia

| Control | Resultado | Estado |
|---|---|---|
| B01 Recuperar logo, tipografía, paleta y recursos del sitio | Fuentes WEB-003/040, CSS y medios existentes; sin rediseño | DONE |
| B02 Proponer y aprobar portada | Responsable aprobó composición con eliminación de leyenda; versión corregida conservada | DONE |
| B03 Instalar portada y foto de perfil | B-E01 inicial sin recursos, B-E02 portada, B-E03 portada + avatar, B-E09 página Facebook en vista de administración | DONE |
| B04 Homologar presentación y categoría | «Soluciones integrales de ingeniería civil. Proyectos, supervisión y construcción.»; categoría Constructora conservada al no encontrar Ingeniería civil (B-E04–06, B-E12) | DONE |
| B05 Homologar sitio web y teléfono | URL https://www.fracxa.com/ guardada y visible como fracxa.com (B-E06–07, B-E11); teléfono comercial existente confirmado por responsable, normalizado +52 y 10 dígitos, visible en Información de contacto (B-E07, B-E10) | DONE |
| B06 Registrar dirección comercial existente | Responsable confirma la dirección ya registrada; guardada en editor de Suite (B-E07), sin reproducir domicilio ni validar ubicación/pin; no se corroboró en vista visitante | DONE para registro |
| B07 Revisar resultado de configuración | B-E08 cambio de sesión requerido por Facebook; B-E09 página gestionada, B-E10 contacto, B-E11 enlaces y B-E12 presentación/categoría; no implica cambio de roles | DONE para vista administrativa |
| B08 Consolidar pendientes y preservar gates | Checklist y recursos registrados, correo/horarios/QA visitante y vínculos separados; WA sin intervención | DONE |

B-E01–B-E12 son referencias locales correlativas al checkpoint, capturas del responsable (18/12/2026): B-E01 Suite antes, B-E02 portada, B-E03 avatar, B-E04 editor inicial, B-E05 categoría, B-E06 presentación/sitio, B-E07 teléfono/dirección, B-E08 cambio de cuenta, B-E09 página administrada, B-E10 contacto, B-E11 enlaces, B-E12 detalles. Originales en conversación/archivos compartidos, sin copiar capturas, identificadores, números, domicilio ni correos privados al repositorio. No hubo verificación independiente en panel ni auditoría de visitante.

### 8.3 Reservas y próxima acción

- Facebook muestra nombre existente sin cambiarlo; el descriptor comercial mantiene ingeniería civil aunque la categoría sea Constructora. El correo electrónico público sigue vacío; confirmar buzón corporativo autorizado antes de añadirlo (no usar correo personal por defecto). Horarios, enlaces sociales y servicios detallados no se configuraron ni comprobaron. Comprobar vista visitante/móvil y enlaces/CTA como QA pendiente sin repetir configuración acreditada.
- B-E10 muestra teléfono y Messenger identificados, pero campo específico Número de WhatsApp vacío. No es prueba suficiente de ausencia absoluta de cualquier relación en Meta; sí confirma que registrar el número telefónico en Facebook no acreditó vínculo WhatsApp ni prueba de atención por Messenger. No pulsar el alta/conexión WhatsApp, no rebind ni habilitar CTA WhatsApp por ensayo durante la pausa.
- **Siguiente C (PROPOSED):** preparar propuesta para evaluar página principal del portafolio y relación página/dominio (ya verificado) en modo lectura; valorar necesidad y efectos de cada vínculo antes de pedir autorización específica. No cambiar DNS, TXT, NS, Worker, roles, pagos o permisos, no crear Instagram por defecto. D calendario editorial y E coordinación comercial conservan estado PROPOSED; sin publicaciones nuevas ni campañas.
- WEB-009 conserva CP-WEB-061, publicación intermedia y QA/aceptación/DNSSEC pendientes; WEB-019 conserva G1 NO-GO, WA-INC-004/005 OPEN y revisión manual 20/12; WEB-020/021 BLOCKED y WEB-021-NATIVE DONE. Forms principal, WhatsApp nativo secundario; no nueva captación, automatización, verificación jurídica, API, pago ni despliegue. Los hallazgos de A permanecen históricos/vigentes donde no hay evidencia posterior, incluido unknown PENDING.
