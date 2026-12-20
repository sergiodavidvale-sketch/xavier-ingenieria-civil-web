# FRACXA — producto digital corporativo

**CP-WEB-084 — prototipo de presupuesto publicado en ensayo (20/12/2026):** [WEB-042 v1.1](docs/product/WEB-042-BUDGET-SIMULATOR.md), B REVIEW. Piloto sintético de impermeabilización en [prueba.fracxa.com/#simulador](https://prueba.fracxa.com/#simulador), [Actions 50673317540](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50673317540) SUCCESS, QA local escritorio/tableta/móvil y recorrido remoto PASS. [PR #88](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/88) borrador, sin integrar código a canónica. Pendiente aceptación visual/funcional de Sergio; C–F PROPOSED. Sin precios reales, captación ni producción.

**CP-WEB-083 — simulador guiado (20/12/2026):** [WEB-042 v1.0](docs/product/WEB-042-BUDGET-SIMULATOR.md) documenta experiencia cerrada, salida comercial y estrategia ensayo primero en `prueba.fracxa.com` (CP-WEB-076). A REVIEW; B prototipo sintético pendiente de autorización, C–F propuestos; sin costos internos, captación real, código, infraestructura ni publicación. Siguiente: aprobar brief y pilotar impermeabilización.

**CP-WEB-082 — propuesta editorial diferida (20/12/2026):** [WEB-041 v1.6 §11](docs/product/WEB-041-DIGITAL-ECOSYSTEM.md#11-programación-editorial-y-publicación-automatizada--cp-web-082-2026-12-20) mapea banco de ideas, aprobación, calendario lunes/miércoles/viernes y publicación orgánica Facebook/Instagram por API candidata; prioriza capacidades nativas de Meta, estados WhatsApp manuales e IA opcional. D PROPOSED/diferida, incorporación de Francisco Xavier en espera. CP-WEB-081 conserva pendientes de notificación. Sin implementación, permisos, publicación ni gastos.

**CP-WEB-081 — coordinación de notificaciones (20/12/2026):** Apps Script v6 activo con misma URL y permisos, respaldo privado v5; Forms aviso doble Para/CC y confirmación independiente PASS en Gmail del responsable. WhatsApp modificación desplegada, prueba real NOT_RUN pendiente de un contacto nuevo autorizado; confirmación de segundo buzón pendiente. WEB-041-E IN_PROGRESS; WEB-010/019/020 y gates vigentes, sin cambios de infraestructura o portal. [Checkpoint](docs/product/CHECKPOINTS.md#cp-web-081--notificaciones-comerciales-a-dos-destinatarios-2026-12-20).

**WhatsApp — [CP-WEB-071, plan v3.4](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#37-operación-live-acotada-confirmada--cp-web-071-2026-12-19) (19/12/2026):** WEB-019 IN_PROGRESS / GO acotado autorizado: LIVE configurado en ambos entornos, 40 intentos globales por día UTC; un registro comercial de control, folio recibido, correo localizado y handoff anticipado PASS. WEB-020 REVIEW (E2E LIVE de control PASS); WEB-021 BLOCKED para apertura general/aceptación G3, WEB-021-NATIVE DONE. Aviso abre según responsable; privacidad/retención, dedup/replay real, facturación 20/12 y continuidad S25+ pendientes. WA-INC-004/005 OPEN; no ampliar tope, publicación ni servicios. CP-WEB-071 prevalece; no repetir controles PASS. Estados previos son históricos salvo controles pendientes.

**Estado operativo vigente:** [WEB-009 v1.29 · CP-WEB-080](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-080--aceptación-formal-y-cierre-de-web-009-2026-12-20). [www.fracxa.com](https://www.fracxa.com/) se publica en Cloudflare Pages (`fracxa-www`, DNS Only). La raíz conserva el proxy y el 301. Mantener `fracxa-production` como respaldo manual. Acceso móvil confirmado en Telcel 5G y AT&T. Aceptación formal WEB-009 acreditada CP-WEB-080 (infraestructura); gates generales de producto/comerciales pendientes. DNSSEC y canales comerciales sin cambios.

**[CP-WEB-076 · WEB-009 v1.25](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-076--publicación-automática-de-ensayo-2026-12-19) (19/12/2026):** Automatización de ensayo operativa. GitHub Actions publica `prueba.fracxa.com` al actualizar `agent/preview`; Forms y WhatsApp desactivados, noindex y verificación del commit publicado. Estado histórico; CP-WEB-077 continúa con producción controlada.

**[CP-WEB-077 · WEB-009 v1.26](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-077--publicación-controlada-de-producción-2026-12-19) (19/12/2026):** Automatización productiva incorporada y restringida a `agent/initial-mvp`, lanzamiento manual y aprobación de Sergio en `cloudflare-production`. [Primera ejecución](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50585397949) build SUCCESS, aprobación manual y publicación en Pages PASS; verificación automatizada posterior FAIL (HTTP 403 desde runner), commit y portada oficial confirmados por navegador. Resultado histórico; ver cierre del verificador en CP-WEB-078. Ensayo sigue operativo; DNS Only, raíz y Worker de respaldo no cambian.

**[CP-WEB-078 · WEB-009 v1.27](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-078--verificación-automática-de-producción-validada-2026-12-20) (20/12/2026):** Verificador productivo corregido y validado en GitHub Actions, [ejecución 50638133469](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50638133469) SUCCESS: artefacto original íntegro (17 archivos), 15 recursos públicos HTTP 200 con SHA-256 idéntico, cabeceras oficiales y ruta inexistente 404 PASS. Build y deploy SKIPPED. Se mantiene la publicación `1e28496f`, sin cambios de infraestructura, credenciales ni captación. Cierra el pendiente del verificador, no la aceptación global de WEB-009.

**[CP-WEB-079 · WEB-009 v1.28](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-079--qa-funcional-y-mantenimiento-operativo-2026-12-20) (20/12/2026):** El responsable confirma QA funcional PASS en ordenador y móvil solo con datos: navegación, botones, enlaces, acceso Forms/WhatsApp, aviso y metadatos básicos. Mantenimiento consolidado. Aviso v1.2 autorizado: título/fecha y enlace canónico corregidos, sin otras cláusulas; configuración guardada en GitHub. [Actions 50639810477](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50639810477) build/deploy y verificación SUCCESS; aviso v1.2 publicado. Resultado de aceptación en CP-WEB-080.

**[CP-WEB-080 · WEB-009 v1.29](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-080--aceptación-formal-y-cierre-de-web-009-2026-12-20) (20/12/2026):** DONE — alcance WEB-009 aceptado formalmente por Sergio. [Actions 50639810477](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/50639810477) SUCCESS: build, aprobación manual, publicación y verificador PASS (15 archivos públicos, hashes, HTTPS/cabeceras y 404); aviso v1.2 coincide exactamente con los 15 bloques autorizados, enlace canónico vigente. Mantenimiento CP-WEB-079 aprobado; diferidos correo corporativo, datos comerciales definitivos y segundo responsable. Conserva Pages DNS Only, raíz proxied con 301 y Worker de respaldo; P3/WEB-008, SEO, captación, WhatsApp y Production v1.0 mantienen gates independientes.

**Publicación del portal.** Para actualizar `www`, usar el flujo manual `FRACXA - Cloudflare production` y aprobar el despliegue; su destino es `fracxa-www` de Cloudflare Pages. Publicación controlada y verificación confirmadas; aviso v1.2 vigente. Dejar `verify_run_id` vacío para una publicación con aprobación; indicar el ID de una ejecución productiva completada para verificar el artefacto original sin publicar (mientras siga disponible). El workflow histórico de GitHub Pages es manual y publica otra dirección. `prueba.fracxa.com` corresponde a `fracxa-acceso-01`, con contacto inactivo y aviso de ejemplo; actualizaciones mediante GitHub Actions.

**Canales digitales:** [CP-WEB-066 — WEB-041 v1.4](docs/product/WEB-041-DIGITAL-ECOSYSTEM.md#10-configuración-y-vinculación-de-instagram--cp-web-066-2026-12-18): Facebook e Instagram profesional @fracxa.mx conectados al portafolio; identidad, datos y enlace de Instagram configurados, app autenticadora ON. QA, sustitución de correo personal provisional por corporativo, permisos/recuperación y privacidad pendientes. WhatsApp/Kapso: formulario automatizado LIVE acotado confirmado (CP-WEB-071), aceptación general pendiente; sin nuevo despliegue del sitio.

Repositorio del producto digital corporativo de **FRACXA**. El portal FRACXA está publicado con Google Forms y WhatsApp Business nativo como canales de contacto autorizados según su alcance; aviso integral v1.2 vigente (ajuste puntual CP-WEB-080). Automatización WhatsApp operativa LIVE acotada; aceptación formal y apertura comercial general completa pendientes. V4-B XAVA se conserva como baseline histórica.

## Programa de evolución — 2026-12-09

Objetivo: identidad corporativa FRACXA, contenido real, sitio corporativo, captación y gestión comercial, y Production v1.0. El [workspace de producto](docs/product/README.md) organiza fases, decisiones, backlog, medios y checkpoints. **FRACXA** fue aprobada el 2026-12-09 como nombre definitivo de la marca corporativa y del producto digital, en correspondencia nominal con **FRACXA, S.A. de C.V.**; esta decisión no acredita por sí sola la constitución o registro de la sociedad. La web V4-B permanece como baseline.

## Estado actual

**Portal FRACXA — CP-WEB-042 publicado y aceptado visualmente** (4c4bf2a; Actions 49428986501 SUCCESS). WEB-040 DONE: logotipo y encabezado aprobados. [Checkpoint visual vigente](docs/product/CHECKPOINTS.md#cp-web-042--web-040-aprobado-publicado-y-verificado). WEB-021-NATIVE DONE: Forms principal, WhatsApp secundario con icono verde y atención humana; aviso integral v1.1. Lead Capture MVP: E2E LIVE de control PASS histórico, sin cierre general WEB-012/013. Kapso Inbox operativo en prueba controlada; retirada de método de pago pendiente y G1 NO-GO para automatización; Preview v0.4 automatizada no publicada. [Estado consolidado](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#35-formulario-de-cotización-test-operativo--cp-web-069-2026-12-19). XAVA Demo v1.0 sigue recuperable (CP-WEB-005).

La versión pública está disponible en:
<https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/>

La marca definitiva del programa es **FRACXA**. La publicación autorizada utiliza la identidad FRACXA; V4-B conserva XAVA como identidad histórica. El repositorio, la ruta local y la URL de GitHub Pages conservan temporalmente el nombre técnico heredado `xavier-ingenieria-civil-web`.

## Qué existe actualmente

- Branding FRACXA Ingeniería Civil y ocho recursos gráficos conceptuales nuevos.
- Hero secuencial con cuatro escenas conceptuales: topografía, render/previsualización, estructura e infraestructura.
- Servicios: Proyectos, Supervisión y Construcción.
- Capacidades complementarias:
  - Renderizados y previsualización.
  - Levantamientos topográficos.
  - Presupuestos y cuantificación.
  - Planeación y documentación técnica.
- Proyectos destacados demo.
- Del concepto a la ejecución.
- Visualización y planeación técnica.
- Nosotros.
- Principios.
- Proceso.
- Contacto con Google Forms como acción principal, enlace WhatsApp Business secundario (SVG verde) y aviso integral v1.1 colapsable.
- Responsive para desktop, tablet y móvil.
- Deployment mediante GitHub Pages.

La landing es una demostración visual. No confirma todavía la constitución legal, experiencia, clientes, proyectos, cobertura ni datos de contacto definitivos de la iniciativa.

## Stack

- React.
- TypeScript.
- Vite.
- CSS.
- ESLint.
- GitHub Actions.
- GitHub Pages.

La landing publicada sigue estática, sin backend propio, base relacional, CMS, autenticación ni dominio personalizado. Está conectada al [Lead Capture MVP externo](docs/product/WEB-010-LEAD-CAPTURE-MVP.md) mediante Google Forms, Sheets, Apps Script y Gmail. E2E LIVE de control PASS; permisos públicos, proveedor y gate de seguridad pendientes.

## Desarrollo local

Requiere Node.js 20 o superior.

```bash
npm install
npm run dev
```

Validación completa:

```bash
npm run lint
npm run typecheck
npm run build
npm run check
git diff --check
```

Para revisar el build localmente:

```bash
npm run preview
```

## Configuración editable

Los datos provisionales de marca y contacto viven en `src/siteConfig.ts`. Los textos de las secciones están en `src/App.tsx` y los estilos en `src/styles.css`.

## Deployment

El sitio genera archivos estáticos en `dist/` y se publica con GitHub Actions en GitHub Pages. El build de Pages exige aviso integral y usa configuración de Actions para enlace y activación; ver [operación del MVP](docs/product/WEB-010-LEAD-CAPTURE-MVP.md). No se contrató servicio de pago para el piloto.

- URL pública: <https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/>
- Rama canónica de deployment: `agent/initial-mvp`.
- Workflow: `.github/workflows/deploy.yml`.

El trabajo se integra por pull request desde ramas `agent/*`. El nombre técnico heredado del repositorio no debe cambiarse hasta que exista una decisión explícita de migración.

## V4-B

V4-B consolidó la marca visible **XAVA Ingeniería Civil**, reemplazó el recurso único del hero por una secuencia conceptual de cuatro escenas y amplió la comunicación de la oferta técnica.

El hero usa transiciones crossfade discretas entre levantamiento topográfico, render, desarrollo estructural e infraestructura civil. En móvil y con `prefers-reduced-motion` se presenta una escena estática para reducir carga y movimiento.

La oferta incorpora renderizados, topografía, presupuestos, cuantificación, planeación y documentación como capacidades complementarias, sin convertirlas en una cuarta categoría principal de servicios.

## Temporary demo assets

Los siguientes recursos son temporales y conceptuales:

- `src/assets/xava-hero-topography-demo.webp` — topografía y fallback del hero.
- `src/assets/xava-render-demo.webp` — render/previsualización conceptual.
- `src/assets/xava-hero-structure-demo.webp` — estructura en desarrollo.
- `src/assets/xava-hero-infrastructure-demo.webp` — infraestructura civil.
- Los tres proyectos destacados son escenarios conceptuales rotulados como demostrativos.
- El render utilizado en el storytelling es conceptual.

Estos recursos no representan obras, clientes, ubicaciones ni resultados reales de XAVA. Antes de una publicación corporativa deberán sustituirse por:

- video real propio;
- fotografías reales;
- levantamientos reales;
- renders propios;
- casos de éxito reales;
- material autorizado para publicación.

## Decisiones, estado y ruta de producto

- [Product workspace — índice y recuperación](docs/product/README.md)
- [Flujo de trabajo](docs/product/WORKFLOW.md)
- [Backlog operativo](docs/product/BACKLOG.md)
- [Plan maestro v2.8](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#31-pausa-operativa-y-revisión-financiera--cp-web-039-2026-12-13) — CP-WEB-039: pausa de integración y revisión financiera el 20/12/2026.
- [Plan maestro v2.7](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#30-auditoría-y-reclamación-financiera--cp-web-038-2026-12-13) — CP-WEB-038: escalamiento técnico y financiero pendiente, sin cambios adicionales.
- [Subproyecto WhatsApp — CP-WEB-036 / cierre nativo y handoff](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#29-cierre-del-cta-nativo-y-handoff--cp-web-036-2026-12-12) (WEB-021-NATIVE DONE, publicación histórica 381dd0a; Kapso G1 NO-GO)
- [Subproyecto WhatsApp — CP-WEB-030 / prueba nativa y propuesta CTA](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#28-validación-nativa-y-propuesta-de-cta-independiente--cp-web-030-2026-12-12) (enlace y mensajería manual PASS reportado; CTA independiente PROPOSED; API bloqueada) (histórico)
- [Subproyecto WhatsApp — CP-WEB-029 / configuración nativa mínima](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#27-configuración-nativa-mínima--cp-web-029-2026-12-12) (logo, descripción y bienvenida guardados según usuario; G1 NO-GO) (histórico)
- [Subproyecto WhatsApp — CP-WEB-028 / Plan A mínimo](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#26-alcance-mínimo-del-plan-a--cp-web-028-2026-12-12) (app nativa mínima, Kapso API principal; 131031, G1 NO-GO; sin implementar) (histórico)
- [Subproyecto WhatsApp — CP-WEB-027 / escalamiento y estrategia comercial](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#25-escalamiento-y-estrategia-de-integración-comercial--cp-web-027-2026-12-12) (131031 confirmado, solicitud técnica abierta; API preferente para futuro CRM, contingencia nativa; G1 NO-GO, Forms intacto) (histórico)
- [Subproyecto WhatsApp — CP-WEB-026 / validación parcial y viabilidad](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#24-validación-parcial-y-bloqueo-de-envío--cp-web-026-2026-12-12) (Coexistence y recepción PASS; envío Business Account locked FAIL; soporte SENT; G1 NO-GO temporal; Forms conservado) (histórico)
- [Decision log](docs/decision-log.md)
- [Project status / handoff](docs/project-status.md)
- [Product roadmap — de Demo v1.0 a Production v1.0](docs/product-roadmap.md)
- [Corporate memory — formación y formalización](docs/company-memory/README.md)

## Roadmap inmediato

### Completed

- V1 — MVP inicial.
- V2 — refinamiento visual.
- V3 — hardening responsive y credibilidad.
- V4-A — storytelling visual.
- V4-B — marca XAVA, hero secuencial y capacidades técnicas.

P0 cerrado. Referencia funcional verificada: `eca456e658e3e27e987fe1c4c1eb6edd5ac7a45e`.

### Después

Seguir la ruta detallada en [`docs/product-roadmap.md`](docs/product-roadmap.md): identidad final, material real, casos verificados, dominio/correo, formulario funcional, base de solicitudes y clientes, folios, confirmación automática por correo, seguridad, SEO, analytics, QA y **Production v1.0**.

No debe iniciarse una nueva versión automáticamente después de la auditoría.

**CP-WEB-040 — propuesta visual histórica (sustituida por CP-WEB-042):** WEB-040 / DEC-WEB-020 — ajuste cromático del logotipo web FRACXA: azul marino #041426, turquesa #10B9BD y turquesa claro #63D5D5; blanco #FFFFFF para texto/isotipo exterior sobre oscuro. Dirección cromática aceptada por el responsable; asignación HEX propuesta para implementación y revisión visual. Eliminar naranja/amarillo del logo exclusivamente; preservar geometría, composición horizontal, tipografía, fondos, CTA amarillo y WhatsApp verde. READY para Codex, no implementado ni publicado. CP-WEB-039 comercial intacto. [Especificación WEB-040](docs/product/WEB-040-LOGOTIPO-TURQUESA.md).

**CP-WEB-041 — estado comercial vigente:** CP-WEB-041 — Kapso confirma por correo del 14/12/2026, 12:34:03 Monterrey, que Meta Direct Support recibió un caso combinado para WA-INC-004 (131031) y WA-INC-005 (retirada del último método de pago). Referencia única custodiada en Gmail privado; no hay casos separados. Pendiente respuesta de Meta, causa de bloqueo, restricción de siete días, cargos/autorizaciones y procedimiento de retirada. WEB-019 BLOCKED, G1 NO-GO; ambas incidencias OPEN; WA-INC-005 prioritaria. Pausa y revisión manual 20/12 vigentes salvo solución segura anterior. Sin nuevas pruebas ni cambios de activos/pagos. Recepción y envío nativo operativos según Kapso; envío Inbox no revalidado. [Plan maestro v2.9](docs/product/WEB-019-WHATSAPP-CAPTURE-MVP.md#32-caso-combinado-ante-meta--cp-web-041-2026-12-14).

**CP-WEB-043 — dominio corporativo (histórico; actualizado en CP-WEB-044):** WEB-009 IN_PROGRESS (solo planificación documental), CP-WEB-043 / DEC-WEB-021. Dominio fracxa.com adquirido en Spaceship el 2026-12-15 según confirmación del responsable y visto bueno de su hermano; USD 3.80 cotizados con ICANN, renovación anunciada USD 10.68 más posibles cuotas/impuestos. Compra final, titularidad efectiva y fecha de vencimiento pendientes de evidencia privada. Cloudflare es candidato, no proveedor definitivo aprobado. Próxima acción WEB-009-A: corroborar registro y gobernanza por lectura; B: evaluar alternativas y aprobar arquitectura antes de configurar. DNS, hosting y activación NO-GO; sin nuevo gasto ni cambio de publicación. WEB-008, WEB-012/013, WEB-016/017 y gates originales conservados; correo corporativo diferido de la intervención inmediata, cierre WEB-009 condicionado a resolución o aplazamiento formal. WEB-019 sigue BLOCKED; no se modifica su alcance. [Plan maestro WEB-009 v1.0](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-044 — dominio corporativo (histórico; actualizado en CP-WEB-045):** WEB-009-A IN_PROGRESS: compra de fracxa.com acreditada por recibo Spaceship del 15/12/2026, USD 3.80 por un año; vencimiento 15/12/2027, auto-renovación ON por USD 10.88 según panel (tarifa futura no garantizada), privacidad WHOIS privada, registrante individual y contactos configurados; 0 productos conectados. Nameservers launch1.spaceship.net / launch2.spaceship.net, propagación ONLINE según panel, 0 registros DNS personalizados visibles. Pendientes: verificación del contacto, bloqueo de transferencia, DNSSEC/DS y verificación DNS independiente, seguridad/recuperación, responsables y custodia privada del recibo. B–G PROPOSED; configuración, DNS y activación NO-GO. Cloudflare candidato, no seleccionado; primero completar A, evaluar B y aprobar arquitectura, preparar preview independiente antes del cambio efectivo de DNS. Sin cambio de código, servicio, gastos ni alcance comercial; CP-WEB-042 preservado, WEB-019 BLOCKED sin cambios de estado en este checkpoint. [Plan maestro WEB-009 v1.1](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-045 — dominio corporativo (histórico; actualizado en CP-WEB-046):** WEB-009-A IN_PROGRESS (CP-WEB-045): DNSSEC activo en Spaceship; NS y DS contrastados mediante consultas dig de solo lectura desde equipo del responsable a 1.1.1.1 y 8.8.8.8, NOERROR y AD en las tres respuestas. DS coincidente con panel; TTL observados 86400 y 21600 s, no TTL autoritativo confirmado. Fortalecimiento de seguridad realizado por el responsable: 2FA activo según panel, custodia privada de material de recuperación confirmada por declaración, sin inspeccionar ni publicar credenciales. Controles administrativos y revisión de recuperación pendientes antes de cambios críticos. B–G PROPOSED; se puede preparar evaluación B exclusivamente documental sin cerrar A. C/D/F y cualquier cambio de DNS, permisos, proveedor o publicación NO-GO hasta sus gates. Cloudflare sigue candidato. Sin cambios de código, DNS, hosting, alcance comercial ni gastos reportados; último despliegue acreditado CP-WEB-042 preservado. WEB-019 fuera del alcance. [Plan maestro WEB-009 v1.2](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-046 — dominio corporativo (histórico; actualizado en CP-WEB-047):** CP-WEB-046 / DEC-WEB-022: arquitectura objetivo aprobada por responsable el 15/12/2026: Spaceship registrador, Cloudflare DNS Free y Workers Static Assets Free, GitHub Actions como compilador y Codex como ejecutor de implementación/publicación controlada; www.fracxa.com canónico propuesto y apex redirigido tras validación. Workers Builds diferido. Herramientas interactivas en navegador como requisito futuro, sin autorizar desarrollo ni tarifas reales. B: selección documental aprobada; preflight de cuenta, permisos, condiciones, artefacto y recuperación pendiente. A IN_PROGRESS; C–G PROPOSED y NO-GO hasta gates. Sin cambios externos, frontend, DNS, gastos o publicación. Mantener último despliegue CP-WEB-042 y alcance comercial existente; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.3](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-047 — dominio corporativo (histórico; actualizado en CP-WEB-048):** CP-WEB-047: preflight técnico de Codex favorable condicionado para D (preview aislada), NO-GO operativo hasta autorización específica y cierre de controles A/B; publicación y DNS NO-GO. Snapshot remoto 824b027, npm run check PASS reportado con datos sintéticos, 14 archivos/4,079,623 bytes, mayor 1,402,089 bytes; guardas negativas PASS reportado. Código, lockfile y workflow corroborados por revisión remota; build/hash no reproducidos por agente. Arquitectura DEC-WEB-022 sin cambio; B sigue IN_PROGRESS por cuenta, plan, permisos y segregación pendientes. D–G y C no ejecutados. Herramientas interactivas solo capacidad general futura. Sin nuevos servicios, costos, DNS, código ni publicación; CP-WEB-042 preservado, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.4](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-048 — dominio corporativo (histórico; actualizado en CP-WEB-049):** CP-WEB-048: cuenta Cloudflare FRACXA diferenciada de la cuenta del laboratorio, bajo mismo perfil de usuario; Workers Free y Observability Free activos, USD 0 base, sin suscripción de pago ni método de pago visible en Billing. Perfil verificado, administrador autorizado activo y 2FA TOTP observado; custodia redundante de recuperación declarada por responsable, no auditada. Account home muestra pantalla inicial sin recursos visibles; inventario de dominios y Workers por listas específicas aún no corroborado. B: preflight técnico favorable CP-WEB-047 y controles de cuenta principales acreditados por capturas; confirmar inventario específico, alcance efectivo de permisos de despliegue y condiciones antes de D. A IN_PROGRESS con pendientes de Spaceship. D GO técnico condicionado, NO-GO operativo hasta gates A/B y autorización expresa. C/F y publicación NO-GO. Sin cambios DNS, código, publicación ni nuevos cargos reportados; cuenta separada preparada por responsable, sin creación de recursos por agente. DEC-WEB-022 vigente; laboratorio y sandbox previo sin intervención; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.5](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-049 — dominio corporativo (histórico; actualizado en CP-WEB-050):** CP-WEB-049: WEB-009-A DONE para los controles administrativos acordados. Consulta ICANN/RDAP aportada por responsable: fracxa.com, clientTransferProhibited, NS de Spaceship concordantes, registro 15/12/2026 y vencimiento 15/12/2027, privacidad pública corroborada. Soporte humano de Spaceship confirmó el 15/12/2026 que la información de contacto ya está verificada y no requiere acción adicional. Responsable confirmó custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación. No se auditó almacén, no se ensayó recuperación completa ni se designó segundo responsable; continuidad y recuperación operativa deberán revisarse antes de cambios críticos y en G. B IN_PROGRESS: cuenta FRACXA Free segregada y preflight técnico favorable condicionado; inventario específico Domains y Workers & Pages, permisos efectivos y condiciones pendientes. D GO técnico condicionado, NO-GO operativo hasta cierre B, comprobación de gates y autorización expresa; C/F y publicación NO-GO. Sin cambios de infraestructura, DNS, código, costos, permisos ni canales comerciales; CP-WEB-042 y DEC-WEB-022 preservados, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.6](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-050 — dominio corporativo (histórico; actualizado en CP-WEB-051):** CP-WEB-050: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Capturas del responsable en cuenta FRACXA: Domains sin zonas visibles, Workers & Pages (Show all) sin proyectos, subdominio fracxa.workers.dev asignado, consumo diario mostrado 0/100000 solicitudes y 0/200000 eventos de observabilidad; Cloudflare Access requiere configuración Zero Trust, no activada. Plan Free y facturación CP-WEB-048 preservados. Documentación oficial consultada 15/12/2026: assets estáticos sin cargo ni límite de solicitudes, 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día Free, no límite de visitas estáticas. Objetivo USD 0 adicionales, condicionado al alcance estático y condiciones efectivas. Propuesta: responsable crea Worker aislado fracxa-preview tras autorización específica; token Editor de Worker individual existente para Codex si disponible, sin permisos globales, DNS o facturación. Creación exige Admin de producto; sin recurso/token creado ni prueba de permisos efectivos. B no cerrado; GO técnico condicionado para D, NO-GO operativo hasta verificar permisos/recuperación aplicable y autorización específica. Handoff Codex exclusivamente preparatorio; no cambios externos, código, workflows, gastos, DNS ni publicación. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.7](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-051 — dominio corporativo (histórico; actualizado en CP-WEB-052):** CP-WEB-051 / DEC-WEB-023: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Codex reportó GO técnico local con Wrangler 4.173.1 y Node 22.23.5, clon aislado de 28361af, build/check, HTTP e integridad de 14 recursos, noindex, 404, Chrome y recuperación local PASS. Artefacto sintético anterior: 15 archivos (incluido _headers), 4,079,809 bytes; TAR 4,096,000 bytes, SHA-256 reportado dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03. Solo loopback: WhatsApp real, Forms ficticio, aviso sintético; no apto para Internet. El responsable aprueba preview pública de ensayo con ambos CTA inactivos, preservando apariencia, identificación de ensayo/noindex y sin captación; autoriza adecuación local y nuevo paquete, no creación de Worker/token ni despliegue remoto. Nuevo hash/manifiesto, custodia privada recuperable fuera de /tmp, revisión visual y permisos efectivos pendientes. No se encontró credencial disponible para comprobar acceso. Creación neutra y token individual requieren autorización posterior y comprobación efectiva antes de desplegar; B no cerrado. D GO técnico local, NO-GO remoto; C/F y publicación NO-GO. Sin cambios de infraestructura, código canónico, workflows, DNS, costos ni canales comerciales. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.8](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-052 — dominio corporativo (histórico; actualizado en CP-WEB-053):** CP-WEB-052: A DONE para controles acordados; B IN_PROGRESS. Codex reporta fixture definitivo sin captación conforme DEC-WEB-023, compilado desde cfa062b en copia aislada con Node 22.23.5 y Wrangler 4.173.1; 6 grupos de pruebas PASS: compilación, ausencia de destinos Forms/WhatsApp incluso variantes codificadas, botones nativos inactivos y cero solicitudes externas/ventanas en pruebas 390/820/1440, navegación y aviso sintético identificado, HTTP/integridad/noindex/noarchive/404, recuperación local. TAR fracxa-CP051-fixture.tar de 4,096,000 bytes; 15 entradas (14 públicas y _headers), 4,079,131 bytes; SHA-256 reportado 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052. El responsable confirmó aceptación visual y aprobó guardar el kit en carpeta privada del servidor personal, fuera de Git público; ruta concreta, copia y verificación de hash persistente aún pendientes. No recompilar ni modificar el artefacto aceptado. Permisos efectivos, creación neutra y rollback remoto NOT_RUN. D GO técnico para solicitar creación futura del Worker neutro fracxa-preview; NO-GO operativo remoto hasta custodia y autorización específica de creación, comprobación de permisos y autorización de despliegue. C/F y publicación no autorizadas; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. Sin cambios de infraestructura ni código. [Plan maestro WEB-009 v1.9](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-053 — dominio corporativo (histórico; actualizado en CP-WEB-054):** CP-WEB-053: el responsable autoriza reutilizar el repositorio privado corporativo existente xava-corporate-memory para custodia del kit técnico sanitizado CP-WEB-052, en subárbol separado technical-archive/WEB-009/CP-WEB-052. Sustituye la propuesta de carpeta privada del servidor como destino remoto; conservar copia local persistente controlada. Visibilidad privada y acceso autorizado corroborados, excepción acotada de binarios y destino documental preparados en repositorio privado; carga y recuperación remota pendientes. No ampliar colaboradores o permisos: las carpetas no son fronteras de acceso en GitHub. No copiar datos jurídicos/personales, originales, secretos ni artefactos privados al repo público; no habilitar CI/Pages o sincronización. Fixture aceptado CP-WEB-052 intacto; B IN_PROGRESS, D remoto NO-GO. No autoriza Worker, token, despliegue, DNS ni cambio de infraestructura. CP-WEB-042 y DEC-WEB-022/023 preservados. [Plan maestro WEB-009 v1.10](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-054 — dominio corporativo (histórico; actualizado en CP-WEB-055):** CP-WEB-054: custodia remota del fixture aceptado CP-WEB-052 PASS según informe Codex compartido por responsable; PR privado #2 integrado en main (fae8b11f7203ba54df9c372eed167d6329ec939f). Agente documental contrastó visibilidad private, commit, PR y cuatro cambios exclusivamente en subárbol técnico autorizado (TAR, manifiesto, kit comprimido y README); no descargó binarios ni reprodujo pruebas. Codex reporta TAR de 4,096,000 bytes idéntico al original, SHA-256 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052, extracción limpia 15/15 entradas conformes al manifiesto remoto y 20/20 archivos del kit coincidentes con originales; solo normalización de metadatos del contenedor exterior. Privacidad antes/después y revisión de contenido sin secretos/datos personales según informe, sin acceso jurídico ni ampliación de permisos. Original conservado en /tmp; segunda copia local persistente pendiente de ruta autorizada, no confundir con custodia remota ya acreditada. No repetir compilación, custodia remota ni auditorías satisfactorias. A DONE para controles acordados; B IN_PROGRESS por permisos efectivos y recuperación aplicable. D GO técnico para solicitar autorización específica de creación neutra, NO-GO operativo remoto. Responsable prefiere ejecución técnica por Codex, no manual por defecto; acceso autorizado requerido, no inferir autorización de creación, token, despliegue, DNS o gasto. C/F y publicación NO-GO; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. [Plan maestro WEB-009 v1.11](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-055 — dominio corporativo (histórico; actualizado en CP-WEB-056):** CP-WEB-055: creación neutra de fracxa-preview autorizada expresamente y PASS reportado por Codex en cuenta FRACXA. URL HTTPS https://fracxa-preview.fracxa.workers.dev/ devuelve 200, texto de ensayo y noindex; versión inicial de retorno registrada, tráfico 100%, USD 0 adicionales según Codex. B IN_PROGRESS: credencial temporal de creación revocada y Worker accesible después (evidencia del responsable); comprobar acceso Editor limitado y controles de recuperación aplicables; D IN_PROGRESS — Worker neutro creado, despliegue del fixture NO-GO hasta autorización separada. No se ha desplegado el paquete aceptado ni autorizado DNS, dominio o producción. Cuota de cinco horas inferior al 10% según último aviso: parar ejecución técnica y retomar con cuota suficiente. Custodia remota CP-WEB-054 conservada; no repetir pruebas ni recompilar. Copia local persistente sigue pendiente. Pages CP-WEB-042, WEB-019 y gates C/E/F/G preservados. [Plan maestro WEB-009 v1.12](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-056 — dominio corporativo (histórico; actualizado en CP-WEB-057):** CP-WEB-056: acceso Individual Workers Editor limitado a fracxa-preview, lectura y escritura efectivas PASS según Codex; ensayo remoto sin captación desplegado, retorno a versión neutra y restauración exacta PASS. Preview https://fracxa-preview.fracxa.workers.dev/ activa; D DONE para el ensayo sin captación; aceptación visual confirmada por responsable (DOM-E49). B IN_PROGRESS: controles técnicos del ensayo acreditados; copia local persistente aún pendiente de ruta autorizada, conservar custodia remota CP-WEB-054; credencial Editor temporal eliminada según confirmación del responsable (DOM-E50). No repetir build, despliegue ni rollback sin motivo. C/F/G PROPOSED; E READY para candidato local bajo DEC-WEB-024, excepción WEB-008 limitada a migración intermedia autorizada; DNS/hostname/publicación efectiva pendientes de autorización específica. Pages CP-WEB-042 y WEB-019 preservados. Costo adicional previsto USD 0 bajo Workers Free, no facturación auditada. [Plan maestro WEB-009 v1.14](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-057 — preflight inicial (histórico; ver seguimiento):** CP-WEB-057: E REVIEW — candidato productivo CP-WEB-042 reconstruido y QA técnico PASS según Codex, 14/14 archivos idénticos al contenido servido por Pages; aceptación local y custodia persistente pendientes. C IN_PROGRESS — preflight público PASS, TTL autoritativo padre DS 86400 s y NS 172800 s; inventario de panel, función de A del ápice, retirada DS manteniendo firma y alta DS externo pendientes. NO-GO cambios DS/NS, creación de recursos y publicación hasta controles/autorizaciones específicas. B IN_PROGRESS copia local fixture pendiente; D DONE ensayo aceptado; F/G PROPOSED. DEC-WEB-024 vigente, sin nuevas funcionalidades. No repetir build ni consultas acreditadas salvo revalidación necesaria antes de cambio; preservar Pages, preview y WEB-019. [Plan maestro WEB-009 v1.15](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-057 — intento productivo (histórico; ver cierre técnico):** CP-WEB-057 — seguimiento 16/12/2026: candidato local aceptado por responsable; zona fracxa.com incorporada a Cloudflare Free, NS asignados josephine.ns.cloudflare.com y kai.ns.cloudflare.com, delegación original sin cambio reportado. Worker separado fracxa-production creado, Editor individual temporal creado. Primer despliegue FAIL de integridad remota en assets/calle-BqSKWme6.webp; retorno seguro PASS a versión inicial Hello World, 100% tráfico según Codex. E BLOCKED para activación hasta diagnóstico y nueva validación autorizada; candidato local aceptado no invalidado por sí mismo. C IN_PROGRESS zona preparada, transición DS/NS NO-GO; F/G PROPOSED; B IN_PROGRESS custodia persistente no confirmada. D DONE. No recompilar, cambiar proveedor, DNS o preview; no reactivar versión fallida sin autorización específica. DEC-WEB-024 vigente. [Plan maestro WEB-009 v1.16](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-057 — cierre técnico histórico (ver CP-WEB-058):** CP-WEB-057 — cierre técnico 16/12/2026: custodia persistente PASS, candidato 14/14, fixture 15/15 y kit de recuperación con hash original según Codex. E BLOCKED para activación: causa de diferencia remota indeterminada; comparación local/TAR/Pages idéntica, evidencia HTTP de fallo no conservada. Worker productivo permanece Hello World versión inicial 73ca33d6-29b6-450f-90c1-308c65a47e7a al 100%; versión fallida 9024b707-2204-4681-b446-8b8d85d2f33a existe, URLs específicas deshabilitadas. D DONE, C IN_PROGRESS zona Free preparada, DS/NS NO-GO, F/G PROPOSED. B custodia acreditada, conservar IN_PROGRESS hasta cerrar controles aplicables sin inferir otros gates. Cuota 20% cinco horas/54% semanal al cierre; suspender ejecución técnica, revocar Editor temporal (pendiente de confirmación). Próximo: con cuota suficiente y autorización específica, prueba acotada de la versión existente, guardar cuerpo/cabeceras de imagen y retornar a estado seguro; no recompilar, no redesplegar sin causa, no cambiar DNS ni preview. DEC-WEB-024 vigente. [Plan maestro WEB-009 v1.16](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-058 — validación productiva (histórico; ver transición):** CP-WEB-058 — 16/12/2026: candidato productivo PASS técnico remoto, versión existente 9024b707-2204-4681-b446-8b8d85d2f33a activa 100% en https://fracxa-production.fracxa.workers.dev/ según informe Codex. 14/14 archivos idénticos al TAR, 404, QA responsive, privacidad v1.1, CTA y noindex limitado al hostname técnico PASS; causa histórica de diferencia WebP indeterminada/no reproducida, bloqueo de integridad levantado. E REVIEW — aceptación visual remota confirmada; QA final tras vincular dominio pendiente; B REVIEW — controles técnicos y custodia PASS, cierre de acceso temporal y revisión de condiciones aplicables pendientes; D DONE; C IN_PROGRESS zona Free preparada, GO preparación, NO-GO retirada DS/cambio NS; F/G PROPOSED. Versión inicial de retorno disponible, no se repite ciclo de recuperación. Cuota 92% cinco horas/52% semanal a 21:32 UTC; costo adicional previsto USD 0. DEC-WEB-024 vigente; preservar Pages, preview y WEB-019. No iniciar corte sin autorización específica y resolver continuidad de firma/NS anterior, revalidar TTL .com. [Plan maestro WEB-009 v1.17](docs/product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-058 — espera DS (histórico; ver CP-WEB-059):** CP-WEB-058 — transición iniciada, DOM-E64: responsable ejecutó desactivación DNSSEC en Spaceship después de conocer riesgo residual; captura muestra Deshabilitado y NS Spaceship. Consultas directas a a.gtld-servers.net y b.gtld-servers.net 16/12/2026 21:53:34 UTC (15:53:34 Monterrey) NOERROR, aa, ANSWER 0 para DS, SOA .com TTL 900. Retirada DS PASS en ambos puntos observados; no implica ausencia en todos los resolvers. C IN_PROGRESS espera TTL DS anterior 86400 s; no cambiar NS antes del 17/12/2026 21:53:34 UTC (15:53:34 Monterrey), referencia operativa redondeada 15:54 local, previa revalidación y autorización específica. Mantener DNSSEC deshabilitado y NS actuales; no publicar nuevo DS. B REVIEW, D DONE, E REVIEW QA remoto y aceptación PASS, QA final dominio pendiente; F/G PROPOSED. DEC-WEB-024 vigente, candidato técnico activo según último informe; preservar Pages/preview/WEB-019. Cierre Editor productivo confirmado por responsable (DOM-E65). [Plan maestro v1.17](docs/product/WEB-009-DOMAIN-HOSTING.md).

**Cierre de jornada 16/12:** [Reanudación del 17/12](docs/product/WEB-009-DOMAIN-HOSTING.md#cierre-de-jornada-y-reanudación-del-17122026--fuente-vigente-cp-web-058). CP-WEB-058/v1.17 fue la fuente previa (histórico); espera DS hasta 15:54 Monterrey, precontrol y autorización antes de cambio NS. [DEC-WEB-025](docs/decision-log.md#dec-web-025--selección-integrada-de-infraestructura-antes-de-adquirir-dominios-2026-12-16) fija evaluación conjunta de registrador/DNS/hosting antes de compra. Sin transferencia ni cambio de arquitectura FRACXA. No repetir despliegues o QA acreditados.

**CP-WEB-059 — estado al cierre (histórico; ver CP-WEB-060):** precontrol PASS DOM-E66/67; responsable cambió NS en Spaceship y confirmó guardado DOM-E68. DOM-E69: padre .com a/b confirma josephine.ns.cloudflare.com y kai.ns.cloudflare.com, TTL 172800 s, DS ausente, NOERROR, a las 22:17:21 UTC (16:17:21 Monterrey). DOM-E70: Cloudflare Free sigue Pending, verificación solicitada y en curso; no implica propagación global ni zona Active. WEB-009 A DONE; B REVIEW controles/custodia PASS, condiciones aplicables pendientes; C IN_PROGRESS delegación PASS, activación y DNSSEC pendientes; D DONE; E REVIEW QA remoto/aceptación CP-WEB-058 PASS, QA dominio pendiente; F/G PROPOSED. Mantener NS nuevos, sin DS nuevo hasta al menos 19/12/2026 22:17:21 UTC (16:17:21 Monterrey; referencia operativa 16:18), previa revalidación y autorización específica. Próximo: comprobar Overview Active, entonces autorización específica para asociar www al Worker existente y configurar redirección apex/HTTPS/QA, sin esperar TTL NS para web intermedia bajo DEC-WEB-024. No repetir cambio NS, rebuild, deploy ni pruebas acreditadas; preservar Pages/preview/WEB-019. DEC-WEB-025 vigente. Publicación no confirmada. [Plan maestro v1.18 y reanudación](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-059--delegación-confirmada-y-activación-pendiente-2026-12-17).

**CP-WEB-060 — estado al cierre (histórico; ver CP-WEB-061):** Cloudflare Free Active; www.fracxa.com asociado a fracxa-production existente; acceso público observado y transporte/redirecciones PASS a 23:11:50–51 UTC (17:11:50–51 Monterrey). Apex A 192.0.2.0 Proxied Auto, www Worker Proxied Auto, sin A de parking visibles; regla FRACXA - Root to WWW 301 preserva ruta/query, Always Use HTTPS ON, certificados activos. A DONE; B REVIEW (condiciones aplicables pendientes), C IN_PROGRESS (delegación/Active PASS, DNSSEC pendiente), D DONE, E REVIEW (QA final funcional/externo/indexación pendiente), F IN_PROGRESS (asociación y transporte PASS, aceptación formal y gates restantes pendientes), G PROPOSED. Publicación intermedia operativa, no Production v1.0 ni WEB-009 DONE. Próximo: QA acotado al hostname y aceptación explícita; DNSSEC solo después del 19/12/2026 22:17:21 UTC (16:17:21 Monterrey; referencia 16:18), revalidación y autorización específica. Mantener NS, Worker, Pages/preview y WEB-019; no rebuild, redeploy ni repetir PASS sin causa. DEC-WEB-024/025 vigentes. [Plan maestro v1.19 y reanudación](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-060--publicación-intermedia-y-validación-https-2026-12-17).

**CP-WEB-061 — estado al cierre (17/12/2026; histórico):** URL https://www.fracxa.com/ registrada en Meta y dominio raíz fracxa.com Verificado mediante TXT DNS (DOM-E80–84). Cloudflare: apex A 192.0.2.0 Proxied Auto, www Worker fracxa-production Proxied Auto, TXT apex `facebook-domain-verification=[valor omitido]`, DNS only, Auto; conservar los tres. Verificación jurídica diferida: responsable confirma acta constitutiva en trámite; Meta exige documento oficial, no se envió. No implica verificación empresarial, resolución WhatsApp/Kapso ni ampliación comercial. CP-WEB-060 conserva PASS transporte; A DONE, B REVIEW, C IN_PROGRESS (DNSSEC pendiente), D DONE, E REVIEW, F IN_PROGRESS, G PROPOSED. Próximo: QA final acotado y aceptación formal; DNSSEC no antes de 19/12/2026 22:17:21 UTC (16:17:21 Monterrey; operativo 16:18), previa revalidación y autorización específica. No repetir TXT/Meta, NS, build ni deploy sin causa. [Plan maestro v1.20 y reanudación](docs/product/WEB-009-DOMAIN-HOSTING.md#cp-web-061--verificación-del-dominio-corporativo-ante-meta-2026-12-17).
