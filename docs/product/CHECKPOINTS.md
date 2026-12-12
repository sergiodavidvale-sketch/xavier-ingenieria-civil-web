# Checkpoints del producto digital

Registro cronológico de trabajo. Cada entrada debe identificar evidencia y diferenciar documentación, código, build, publicación y aceptación. Las tareas se gestionan en BACKLOG; las decisiones en ../decision-log.md.

## CP-WEB-001 — 2026-12-09 — Reanudación y organización de la memoria

- Fase: planificación P0. Tarea siguiente: WEB-001.
- Baseline: V4-B documentada como desplegada, rama `agent/initial-mvp`; demo pendiente de auditoría de aceptación. No se ha congelado Demo v1.0.
- Fuentes consultadas desde GitHub: README, AGENTS, project-status, product-roadmap, decision-log, package.json, src/siteConfig.ts, workflow deploy y puente de memoria corporativa.
- Hallazgos: instrucciones limitadas a landing estática; roadmap previo sin backlog operativo ni checkpoints específicos; contactos provisionales; no hay backend/DB/CRM; identidad comercial final y activos reales pendientes; memoria corporativa pública rezagada frente a fuente privada.
- Entregable de este checkpoint: índice de producto, flujo, backlog, registro de contenido, arquitectura propuesta y checkpoints; actualización de documentos de entrada y secuencia de gates. Documentación solamente; no aprobar de oficio diseño, stack futuro, marca ni lanzamiento.
- Rama de trabajo: `agent/product-workspace-roadmap-20261209`. El PR asociado y su diff son la evidencia de integración; verificar estado antes de dar por integrado.
- QA prevista para este checkpoint: comprobar links/rutas, estados, coherencia y diff docs-only. No se ejecutó npm ni se verificó renderizado en navegador porque no se modifica código y el alcance es organización documental.
- Bloqueos: playbook global local no accesible desde el conector GitHub; consultar cuando se trabaje en terminal. Auditoría visual, datos corporativos autorizados, identidad definitiva y medios reales aún pendientes. No se asume que los trámites corporativos estén concluidos.
- Próximo paso: WEB-001, auditoría visual/funcional V4-B con evidencias de dispositivos; documentar hallazgos y gate P0. Mantener sitio publicado sin modificaciones de contenido hasta la revisión.

## CP-WEB-002 — 2026-12-09 — Auditoría estática V4-B

- WEB-001 IN_PROGRESS; [informe de auditoría](WEB-001-AUDIT-V4B.md) con 9 hallazgos, evidencia de código y matriz de pruebas. CI run 48330238102 build/deploy PASS; navegador y métricas NOT_RUN por inaccesibilidad de URL y DNS en este entorno.
- Usuario indica FRAXA como nombre de trabajo para nueva identidad. Confirmar grafía y relación con denominación legal en WEB-003; no cambiar marca visible XAVA todavía.
- Rama: `agent/web-001-audit-20261209`; PR asociado documenta integración. No modificaciones de código, assets ni configuración; no freeze ni aceptación visual inferidos.
- Siguiente: completar QA navegador, acordar ajustes mínimos y gate P0; después brief FRAXA. No seleccionar identidad final ni proveedores en esta auditoría.

## CP-WEB-003 — 2026-12-09 — Decisión de identidad FRACXA

- Fase/tarea activa sin cambio: P0 / WEB-001 IN_PROGRESS. La decisión de identidad no cierra WEB-001, no inicia WEB-003 y no aprueba el gate P0.
- Decisión: el usuario aprueba **FRACXA** como nombre definitivo de la marca corporativa y del producto digital, en correspondencia nominal con **FRACXA, S.A. de C.V.** XAVA permanece como identidad histórica de V4-B y FRAXA como propuesta anterior sustituida.
- Alcance: documentación canónica solamente. Sin cambios en frontend, CSS, logos, assets, configuración, repositorio, dominio o deployment; sin datos corporativos privados.
- Rama: `agent/corporate-identity-fracxa-20261209`, creada desde `1a048a2` de `agent/initial-mvp`. El commit que contiene esta entrada y el push de la rama constituyen la evidencia de persistencia; no se infiere integración.
- Validación documental: links/rutas, consistencia, privacidad, `git diff --check`, `git diff --stat` y revisión completa del diff. Build, navegador y `npm run check`: NOT_RUN por tratarse de un cambio exclusivamente documental y porque `npm run check` incluye el build.
- Pendiente: terminar QA en navegador de WEB-001 y decidir el gate P0. Después, ejecutar WEB-003 conforme a sus dependencias para definir descriptor, propuesta de valor, tono y referencias de FRACXA.

