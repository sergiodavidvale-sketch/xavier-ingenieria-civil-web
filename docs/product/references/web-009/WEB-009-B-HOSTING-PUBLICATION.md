# WEB-009-B — Evaluación de alojamiento y estrategia de publicación

**Versión 1.0 | 2026-12-15 | CP-WEB-046 | DEC-WEB-022**
**Resultado:** arquitectura objetivo aprobada por el responsable; ejecución NO-GO. Complemento del [plan maestro](../../WEB-009-DOMAIN-HOSTING.md), no backlog paralelo.

## 1. Requisitos y comparación

Base técnica revisada: .github/workflows/deploy.yml, vite.config.ts, package.json en commit 1ab0bb4f484273d73fe9187fba29ec51740317fd. React/TypeScript/Vite, base relativa, Node 22, npm ci y npm run check (lint, typecheck, build); salida dist. El build actual consume configuración de aviso y captación autorizados. No leer valores privados, no suponer que un build vacío es equivalente. No se compiló ni inventarió dist en este checkpoint.

| Alternativa | Costo inicial previsto | Evaluación |
|---|---|---|
| Workers Static Assets Free | USD 0/mes para archivos estáticos | Seleccionado como objetivo. Solicitudes estáticas gratuitas sin cuota de solicitudes; 20,000 archivos por versión Free, 25 MiB por archivo; sujeta a condiciones y límites. No ejecutar script por solicitud para el MVP. |
| Cloudflare Pages Free | USD 0/mes en alojamiento estático | Alternativa compatible; documentación actual recomienda Workers Static Assets para nuevos sitios estáticos y Workers Builds para integración Git nueva. |
| Netlify Free | USD 0/mes; 300 créditos/mes | Alternativa secundaria sujeta a límite duro, consumo y condiciones de uso; comprobar compatibilidad comercial efectiva antes de elegir. |
| Vercel Hobby | USD 0/mes | No elegible para uso comercial; plan personal/no comercial. |
| GitHub Pages | USD 0/mes | Demo vigente; política restringe alojamiento de negocios en línea y sitios principalmente transaccionales/SaaS. No elegir como destino comercial definitivo; conservación durante transición sujeta a condiciones. |

Workers Builds es mecanismo CI/CD, no otro hosting obligatorio. Se difiere: ya existe GitHub Actions y no se desea conexión Git con despliegue automático. No asumir gratuidad de ejecuciones dinámicas, APIs, almacenamiento adicional, servicios de video o productos de pago. Revisar condiciones de cuenta antes de creación. Cloudflare Free no garantiza disponibilidad contractual perpetua. Sin costos nuevos autorizados; USD 3.80 dominio pagado, USD 10.88 renovación anunciada (variable). DNS, TLS, alojamiento estático objetivo USD 0 adicionales; no comprar correo ni hosting extra.

## 2. Arquitectura y separación

Spaceship mantiene registro; Cloudflare DNS Free y DNSSEC administrarán exclusivamente fracxa.com tras gate C. Workers Static Assets entrega HTML/CSS/JS/imágenes, sin dependencia de equipo local, API, DB, R2, Tunnel, Workers AI o backend. Propuesta de hostname canónico www.fracxa.com con apex redirigido permanentemente tras prueba TLS y aceptación; confirmar hostname en gate F. Custom Domains requiere zona activa en Cloudflare, comprobar conflictos y emisión de certificado. No asociar dominio hasta entonces.

Preferir cuenta empresarial separada de laboratorio personal, o segregación comprobada y aprobada. Crear recurso inicial solo mediante administrador autorizado después de preflight y permiso expreso. Identificar cuenta y Worker objetivo sin publicar IDs privados. Documentación de roles actual permite Editor de Worker individual existente; creación requiere Admin de producto. No conceder rol global a Codex/CI por comodidad. Evaluar compatibilidad de Custom Domains con roles (documentación advierte limitaciones de alcance individual); separar vinculación de dominio como operación administrativa con permisos de zona estrictamente necesarios y revisar si requiere alcance adicional. Sin credenciales de producción en PR/forks, logs, archivos estáticos o chat. Si no es viable limitar alcance, detener y proponer operación manual del responsable o cuenta separada. Sin token creado ahora.

## 3. Estrategia de publicación con Codex (aprobada como diseño)

