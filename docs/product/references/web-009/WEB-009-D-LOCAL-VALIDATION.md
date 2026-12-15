# WEB-009-B/D — Validación local de Wrangler (v1.0)

CP-WEB-051 | 2026-12-15 | Fuente: informe de Codex compartido por el responsable. Síntesis sanitizada; no acceso del agente documental al servidor, TAR, manifiesto ni logs brutos.

## Entorno y configuración reportados

- Remoto canónico 28361af69425343a0abfe368d45489d187fe65de; checkout habitual limpio en 438f1b1, referencia origin local 6529435; clon temporal aislado rama agent/web-009-d-preview-prep. Sin push ni Actions reportados.
- Node 22.23.5, Wrangler 4.173.1 con lockfile independiente; name fracxa-preview, compatibility_date 2026-12-01, workers_dev true, preview_urls false, assets.directory ./dist, not_found_handling none. Solo assets estáticos.
- Preview loopback 127.0.0.1:8793; aviso por fragmento; script de reinicio probado por Codex. Disponibilidad actual no corroborada.
- 14 archivos públicos + _headers, 4,079,809 bytes; mayor 1,402,089 bytes; TAR 4,096,000 bytes. SHA-256 reportado: dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03. Custodia temporal, no persistente.

## Pruebas reportadas

| Control | Estado | Evidencia |
|---|---|---|
| Instalación/compilación | PASS reportado | npm ci --offline, npm run check, git diff --check en clon |
| HTTP e integridad | PASS reportado | 14 recursos byte a byte |
| Indexación y rutas | PASS reportado | X-Robots-Tag noindex, nofollow, noarchive en 14 recursos; ruta desconocida, JS ausente y /_headers 404 |
| Renderizado | PASS reportado | Chrome, React, aviso por fragmento y destinos inspeccionados; sin envíos |
| Recuperación local | PASS reportado | TAR extraído en directorio vacío, 15 entradas contrastadas |
| Aislamiento de captación pública | NO-GO para paquete anterior | Forms ficticio, WhatsApp real; CSP no impide copiar enlace; solo loopback |
| Permiso efectivo Cloudflare | NOT_RUN | No se encontró credencial disponible; no recurso/token creado |
| Candidato final, TLS, QA remoto, rollback Cloudflare | NOT_RUN | Aviso auténtico v1.1, identidad Forms, flag, WhatsApp y recuperación remota pendientes |

## Decisión y continuación

DEC-WEB-023 aprueba fixture público de ensayo con ambos CTA inactivos, sin alterar producción. Nuevo paquete/hash, manifiesto, identificación de ensayo, verificación focalizada y custodia privada recuperable fuera de /tmp. No publicar paquete anterior ni promover fixture a producción. [Handoff de adecuación](WEB-009-D-FIXTURE-CODEX.md).

B sigue IN_PROGRESS; D remoto NO-GO. Codex propuso creación neutra mediante administrador previa autorización separada, versión de retorno, permiso individual, lectura de deployments y despliegue posterior autorizado; si mínimo privilegio no es viable, carga manual autorizada. C/F requieren gates independientes. Costo previsto USD 0 adicionales bajo Free estático, condicionado a alcance y plan.

Resultados proceden del informe y no se reprodujeron por agente documental. Sin acceso a Lenovo, playbooks globales, cuenta, TAR o logs brutos. No pruebas nuevas ni modificaciones externas.