## CP-WEB-004 — 2026-12-09 — Validación funcional de V4-B

- Rama de evidencia: `agent/web-001-functional-v4b`, desde CP-WEB-003 (`d25676c`). La rama canónica remota seguía en `1a048a2`; CP-WEB-003 pendiente de integración.
- [Matriz funcional local](WEB-001-AUDIT-V4B.md): PASS en 1440, 768 y 390 px. Lint, typecheck y build locales PASS. Se conserva la evidencia de publicación del run 48330238102.
- WEB-001 en REVIEW. Se recomienda preservar la baseline; el usuario decide el cierre de P0.

## CP-WEB-005 — 2026-12-09 — Cierre de P0

El usuario aprueba V4-B como Demo v1.0 y acepta la deuda y las limitaciones de WEB-001. WEB-001 y WEB-002 quedan DONE. CP-WEB-003 (`d25676c`) conserva la decisión FRACXA y CP-WEB-004 (`eca456e`) la evidencia funcional en tres tamaños. Se reutilizan sus pruebas. Para recuperar exactamente la referencia validada: `git switch --detach eca456e658e3e27e987fe1c4c1eb6edd5ac7a45e`. WEB-003 queda disponible para una sesión posterior.

## CP-WEB-006 — 2026-12-09 — Brief FRACXA en revisión

P1 / WEB-003, rama `agent/web-003-brief-fracxa` desde `e941e8a`. [Brief y referencia conceptual](WEB-003-BRIEF-FRACXA.md). Original PNG inspeccionado, 1448 × 1086 px, SHA-256 `8e51fa34de8cd9025330967f4c0a5971b23040913886a3ae93ac6e1d8392d12d`. Revisión documental y de integridad. Build y navegador: NOT_RUN por alcance documental. Próxima acción: revisión del usuario.

WEB-003 aprobado por el usuario. WEB-004 autorizado para una preview independiente.

## CP-WEB-007 — 2026-12-09 — Preview visual FRACXA

WEB-003 aprobado e integrado por PR #24. WEB-004 en REVIEW en `agent/web-004-fracxa-preview`, desde `4842a2f`. La referencia XAVA Demo v1.0 sigue en `eca456e`. Para revisar esta rama: `npm run dev -- --host 127.0.0.1 --port 5194`.

Landing React/Vite con marca vectorial para fondos claros y oscuros, fuentes locales, oferta técnica individual o integral, sectores y escenas conceptuales. Referencia PNG original intacta. Revisión local en Chrome a 1440 × 900, 768 × 1024 y 390 × 844: navegación, imágenes, menú móvil y anchura de página. Pausa, reanudación y fallback estático con movimiento reducido verificados en escritorio. Contraste calculado: titular grafito sobre blanco cálido 11,17:1, acento del titular 6,07:1 y texto blanco del CTA 6,83:1. Capturas del primer viewport en los tres tamaños.

Pendiente: visto bueno humano sobre marca y composición. Las escenas siguen siendo demostrativas y los canales de contacto son provisionales.

## CP-WEB-008 — 2026-12-09 — FRACXA preview v0.2

WEB-004 en REVIEW. Desde `7fb07ec` se aplicaron VIS-01–09 de la [auditoría visual](WEB-004-VISUAL-REVIEW-FRACXA.md). El [registro de medios](CONTENT_REGISTER.md) identifica los ocho WebP conceptuales. Galería de tres etapas a partir de un tríptico; imágenes reutilizadas en hero, servicios y escenarios. Cuatro capacidades de contratación individual, superficies claras y footer grafito.