1. Recuperar AGENTS.md, playbooks globales del equipo, plan maestro, WORKFLOW, BACKLOG, CHECKPOINTS, decisiones y Git status. Crear rama de tarea desde commit verificado; conservar cambios ajenos. Si faltan playbooks, registrar límite y seguir protocolo versionado; no iniciar acción crítica sin preflight.
2. Codex prepara propuesta y plan de ejecución D, inventario de artefacto, configuración mínima reproducible, versión fijada de herramienta de despliegue, estimación de costo y rollback; revisión del responsable antes de crear recursos o credenciales. No ejecutar asistentes de auto-configuración indiscriminadamente. No implementar simulador en esta tarea.
3. Compilar con lockfile, Node 22, npm ci, npm run check, git diff --check; conservar guardas Vite y configuración aprobada de aviso, enlace de encuestado y captura. Para preview usar datos sintéticos o proteger acceso si contiene contenido no público; no activar captación real. Distinguir preview sintética de candidato final equivalente a producción. No incluir secretos en bundle ni subir archivos .env; verificar que solo salgan assets aprobados. Medir conteo y tamaños individuales, total, manifest y SHA-256 de artefacto empaquetado; verificar límites, URLs, rutas directas y errores 404.
4. Preparar preview remota independiente sin dominio personalizado (preferir Worker Previews cuando se confirme disponibilidad y aislamiento; alternativamente Worker de staging separado). Proteger contenido no público antes de compartir y comprobar noindex; noindex no es control de acceso. Entregar URL real, commit/versión, capturas 390/820/1440 y resultados. No declarar éxito si el responsable no puede abrirla. La URL de versión puede usar bindings de producción y expirar; no confundirla con entorno aislado. No ejecutar despliegue productivo para crear una preview. Primer recurso de prueba solo tras autorización.
5. Gate E: validar aviso integral v1.1, navegación, imágenes, menú, accesibilidad, Google Forms y WhatsApp nativo; revisar destinos sin enviar mensajes ni formularios reales sin permiso. Para candidato de producción, validar exacto artefacto autorizado en entorno apropiado; si preview sintética requiere otra configuración, generar y revisar candidato final separado, no promover la versión sintética. Aprobación visual y funcional explícita vinculada al commit, hash y versión. No promover por merge ni por resultado de CI.
6. Gate C/F: completar A, aprobar plan DNS con DS autoritativo/TTL, rollback y autorización separada. Activar zona y asociar hostname según secuencia documentada por proveedor; validar HTTPS, redirección y DNSSEC. Inicialmente publicación controlada por Codex bajo instrucción expresa del responsable, con artefacto aprobado; evaluar carga directa o Wrangler de versión fijada. El comando deploy puede publicar de inmediato: no usar contra producción hasta gate. Si se usa upload de versión sin activar, confirmar comportamiento en cuenta y comando, y promover exactamente esa versión; si no es viable, subir el mismo artefacto verificado en operación manual autorizada.
7. Automatización posterior, no en CP-WEB-046: flujo GitHub Actions independiente y explícito, disparo manual, entorno protegido con revisión requerida si disponible; limitar ramas, permisos, secretos y concurrencia; no usar código no confiable con credenciales. Probar que no hay publicación por push/merge/doc-only y que la revisión realmente bloquea. No tocar deploy.yml existente hasta plan aprobado (actualmente publica GitHub Pages en push canónico, por lo que merge de código puede publicar allí). Definir estrategia de coexistencia y retirar publicación antigua solo tras autorización y validación de destino. Revisión de PR y aprobación de producción son eventos distintos.
8. Smoke test externo y registro de URL, versión, hash, commit, resultados y rollback; conservar recuperación fuera de retención temporal. Cloudflare desde noviembre 2026 conserva versiones 30 días con excepción de últimas 100 y activas; GitHub Actions en repos públicos permite retención de artefactos hasta 90 días. Guardar artefacto aprobado y manifest de forma persistente bajo custodia autorizada (no secretos; no depender solo del proveedor). Probar recuperación en entorno no productivo; rollback de código no revierte DNS ni servicios externos. No prometer recuperación instantánea.

## 4. Interactividad futura — requisito de capacidad, no funcionalidad autorizada

El responsable solicita capacidad para simulador preliminar de presupuestos y herramientas sencillas de ingeniería civil. React/TypeScript/JS ejecutan cálculo en navegador; el hosting solo distribuye assets, sin cobro de ejecución de Workers por esos cálculos locales. Posibles ejemplos: cantidades y superficies, escenarios de costos, gráficas, visualización de planos/modelos 3D y PDF generado localmente. No fijar nombre comercial, diseño, calendario ni tarea nueva sin brief. No copiar tarifas ficticias del ejemplo conversacional a producción.

