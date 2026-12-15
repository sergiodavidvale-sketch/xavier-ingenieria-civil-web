# WEB-009-B — Informe de preflight Codex y revisión documental

**CP-WEB-047 | 2026-12-15 | v1.0**  
Fuente: informe de Codex compartido por el responsable en conversación, sintetizado sin credenciales ni destinos privados. Revisión independiente de configuración versionada mediante GitHub, no repetición de pruebas locales. [Plan maestro](../../WEB-009-DOMAIN-HOSTING.md) · [Arquitectura aprobada](WEB-009-B-HOSTING-PUBLICATION.md).

## 1. Dictamen y alcance

GO técnico condicionado para preparar D (preview aislada). NO-GO operativo mientras no se resuelvan controles A/B y se obtenga autorización expresa para D. NO-GO para publicación productiva o DNS. No equivale a aceptación de hosting, disponibilidad real del plan o cierre del preflight. No cambiar arquitectura DEC-WEB-022. Interactividad futura solo requisito general, sin desarrollo, precios ni prototipos.

## 2. Evidencia de compilación aportada por Codex

| Control | Resultado y procedencia |
|---|---|
| Base remota | 824b02704436810e323446d61962b85e078b186b, corroborada en GitHub |
| Checkout local | 438f1b1, según informe; Codex evaluó snapshot temporal del commit remoto sin actualizar el checkout |
| Git local | Checkout limpio y git diff --check PASS, reportados |
| Runtime | Node 22.23.5; npm ci --offline desde caché, reportados |
| Lockfile | React 19.2.8, TypeScript 6.0.3, Vite 8.2.1; corroborados remotamente |
| npm run check | PASS lint/typecheck/build productivo con datos sintéticos, reportado |
| dist | 14 archivos, 4,079,623 bytes (4.08 MB decimales); mayor 1,402,089 bytes (1.34 MiB); HTML/JS/CSS, 8 WebP, 2 fuentes, PNG; reportado |
| Márgenes | 14/20,000 archivos (0.07%); mayor 1,402,089/26,214,400 bytes (5.35%); según límites citados en informe |
| Guardas negativas | Aviso obligatorio ausente y formulario inválido rechazados; PASS reportado |
| TAR sintético SHA-256 | 37d22cb48a360aa57a23a172236ad66e497a7493a08e5bdccc55c2b88cc7a5d4, reportado; no se recibió ni verificó el TAR ni su custodia persistente |

No utilizar hash sintético como identidad de candidato real. Medir y registrar por separado artefacto final con configuración aprobada, manifiesto y hash. No se accedió a Lenovo ni a logs brutos; no declarar reproducción independiente. Antes de modificar archivos en Lenovo, recuperar rama actual, verificar git status y diferencias, y reconciliar con remoto sin sobrescribir cambios ajenos. No disparar workflow Pages para ensayo: push canónico y workflow_dispatch pueden publicar. Fuentes versionadas: [Vite](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/blob/824b02704436810e323446d61962b85e078b186b/vite.config.ts), [workflow](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/blob/824b02704436810e323446d61962b85e078b186b/.github/workflows/deploy.yml), [lockfile](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/blob/824b02704436810e323446d61962b85e078b186b/package-lock.json).

## 3. Hallazgos de seguridad y equivalencia

- Vite base relativa y navegación por fragmentos; comprobar /#aviso-de-privacidad, recursos y 404 real. No SPA fallback indiscriminado. Mantener exclusivamente assets.directory apuntando a dist; fijar Wrangler y compatibility_date en la fase autorizada.
- Aviso: FRACXA_PAGES_REQUIRED=true y texto íntegro v1.1 aprobado; guarda solo comprueba presencia, App.tsx aplica etiqueta v1.0 si falta prefijo esperado. Cotejo textual y visual desde contacto, footer y acceso directo, no inferir equivalencia por build.
- Forms: FRACXA_PAGES_CAPTURE debe coincidir con configuración autorizada; ausencia o valor distinto de true puede deshabilitar captación aun con build PASS. FRACXA_PAGES_FORM valida formato viewform, no identidad; comparar destino sin enviar respuestas.
- WhatsApp nativo: siteConfig incluye destino real incluso en build sintético; restringir acceso a preview o evitar navegación/envío accidental y captación real. No sustituir enlace productivo sin autorización, no probar envío. Si requiere fixture distinto, validar candidato final por separado.
- Código de frontend inspeccionable; no introducir credenciales, precios confidenciales ni márgenes. Interactividad futura ejecutada localmente sin backend.
- Cuenta separada preferida; si se usa cuenta compartida, demostrar segregación y permisos. Creación inicial por administrador autorizado; Editor individual existente para despliegue cuando alcance efectivo lo permita; Custom Domains es operación separada con permisos de zona y posibles limitaciones del rol individual. Confirmar plan Free, identidad y costo efectivo antes de crear recursos, no usar credenciales de laboratorio.