Chrome local: 1440×900 y 768×1024, 13/13 imágenes decodificadas; 390×844, 10/10. En cada tamaño: 7/7 enlaces, nueve secciones, sin desbordamiento horizontal ni excepciones JavaScript. Logo estable antes/después del scroll. Menú móvil y Escape PASS. Pausa/reanudación y movimiento reducido PASS en escritorio; hero fijo en móvil. En v0.1 la marca seguía visible al hacer scroll en Chrome; la observación de impresión no se reprodujo como desaparición del logo.

Contraste de texto secundario sobre tarjeta clara 7,22:1, footer 9,62:1 y CTA principal 6,83:1. Build, lint, typecheck y diff PASS. Capturas PNG completas de escritorio y móvil guardadas localmente fuera de Git. Pendiente: revisión humana de la preview y de sus encuadres.

## CP-WEB-009 — 2026-12-09 — Aceptación visual y autorización de demo pública

Usuario aprueba Preview v0.2 (a59aec0e3f41208cb707f851ddbd6a20723002ff), WEB-004 DONE y P1 cerrado. [Segunda auditoría y deuda REF-01–04](WEB-004-VISUAL-REVIEW-FRACXA.md). Reutilizar evidencia técnica CP-WEB-008; revisión de capturas desktop/móvil favorable, sin repetir QA. Se autoriza integración a agent/initial-mvp y publicación de la demo para revisión; no Production v1.0, ni captación, ni correo real. Tags previos preservados según verificación git del usuario. Código no modificado en este checkpoint. Build/deploy de la integración pendientes de evidencia de Actions; smoke test público pendiente. Próxima fase P2: recopilar contenidos y preparar infraestructura editorial mínima en paralelo; conservar gates de P4 y P5. El playbook global local no es accesible desde el conector; se aplicó AGENTS.md y workflow versionado. Validación documental por revisión; npm y git diff --check local NOT_RUN para este cambio.

## CP-WEB-010 — 2026-12-09 — Lead Capture MVP v0.1 / prueba privada PASS

Usuario autoriza piloto anticipado de captación con cuenta Google personal, sin contratar dominio ni servicios de pago (DEC-WEB-008). [Registro técnico y matriz de evidencias](WEB-010-LEAD-CAPTURE-MVP.md). Hoja privada creada, Apps Script autorizado y formulario creado sin publicar según log. Verificación directa de Sheets y Gmail: 1 solicitud sintética registrada, 2/2 correos de prueba recibidos por administrador, mismo folio, ambas columnas ENVIADO. Envío desde formulario/activador, pruebas negativas, privacidad, integración y destinatarios reales pendientes; WEB-010 IN_PROGRESS, P4/P5 abiertos. No datos reales ni identificadores privados en Git. No envío adicional ni cambios en aplicación. Build/navegador y git diff --check local NOT_RUN (alcance documental).

Confirmación independiente de CP-WEB-009: PR #25 merge 86e2ec1; [Actions 48403920591](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/48403920591) build y deploy SUCCESS. Smoke test público directo NOT_RUN. P0/P1 cerrados; P2/P3 no cerrados. Próximo incremento: prueba integral restringida de formulario, mantener gates. Playbook global no disponible en conector; AGENTS.md/WORKFLOW.md aplicados.

## CP-WEB-011 — 2026-12-09 — Formulario aprobado / E2E sintético PASS

Usuario aprueba nueve campos y presentación; v0.2 TypeError corregido por v0.2.1, columna P agregada y registro previo conservado (15:38). v0.3 TEST activador instalado (15:45); envío desde formulario reportado por usuario. Verificación directa Sheets/Gmail (15:56): una fila FORM-TEST, tipo Industrial, folio coincidente, dos mensajes recibidos por administrador, estados ENVIADO; total acumulado dos filas sintéticas y cuatro correos. [Evidencia y alcance](WEB-010-LEAD-CAPTURE-MVP.md). Cierre del entorno TEST indicado, aún no confirmado. No pruebas negativas ni envío externo. Usuario pide evitar sobreingeniería y agrupar implementación: DEC-WEB-009. WEB-010 IN_PROGRESS; P4/P5 abiertos. No modificación de aplicación o recursos Google en este checkpoint. Build/navegador/diff local NOT_RUN; revisión documental, privacidad y comparación remota. Próximo: único incremento de código, privacidad, configuración e integración; QA y autorización antes de activar.

