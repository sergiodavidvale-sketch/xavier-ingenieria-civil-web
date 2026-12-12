# Receptor experimental WEB-019-SB — 2026-12-12

Copia funcional del código de prueba entregado en chat, con la corrección TextDecoder ignoreBOM:false aplicada en Cloudflare. No es exportación byte a byte del Worker desplegado (formato distinto, sin acceso directo al panel). No es backend de producción, no enviar mensajes, no integrar con sitio ni Google, no desplegar desde esta rama automáticamente.

- Node.js 22: ejecutar `node services/whatsapp-sandbox/test.mjs` desde raíz; sin dependencias adicionales. 17 pruebas PASS en entorno aislado el 12/12/2026 después de corregir TextDecoder. Fixtures ficticios. No usar sus valores como credenciales reales.
- Worker: GET /health y POST /webhooks/kapso; v2, HMAC-SHA256 del cuerpo crudo, límite 64 KiB, filtro de remitente y contacto, extracción de selección permitida. Los únicos nombres de secrets son KAPSO_WEBHOOK_SECRET, KAPSO_SANDBOX_ID, KAPSO_TEST_PHONE. Valores reales solo en panel/gestor privado.
- 7 pruebas HTTP en Worker desplegado PASS reportadas por usuario (4 básicas, 3 firmadas simuladas). Registro real text sandbox_received observado. Botones/listas reales entrantes pendientes; no confundir con pruebas sintéticas o Inbox.
- No dedup/replay persistente ni estado conversacional; no efectos externos; aún no apto para producción. Logs personalizados mínimos, Cloudflare agrega metadatos técnicos. Revisar costos reales y confirmación de configuración de logs antes de cerrar.
- Rollback experimental: desactivar webhook Sandbox en Kapso; solo luego desactivar/eliminar Worker si procede. Mantener YCloud/FRACXA intactos. No conectar GitHub a Cloudflare.

La rama es archivo experimental, sin merge a la rama canónica, sin workflow de despliegue nuevo. npm run check del frontend y git diff --check local del repo no ejecutados; playbooks globales del equipo no accesibles. Consultar CP-WEB-021 en rama canónica para estado vigente.
