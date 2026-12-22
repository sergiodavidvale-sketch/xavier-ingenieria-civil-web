# WEB-043 — Conexión del portal operativo (22/12/2026)

Integración mínima del módulo Proyectos con la API de solo lectura https://api.fracxa.com/api/public/. Las fichas y derivados autorizados se consultan sin credenciales; no se usa almacenamiento local ni datos del borrador. Se conservan las tres tarjetas estáticas solo como respaldo ante fallo de catálogo, no si la API devuelve cero publicaciones. Sin cambios de menú, contacto, simulador, DNS de www ni infraestructuras. Se reutiliza la galería y comparador de V5. La rama canónica contiene exclusivamente el módulo público; backend y administración siguen en agent/web-043-portafolio-proyectos.

npm run check y git diff --check locales PASS. Publicar únicamente tras validar API y aislamiento de admin, mediante el workflow Cloudflare production existente, con su aprobación. Estado de activación y evidencias en WEB-043-PROJECT-PORTFOLIO.md de la rama WEB-043.