## CP-WEB-012 — WEB-010 / contacto en preview deshabilitada

Rama `agent/web-010-lead-capture-mvp`, PR #26, desde `569dbf4`. Un incremento de contacto, configuración de enlace vacía y ancla de privacidad enlazada desde contacto y footer. Lint, typecheck, build, diff y revisión local 390/1440 px PASS. Evidencia previa de las demás secciones en CP-WEB-008. [Estado v0.4 y pendientes manuales](WEB-010-LEAD-CAPTURE-MVP.md#cp-web-012--integración-de-contacto-en-preview). Integración real NOT_RUN. WEB-010 IN_PROGRESS; WEB-012/013 abiertos.

Complemento CP-WEB-012: revisión remota de `efb9eaf` confirma contacto condicional y privacidad provisional, PR #26 abierto. Instalación v0.4 PASS por captura; destinatarios definidos y aviso v1.0 aprobado internamente (12 meses propuestos aceptados); propiedades, proveedor, permisos, aviso público y E2E v0.4 aún pendientes. Ver detalle en WEB-010. Mantener un único checkpoint de implementación; no se repite QA visual ni se cambia código.

## CP-WEB-013 — Preview v0.3 candidata / captación OFF

Rama de PR #26 sincronizada primero con `fcf849b`. Aviso integral v1.0 y enlace de encuestado cargados solo en la candidata local. CTA deshabilitado. Chrome 390/1440 PASS: texto de seis apartados cotejado con fuente local, enlaces de contacto/footer, teclado y overflow. Lint/typecheck/build y diff PASS. [Operación y límites](WEB-010-LEAD-CAPTURE-MVP.md#cp-web-013--candidata-v03-local). E2E v0.4 confirmado por el usuario; no repetido. Publicación y LIVE pendientes de autorización.

Ajuste final CP-WEB-013: CTA de encuestado habilitado exclusivamente en candidata local, con apertura en otra pestaña. Aviso colapsable cerrado por defecto; las dos anclas lo abren y enfocan. Chrome 390/1440: apertura desde contacto/footer, cierre con Espacio y ancho de página PASS. Configuración de destino local y build público con botón deshabilitado PASS. Sin envío de formulario.

## CP-WEB-014 — 2026-12-09 — v0.3 publicada / LIVE restringido

Commit de configuración `fc47ebd`, validaciones locales PASS por salida del usuario. Merge PR #26 `801acb7`, Actions 48427540590 build/deploy SUCCESS; captura confirma aviso y contacto publicados con CTA OFF. E2E v0.4 TEST PASS, suspensión OFF PASS, preparación LIVE PASS y solicitud de control registrada; dos correos enviados y recepción comercial confirmada por usuario. Entrega al solicitante no acreditada. Usuario solicita redeploy del CTA; actualización documental canónica sin cambios de aplicación o permisos, resultado del nuevo despliegue pendiente. [Detalle y límites](WEB-010-LEAD-CAPTURE-MVP.md). WEB-012/013 abiertos; no captación pública autorizada.