## 4. Secuencia de continuación

1. A/B por lectura: verificar contacto registrante, bloqueo de transferencia, responsables, recuperación y custodia recibo; en Cloudflare comprobar cuenta/segregación, plan Free efectivo, permisos y condiciones, sin crear recursos. Completar revisión privada de recuperación/rotación de respaldo antes de cambios críticos.
2. D solo tras autorización específica y gates A/B: Codex prepara preview aislada sin dominio corporativo con datos sintéticos; no confundir URL de versión con entorno independiente. Protección de acceso según contenido, noindex y URL accesible al responsable. No modificar workflow Pages ni desplegar producción para obtener preview.
3. E: candidato con datos autorizados, manifest/hash y TAR bajo custodia persistente; comprobar tamaños y vistas 390/820/1440, teclado, navegación, imágenes, fuentes, aviso íntegro, destino Forms/WhatsApp sin enviar, 404, acceso directo y recuperación no productiva. Aprobación vinculada a versión exacta.
4. C/F: autorización separada, inventario y DS/TTL autoritativo, ventana, reversión, gate WEB-008 o excepción expresa, hostname, TLS, redirección y smoke test. No proceder por inferencia.
5. Recuperación: paquete aprobado fuera de retención temporal; probar rollback y pestaña previamente abierta para detectar inconsistencias de assets. Rollback de Worker no revierte DNS/TLS ni servicios externos.

## 5. Pendientes y límites

Plan y permisos reales Cloudflare, segregación, recuperación, aviso y formulario productivos, preview, browser/QA, restauración, estado público Pages, DNS autoritativo, DNSSEC y TLS nuevos: NOT_RUN/pendientes. Último despliegue acreditado CP-WEB-042, no se consultó HTTP externo en este checkpoint. Playbooks globales/terminal no accesibles por agente. Validaciones locales reportadas por Codex; no se modificaron repositorio ni servicios durante su preflight según informe. Revisión documental posterior mediante GitHub no equivale a ejecución de Codex. No conservar mensajes de aprobación de comandos ni secretos en Git.

