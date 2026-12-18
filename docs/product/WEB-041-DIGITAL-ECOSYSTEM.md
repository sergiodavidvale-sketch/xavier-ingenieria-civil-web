# WEB-041 — Ecosistema digital e integración de canales comerciales

**Versión:** 1.0 · 2026-12-18 · **READY — WEB-041-A pendiente de ejecución**.
**Decisión:** [DEC-WEB-026](../decision-log.md#dec-web-026--ecosistema-digital-e-integración-de-canales-comerciales-2026-12-18) — alcance documental aprobado expresamente por el responsable el 18/12/2026.
**Checkpoint:** [CP-WEB-062](CHECKPOINTS.md#cp-web-062--incorporación-de-web-041-2026-12-18). La aprobación no equivale a integración de cuentas, autorización de cambios operativos o cierre de gates.

## 1. Propósito y límite

Coordinar la presencia digital de FRACXA — dominio/sitio, Meta Business Suite, Facebook, WhatsApp Business e Instagram si se decide incorporarlo — con una identidad consistente, administración segura y una ruta comercial común. Es una línea transversal (P2/P3 para identidad y presencia; interfaz con P4/P5 para captación); no es una nueva fase P8, un nuevo repositorio, un CRM ni una nueva arquitectura técnica.

Reutilizar WEB-003/004/040 (identidad), WEB-005/006/007 (contenido), WEB-009 (dominio/hosting), WEB-010/012/013 (captación, privacidad y seguridad), WEB-021-NATIVE (atención directa), WEB-019/020/021 (integración WhatsApp y automatización, actualmente bloqueadas) y WEB-014/015 (gestión futura). Mantener las fuentes rectoras por tema; este documento coordina, no sustituye decisiones ni gates.

## 2. Baseline auditada y evidencia inicial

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

| Etapa | Alcance / entregable | Criterio de cierre y dependencias | Estado inicial |
|---|---|---|---|
| WEB-041-A | Inventario de activos, portafolio, titularidad, administración y relaciones (solo lectura) | Matriz de activos y vínculos, evidencia fechada y sanitizada, titularidad/permisos confirmados o marcados PENDING, riesgos y siguiente acción acotada; no exigir cambios para cerrar lectura | READY |
| WEB-041-B | Homologar identidad, datos comerciales, perfil, foto y portada; preparar recursos y textos | Brief y logo WEB-003/004/040, datos publicables verificados y derivados aprobados; configuración de Facebook solo con autorización; cualquier cambio WhatsApp/WABA sujeto a pausa y gate vigente | PROPOSED |
| WEB-041-C | Verificar y, si procede, vincular activos y validar rutas de contacto | A y B revisadas; documentación oficial vigente, permisos, riesgos, costo, recuperación y autorización específica; evidencia antes/después sin afectar canal nativo. Decisión separada para Instagram. Vínculos WABA/roles/proveedores no se ejecutan durante la pausa | PROPOSED |
| WEB-041-D | Calendario y borradores editoriales; utilizar planificador nativo si procede | Contenidos y derechos aprobados conforme a CONTENT_REGISTER, responsables y frecuencia acordados, aprobación de programación/publicación y revisión de resultado. Preparación sin publicar puede avanzar en paralelo | PROPOSED |
| WEB-041-E | Coordinar entradas comerciales y atención humana con rutas existentes | Compatibilidad WEB-010/012/013 y alcance autorizado; cualquier automatización deriva a WEB-019/020/021 y solo progresa tras G1/G2/G3 | PROPOSED |

No sustituir gates de WEB-009 ni alterar el orden de DEC-WEB-012 para segundo dispositivo. Los estados indican preparación, no ejecución. A puede hacerse sin desbloquear Kapso; B–E solo por sus autorizaciones específicas. Si falta acceso o aparece una acción crítica, parar en lectura y solicitar al responsable decisión.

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
2. Iniciar WEB-041-A con el responsable en Configuración de Meta Business Suite: observar portafolio, páginas, cuentas de Instagram y WhatsApp, dominios y relaciones/roles/partners sin alterar nada; contrastar con la app WhatsApp Business solo si necesario y autorizado para lectura.
3. Registrar un checkpoint sustantivo al completar el inventario; presentar hallazgos y propuesta de B/C para aprobación. No avanzar por inferencia.
4. En paralelo, preservar reanudaciones de [WEB-009](WEB-009-DOMAIN-HOSTING.md) y [WEB-019](WEB-019-WHATSAPP-CAPTURE-MVP.md) según sus fuentes vigentes. No cambiar las prioridades o fechas por esta incorporación.

Referencias rectoras: [brief WEB-003](WEB-003-BRIEF-FRACXA.md), [WEB-040](WEB-040-LOGOTIPO-TURQUESA.md), [Registro de contenido](CONTENT_REGISTER.md), [Arquitectura](ARCHITECTURE.md), [captación Forms WEB-010](WEB-010-LEAD-CAPTURE-MVP.md), [WhatsApp WEB-019/020/021](WEB-019-WHATSAPP-CAPTURE-MVP.md), [Roadmap](../product-roadmap.md), [Workflow](WORKFLOW.md). No generar protocolos o planes adicionales sin necesidad.
