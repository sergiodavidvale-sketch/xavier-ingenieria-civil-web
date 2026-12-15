# WEB-009-D — Instrucción definitiva Codex: fixture público sin captación (v1.0)

2026-12-15 | CP-WEB-051 | WEB-009 v1.8 | DEC-WEB-021/022/023.

## Autorización y objetivo

El responsable aprueba la preview pública de ensayo con Google Forms y WhatsApp inactivos. Autorizada exclusivamente la adecuación local y respaldo privado acordado, no creación de recurso/token, modificación de permisos o despliegue remoto. Preservar apariencia y separar fixture del candidato productivo.

## Contexto y Git

Leer /home/sergio/AGENTS.md, /home/sergio/AI-PROJECT-PLAYBOOK.md, AGENTS.md, README, project-status, roadmap, product/README, WORKFLOW, BACKLOG, CHECKPOINTS, decision-log, ARCHITECTURE, WEB-009 v1.8, [informe local](WEB-009-D-LOCAL-VALIDATION.md) y [handoff anterior](WEB-009-D-CODEX-HANDOFF.md). Verificar Git local/remoto y PR. Preservar checkout habitual (438f1b1 y origin local 6529435 según informe; revalidar). Retomar clon aislado anterior si existe, verificar código técnico 28361af y contrastar nuevo checkpoint documental. Si desapareció el entorno temporal, reconstruir aisladamente con lockfiles. No reset/clean/stash/pull destructivo, push, merge ni Actions/deploy.yml.

## Adecuación mínima

- Mantener identidad, diseño, responsive, navegación, recursos y apariencia de CTA. Identificar discretamente “Entorno de prueba — contacto deshabilitado”; aviso sintético identificado como ensayo, no confundir con aviso auténtico v1.1.
- Deshabilitar Forms y WhatsApp en todas las instancias del fixture: sin href externo activo, handlers que abran destinos, submit, redirecciones ni destinos copiables de captación. Eliminar destinos reales y ficticios innecesarios del artefacto; comprobar bundle/HTML/DOM y variantes codificadas. Mantener semántica accesible de inactividad; no simular envío. Si hay otro canal real no cubierto, detener y reportar antes de exponerlo.
- Solo cambios aislados de ensayo; preservar guardas Vite, configuración, secretos, flags y canales productivos. Sin información privada; conservar noindex/noarchive, que no constituye control de acceso.
- Reusar Node 22.23.5, Wrangler 4.173.1/lockfile si disponibles, name fracxa-preview, compatibility_date 2026-12-01, workers_dev true, preview_urls false, assets.directory ./dist, not_found_handling none. Sin script dinámico, bindings ni dependencias innecesarias.

## Verificación focalizada

Ejecutar npm run check y git diff --check en entorno aislado. Revisar CTA inertes con teclado/ratón y sin solicitud externa, ausencia de destinos en artefacto, navegación por fragmentos, aviso de ensayo, noindex, 404 real, integridad HTTP y recuperación local de nuevo TAR. Capturas 390/820/1440 px o NOT_RUN motivado. No enviar formularios/mensajes ni abrir destinos comerciales. Registrar PASS/FAIL/NOT_RUN con evidencia; no repetir auditoría de proveedores. El hash anterior dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03 es solo loopback y no identifica el nuevo paquete.

## Entregables

Nuevo dist y TAR, manifiesto SHA-256 por archivo, hash del TAR, inventario de tamaños, configuración, lockfile, identificación de commit, diff/receta reproducible del fixture, pruebas y procedimiento de recuperación. Copia recuperable fuera de /tmp en almacenamiento privado acordado con responsable; verificar hash tras copia/extracción. Si no está acordada la ubicación o no hay acceso, no asumirla: entregar paquete y pedir destino privado, marcar custodia pendiente. No subir paquete ni secretos/rutas privadas a Git. URL local en Lenovo y comando de arranque/reinicio comprobado; aceptación visual pendiente del responsable.

## Parada

Entregar informe ejecutivo con resultados, nuevo hash, custodia, URL local, costo previsto USD 0 estático y GO/NO-GO para futura creación neutra de fracxa-preview. No crear Worker/token, OAuth, Zero Trust, ni ejecutar deploy/upload. Proponer paso exacto posterior por administrador, versión de retorno, permiso individual y lectura de historial; lectura no demuestra escritura. Si no se puede limitar permiso, proponer carga manual autorizada. B no cierra por adecuación local. D remoto NO-GO hasta autorizaciones específicas y controles. No tocar DNS/DNSSEC, dominio, facturación, GitHub Pages, Meta/Kapso, laboratorio, backend, CRM, correo, interactividad o workflows. No promover fixture a candidato productivo. Preservar CP-WEB-042.

## Actualización CP-WEB-052

Adecuación local completada según Codex; aceptación visual confirmada y custodia privada aprobada. No recompilar ni alterar fixture aceptado. Usar [informe definitivo](WEB-009-D-FIXTURE-VALIDATION.md) y [handoff de custodia](WEB-009-D-CUSTODY-CODEX.md). Copia/hash persistentes pendientes; no creación o despliegue autorizado.