**Cierre de evidencia CP-WEB-014:** Actions 48429461847 del commit 328ad50, build/deploy SUCCESS. Usuario comprobó CTA activo, aviso colapsado y apertura de Forms desde web. E2E LIVE 17:24 verificado en Sheets/Gmail, confirmación recibida en cuenta corporativa del solicitante; recepción comercial confirmada en control 17:13. Cinco filas de prueba acumuladas. Desarrollo funcional aceptado; acceso público externo, condiciones de proveedores, negativos y recuperación pendientes. WEB-010/013 REVIEW, WEB-012 IN_PROGRESS. [Evidencias y handoff](WEB-010-LEAD-CAPTURE-MVP.md#consolidación-cp-web-014--cierre-técnico-y-handoff-2026-12-09). Solo documentación, sin nueva activación ni redeploy intencional; build/navegador/diff local NOT_RUN.

## CP-WEB-015 — 2026-12-11 — Plan WhatsApp / Preview v0.4 objetivo

Base canónica documental 18f7be2; sitio desplegado permanece 328ad50, Actions 48429461847 SUCCESS (evidencia CP-WEB-014). Usuario solicita organizar nuevo subproyecto de contacto WhatsApp, selecciona motor propio de reglas sin IA. DEC-WEB-011 registra decisión y límites. [Plan maestro WEB-019](WEB-019-WHATSAPP-CAPTURE-MVP.md): flujo, arquitectura candidata, contratos técnicos y comerciales, riesgos, costos, QA, tres incrementos y recuperación. WEB-019 READY para preparación, WEB-020/021 BLOCKED hasta G1/G2 y gate público. Fuentes YCloud reconsultadas 2026-12-11 (Free/API, Coexistence, firma, ecos y pricing); viabilidad en cuenta FRACXA NOT_RUN. No se compró línea, creó cuenta, activó servicio, creó rama de código ni cambió frontend/Google/permisos. Cambio documental canónico con [skip ci] para preservar publicación; pruebas npm/navegador/git diff --check local NOT_RUN. Comparación remota, revisión de consistencia/privacidad; playbook global local no accesible, se aplicó AGENTS.md y WORKFLOW.md. Próxima acción: WEB-019, número dedicado y comprobación de Coexistence bajo autorización, no chatbot completo.

## CP-WEB-016 — 2026-12-11 — Línea FRACXA y conexión inicial YCloud

Base 2b2b097, rama canónica agent/initial-mvp. Usuario adquiere eSIM Telcel Amigo Sin Límite 100, confirma activación y registro en WhatsApp Business en su S23+. Capturas muestran YCloud Free, wallet USD 0.50, opción APP Coexistence y posterior número Connected; WABA Pending, advertencia empresarial, límite mostrado de 250 clientes y calidad Unknown. WA-Q01 parcial, no aprobación definitiva ni G1 PASS. DEC-WEB-012: segundo teléfono pospuesto hasta después de pruebas iniciales; mantener criterio de cierre G1. No se han realizado pruebas bidireccionales, API, webhook ni detección de intervención humana; no se crean recursos Cloudflare ni código. [Evidencia y próxima acción](WEB-019-WHATSAPP-CAPTURE-MVP.md#14-handoff-vigente--cp-web-016-2026-12-11). WEB-019 IN_PROGRESS, WEB-020/021 BLOCKED. Datos privados e IDs omitidos. Actualización Markdown con [skip ci], sin cambios a aplicación, Google o servicios externos ni redeploy intencional; comparación remota, revisión documental, build/navegador/diff local NOT_RUN. Playbook global no accesible. Próximo: prueba manual controlada y comprobar sincronización en YCloud.

## CP-WEB-017 — 2026-12-11 — Pruebas Coexistence y bloqueo de entrega API

Base fc0903a, rama agent/initial-mvp. [Handoff y matriz de evidencia](WEB-019-WHATSAPP-CAPTURE-MVP.md#15-handoff-vigente--cp-web-017-2026-12-11). Mensajería manual y sincronización Inbox PASS; API Key TEST creada, GET autenticado PASS, dos guardas locales sin POST, POST accepted PASS y entrega FAIL 131031 (Business account has been locked). WABA Pending, empresa unverified, acceso al portafolio no acreditado; YCloud socio conectado en app. Usuario cree haber usado QR, no confirmado (ambos flujos usan QR). Causa raíz no establecida; proveedor documenta controles de Meta y rebind condicionado. Correo soporte enviado por Gmail con autorización, sin ticket/respuesta confirmados. DEC-WEB-013 conserva conexión y fija recuperación condicionada; WEB-019 BLOCKED, G1 NO-GO temporal, WEB-020/021 BLOCKED. WA-Q01 parcial, WA-Q02 FAIL parcial, WA-Q03–13 NOT_RUN. No Worker/D1, webhook, bot, cambios Google, segundo teléfono, pago adicional acreditado ni publicación nueva. Próximo: revisar respuesta y aclarar acceso/restricción; no repetir envío o desconectar. Solo Markdown con [skip ci]; referencias/consistencia/privacidad y comparación remota; npm, navegador y git diff --check local NOT_RUN. Playbooks globales locales no accesibles; se sigue protocolo versionado. IDs, números y evidencia privada omitidos.

## CP-WEB-018 — 2026-12-11 — Diagnóstico ampliado y alternativa sandbox

Base 27a49b5, rama agent/initial-mvp. Usuario ejecuta dos GET WABA autenticados PASS: accountReviewStatus PENDING, businessStatus APPROVED, businessVerificationStatus not_verified, ownershipType CLIENT_OWNED, paymentMethodAttached True, isOnBizApp True; proyección del GET específico con campos de restricciones null (ausencia vs null no comprobada). No se confirma causa de 131031, ni permisos administrativos ni ausencia de sanciones. [§16: evidencia, límites y propuesta SB-01–04](WEB-019-WHATSAPP-CAPTURE-MVP.md#16-diagnóstico-ampliado-y-prueba-aislada--cp-web-018-2026-12-11). Kapso sandbox compartido Free sin tarjeta anunciado, solo evaluación, sin cuenta creada, migración, pago ni pruebas ejecutadas. Mantener WA-INC-001 abierto y DEC-WEB-013 vigente, WEB-019 BLOCKED, WEB-020/021 BLOCKED. Siguiente: revisar respuesta de soporte y pantalla de registro sandbox independiente si usuario decide proceder. Solo Markdown, [skip ci]; privacidad, consistencia y comparación remota; npm/navegador/git diff --check local NOT_RUN, playbooks globales no accesibles. No cambios a aplicación, Google, YCloud, Meta ni despliegue.

## CP-WEB-019 — 2026-12-11 — Kapso Sandbox: texto, botones y lista

Base 5732ac8, rama agent/initial-mvp. Usuario crea proyecto Free aislado, destinatario personal voluntario y clave TEST sin expiración; plantilla de onboarding recibida y contestada a las 20:06, omite producción. POST propio PowerShell texto PASS, recepción 20:10; botones tres opciones 20:12 y lista siete categorías 20:16, entrega y selección visual (cotización e industrial) PASS. Inbox muestra wa_id y BSUID, no se publican identificadores. SB-01/02 PASS, SB-03 funcional PASS/costo NOT_RUN, SB-04 PARCIAL. [Evidencia y contrato §17](WEB-019-WHATSAPP-CAPTURE-MVP.md#17-resultados-kapso-sandbox--cp-web-019-2026-12-11). No payload webhook, firma, automatización, Coexistence Kapso FRACXA ni facturación acreditados. No código ni recursos Cloudflare/D1. Próximo: inspección de Webhooks sandbox y contrato antes de autorizar receptor aislado. WEB-019/020/021 BLOCKED, WA-INC-001 abierto, sin nueva respuesta de soporte acreditada, DEC-WEB-013 vigente. Solo Markdown [skip ci], revisión remota/privacidad/consistencia; pruebas locales npm/navegador/diff NOT_RUN, playbooks globales no accesibles. Sin cambios a web, Forms, Meta/YCloud ni publicación.

## CP-WEB-020 — 2026-12-11 — Cierre de jornada: Kapso Webhooks y Cloudflare

Base 7a56bd0, rama agent/initial-mvp. Usuario solicita cierre y recuperación el 12 de diciembre. [Handoff vigente §18](WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11). Kapso Integrate → Webhooks → WhatsApp → Sandbox WhatsApp → Add webhook → Advanced inspeccionado; aviso solo eventos Kapso, un evento seleccionado, Message received previsto, v2 recomendado, signing secret vacío y custom headers sin configurar. No URL ni webhook creado. Cloudflare cuenta existente en Account home, recursos previos observados, Compute por desplegar; plan Workers Free por verificar, fracxa-whatsapp-sandbox nombre propuesto, no creado. Advertencia de seguridad previa queda fuera de alcance y pendiente separada. WEB-019-SB READY para preparación de receptor firmado aislado, no autorización de despliegue; WEB-019/020/021 BLOCKED, WA-INC-001 abierto. Preservar pruebas CP-WEB-019 y conexión YCloud. Próximo: Workers & Pages, comprobar plan/inventario, preparar y probar receptor antes de autorización de alta. Solo documentación [skip ci], sin código, secretos, identificadores, cambios de infraestructura/Google/Meta ni publicación. Revisión remota, consistencia/privacidad; npm/navegador/git diff local NOT_RUN; playbooks globales locales inaccesibles.

## CP-WEB-021 — 2026-12-12 — Receptor Sandbox operativo y revisión de alcance

Base e22b34f. [Evidencia y handoff §19](WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12). Cloudflare Free confirmado; Worker fracxa-whatsapp-sandbox creado, Hello World inicial y receptor corregido TextDecoder ignoreBOM:false desplegado; /health OK. Tres secrets cifrados, siete HTTP/criptográficas PASS reportadas. 17 fixtures Node.js 22 PASS reejecutados tras corrección; [código y tests rama experimental](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/commit/ec7dc58c45d799c7cedcbbb07a2551aa70d5bb2e) sin merge ni conexión Cloudflare. Kapso webhook activo v2 Message received; evento real sandbox_received/text POST observado 13:01:00.095 GMT-6. Botón/lista reales entrantes, 2xx proveedor, ajuste persistido Invocation logs y costos efectivos pendientes. Próximo mínimo: dos selecciones reales y cierre transporte; diferir infraestructura adicional. Usuario solicita documentación y revisión de sobreingeniería, simplificación propuesta no autoriza ampliar scope. WEB-019-SB IN_PROGRESS, WEB-019/020/021 BLOCKED, WA-INC-001 abierto. Solo Markdown en canónica [skip ci], código aislado en rama separada; npm/frontend y git diff local NOT_RUN, playbooks globales inaccesibles. Sin cambios adicionales a servicios, sitio, Forms, YCloud ni publicación.

## CP-WEB-022 — 2026-12-12 — Cierre de transporte Sandbox y adopción de Kapso

Base 2190610, rama agent/initial-mvp; código experimental ec7dc58 preservado sin merge. 12/12/2026: Cloudflare registra sandbox_received / button_reply / motivo_informacion y sandbox_received / list_reply / comercial tras selecciones reales. Kapso Logs confirma whatsapp.message.received / delivered, HTTP 200: Obtener información 13:19:56 y Comercial 13:21:15; tres textos previos 12:58:07, 13:00:22 y 13:01:00 (horas del panel). 3/3 modalidades reales y 2/2 nuevas selecciones con entrega PASS. 17 fixtures y 7 HTTP PASS heredados de CP-WEB-021, no reejecutados. Evidencia: registros y captura aportados por usuario, sin copiar identificadores privados.

DEC-WEB-014 aprobado. WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. No acredita Coexistence FRACXA, eco humano, dedup/replay, costo efectivo ni persistencia de ajuste Invocation logs. No repetir pruebas funcionales ni añadir infraestructura. Preservar número y activos YCloud sin desconexión/rebind automático; no continuar diagnóstico ni soporte. Preparar G1 Kapso: titularidad, elegibilidad, vinculación/desvinculación oficial, entrega API y espejo en app, eco humano en dispositivos, seguridad, continuidad y costos; autorización específica antes de vincular o modificar activos. Google Forms referencia funcional. [Plan v1.7](WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12). Solo Markdown [skip ci]; revisión remota, privacidad, consistencia y preservación de historial; npm/navegador/git diff --check local NOT_RUN, playbooks globales locales inaccesibles. Sin cambios a código, Google, Meta, YCloud, Cloudflare, Kapso, permisos ni publicación; Preview v0.3 intacta.