Cada herramienta futura: tarea específica con caso de uso, alcance y validación por responsable técnico de ingeniería civil; fórmulas/unidades, fuentes y fecha de precios, supuestos, moneda, impuestos, exclusiones, rango orientativo y aviso no vinculante, validación de entradas (vacío, cero, negativos, extremos), pruebas de cálculo, móvil y accesibilidad. No presentar resultados como diseño estructural certificado ni cotización contractual. Precios y lógica del cliente son inspeccionables; no publicar márgenes, información confidencial o datos reales de clientes. No guardar ni enviar datos sin revisión de privacidad y autorización; descarga local sin transmisión como opción. Si se necesitan precios privados, autenticación, persistencia central o APIs, abrir decisión independiente de backend, costos, seguridad y privacidad. Videos sujetos a límite por archivo y ausencia de soporte parcial Range en Static Assets; no resolver introduciendo Worker dinámico sin revisión.

## 5. Preflight y puertas pendientes

| Gate | Evidencia exigida |
|---|---|
| A | Contacto registrante, bloqueo de transferencia, recuperación/rotación privada, responsables y custodia de recibo; no se marca DONE ahora |
| B | Selección documental APPROVED; comprobar plan y términos efectivos, cuenta/segregación, permisos, límites de artifact y estrategia de recuperación; no crear recursos para comprobar |
| D/E | Autorización específica, preview aislada y accesible, build/manifest/hash, pruebas y aprobación del candidato |
| C | Inventario de registros y DS/TTL autoritativo, procedimiento vigente de delegación, ventana y rollback aprobados |
| F | WEB-008 o excepción expresa, gates anteriores, dominio/TLS/QA final y autorización publicación |
| G | Runbook operativo, renovación, retención de artefactos, SEO WEB-016; correo diferido |

## 6. Fuentes oficiales verificadas (15/12/2026)

- [Workers Static Assets: costos y limitaciones](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/) y [límites](https://developers.cloudflare.com/workers/platform/limits/): archivos estáticos, diferencias respecto de script, límites y Range.
- [Pages Direct Upload](https://developers.cloudflare.com/pages/get-started/direct-upload/) y [Pages Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/): recomendación de Workers para nuevos proyectos; [Workers CI/CD](https://developers.cloudflare.com/workers/ci-cd/) y [Direct Uploads](https://developers.cloudflare.com/workers/static-assets/direct-upload/).
- [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/): zona activa y asociación; [roles y permisos](https://developers.cloudflare.com/workers/authorization/workers/): scopes y limitaciones.
- [Versiones y deployments](https://developers.cloudflare.com/workers/versions-and-deployments/), [comparación de previews](https://developers.cloudflare.com/workers/previews/compare-workflows/), [previews](https://developers.cloudflare.com/workers/previews/), [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/) y [retención, 19/11/2026](https://developers.cloudflare.com/changelog/post/2026-11-19-workers-pages-version-retention/).
- [GitHub Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits), [entornos](https://docs.github.com/en/actions/how-tos/deploy/configure-and-manage-deployments/manage-environments), [retención Actions](https://docs.github.com/en/repositories/managing-your-repositorys-settings-and-features/enabling-features-for-your-repository/managing-github-actions-settings-for-a-repository).
- [Netlify créditos](https://docs.netlify.com/manage/billing/billing-for-credit-based-plans/credit-based-pricing-plans/), [Vercel Hobby](https://vercel.com/docs/plans/hobby), [Cloudflare términos](https://www.cloudflare.com/terms-update/).

**Límites:** verificación documental; no acceso a cuenta Cloudflare ni terminal/playbooks globales, no inventario de dist ni pruebas de compilación, despliegue, navegador o rollback. No se ha creado Worker, token, entorno, workflow ni cambio DNS. Revisar fuentes nuevamente antes de ejecución.

## 7. Actualización CP-WEB-047

[Preflight Codex y revisión](WEB-009-B-PREFLIGHT-CODEX.md): compatibilidad técnica favorable condicionada, build sintético reportado con 14 archivos/4,079,623 bytes. Selección sin cambios. B pendiente de comprobar cuenta, plan y segregación/permisos; A abierto, D NO-GO operativo hasta autorización. No ampliar alcance de herramientas interactivas.

## Actualización CP-WEB-048 (2026-12-15)

Cuenta FRACXA separada del laboratorio, Workers/Observability Free vigentes, facturación sin suscripción pagada ni método de pago visible, administrador y 2FA confirmados por capturas; recuperación bajo custodia privada declarada. [Evidencias](README.md#cp-web-048--inspección-cloudflare-2026-12-15). Account home sin recursos visibles; comprobar listas específicas y permisos efectivos antes de D. Pendientes de A permanecen. No habilitar tokens, apps, dominio ni planes de pago hasta autorización específica; D conserva GO técnico condicionado y NO-GO operativo. No se amplía alcance de herramientas interactivas.