Referencias del informe: [límites Workers](https://developers.cloudflare.com/workers/platform/limits/), [Static Assets](https://developers.cloudflare.com/workers/static-assets/), [roles](https://developers.cloudflare.com/workers/authorization/workers/), [previews](https://developers.cloudflare.com/workers/previews/compare-workflows/), [Custom Domains](https://developers.cloudflare.com/workers/configuration/routing/custom-domains/), [rollback](https://developers.cloudflare.com/workers/versions-and-deployments/rollbacks/), [version skew](https://developers.cloudflare.com/workers/versions-and-deployments/version-skew/). Referencias aportadas por Codex, revalidar vigencia antes de ejecutar.

## Actualización CP-WEB-048 (2026-12-15)

Cuenta FRACXA separada del laboratorio, Workers/Observability Free vigentes, facturación sin suscripción pagada ni método de pago visible, administrador y 2FA confirmados por capturas; recuperación bajo custodia privada declarada. [Evidencias](README.md#cp-web-048--inspección-cloudflare-2026-12-15). Account home sin recursos visibles; comprobar listas específicas y permisos efectivos antes de D. Pendientes de A permanecen. No habilitar tokens, apps, dominio ni planes de pago hasta autorización específica; D conserva GO técnico condicionado y NO-GO operativo. No se amplía alcance de herramientas interactivas.

## Actualización CP-WEB-049 (2026-12-15)

CP-WEB-049: WEB-009-A DONE para los controles administrativos acordados. Consulta ICANN/RDAP aportada por responsable: fracxa.com, clientTransferProhibited, NS de Spaceship concordantes, registro 15/12/2026 y vencimiento 15/12/2027, privacidad pública corroborada. Soporte humano de Spaceship confirmó el 15/12/2026 que la información de contacto ya está verificada y no requiere acción adicional. Responsable confirmó custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación. No se auditó almacén, no se ensayó recuperación completa ni se designó segundo responsable; continuidad y recuperación operativa deberán revisarse antes de cambios críticos y en G. B IN_PROGRESS: cuenta FRACXA Free segregada y preflight técnico favorable condicionado; inventario específico Domains y Workers & Pages, permisos efectivos y condiciones pendientes. D GO técnico condicionado, NO-GO operativo hasta cierre B, comprobación de gates y autorización expresa; C/F y publicación NO-GO. Sin cambios de infraestructura, DNS, código, costos, permisos ni canales comerciales; CP-WEB-042 y DEC-WEB-022 preservados, WEB-019 fuera de alcance. [Evidencias DOM-E23 a DOM-E26](README.md#cp-web-049--rdap-contacto-y-gobernanza-2026-12-15). No repetir preflight técnico sintético por este cambio documental; verificar recuperación operativa y gates antes de cambios críticos.

## Actualización CP-WEB-050 (2026-12-15)

CP-WEB-050: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Capturas del responsable en cuenta FRACXA: Domains sin zonas visibles, Workers & Pages (Show all) sin proyectos, subdominio fracxa.workers.dev asignado, consumo diario mostrado 0/100000 solicitudes y 0/200000 eventos de observabilidad; Cloudflare Access requiere configuración Zero Trust, no activada. Plan Free y facturación CP-WEB-048 preservados. Documentación oficial consultada 15/12/2026: assets estáticos sin cargo ni límite de solicitudes, 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día Free, no límite de visitas estáticas. Objetivo USD 0 adicionales, condicionado al alcance estático y condiciones efectivas. Propuesta: responsable crea Worker aislado fracxa-preview tras autorización específica; token Editor de Worker individual existente para Codex si disponible, sin permisos globales, DNS o facturación. Creación exige Admin de producto; sin recurso/token creado ni prueba de permisos efectivos. B no cerrado; GO técnico condicionado para D, NO-GO operativo hasta verificar permisos/recuperación aplicable y autorización específica. Handoff Codex exclusivamente preparatorio; no cambios externos, código, workflows, gastos, DNS ni publicación. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Evidencias DOM-E27 a DOM-E30](README.md#cp-web-050--inventarios-y-estrategia-de-permisos-2026-12-15). [Handoff Codex B/D](WEB-009-D-CODEX-HANDOFF.md).

## Actualización CP-WEB-051 (2026-12-15)

CP-WEB-051 / DEC-WEB-023: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Codex reportó GO técnico local con Wrangler 4.173.1 y Node 22.23.5, clon aislado de 28361af, build/check, HTTP e integridad de 14 recursos, noindex, 404, Chrome y recuperación local PASS. Artefacto sintético anterior: 15 archivos (incluido _headers), 4,079,809 bytes; TAR 4,096,000 bytes, SHA-256 reportado dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03. Solo loopback: WhatsApp real, Forms ficticio, aviso sintético; no apto para Internet. El responsable aprueba preview pública de ensayo con ambos CTA inactivos, preservando apariencia, identificación de ensayo/noindex y sin captación; autoriza adecuación local y nuevo paquete, no creación de Worker/token ni despliegue remoto. Nuevo hash/manifiesto, custodia privada recuperable fuera de /tmp, revisión visual y permisos efectivos pendientes. No se encontró credencial disponible para comprobar acceso. Creación neutra y token individual requieren autorización posterior y comprobación efectiva antes de desplegar; B no cerrado. D GO técnico local, NO-GO remoto; C/F y publicación NO-GO. Sin cambios de infraestructura, código canónico, workflows, DNS, costos ni canales comerciales. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Informe local](WEB-009-D-LOCAL-VALIDATION.md), [evidencias](README.md#cp-web-051--validación-local-y-modalidad-de-ensayo-2026-12-15) y [handoff](WEB-009-D-FIXTURE-CODEX.md).
