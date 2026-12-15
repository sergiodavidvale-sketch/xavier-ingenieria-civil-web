# WEB-009-D — Validación y aceptación del fixture (CP-WEB-052)

CP-WEB-052: A DONE para controles acordados; B IN_PROGRESS. Codex reporta fixture definitivo sin captación conforme DEC-WEB-023, compilado desde cfa062b en copia aislada con Node 22.23.5 y Wrangler 4.173.1; 6 grupos de pruebas PASS: compilación, ausencia de destinos Forms/WhatsApp incluso variantes codificadas, botones nativos inactivos y cero solicitudes externas/ventanas en pruebas 390/820/1440, navegación y aviso sintético identificado, HTTP/integridad/noindex/noarchive/404, recuperación local. TAR fracxa-CP051-fixture.tar de 4,096,000 bytes; 15 entradas (14 públicas y _headers), 4,079,131 bytes; SHA-256 reportado 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052. El responsable confirmó aceptación visual y aprobó guardar el kit en carpeta privada del servidor personal, fuera de Git público; ruta concreta, copia y verificación de hash persistente aún pendientes. No recompilar ni modificar el artefacto aceptado. Permisos efectivos, creación neutra y rollback remoto NOT_RUN. D GO técnico para solicitar creación futura del Worker neutro fracxa-preview; NO-GO operativo remoto hasta custodia y autorización específica de creación, comprobación de permisos y autorización de despliegue. C/F y publicación no autorizadas; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. Sin cambios de infraestructura ni código.

## Evidencias del informe Codex

| Grupo | Estado reportado |
|---|---|
| Compilación | npm ci --offline, npm run check, git diff --check PASS |
| Destinos | 15 archivos inspeccionados, variantes codificadas; botones nativos disabled sin href, enlaces solo fragmentos |
| Interacción | Ratón/teclado a 390/820/1440 px; cero solicitudes HTTP externas y ventanas nuevas |
| Renderizado | Navegación, aviso sintético y rótulo de ensayo; sin desbordamiento horizontal |
| HTTP | 14 recursos byte a byte, noindex/noarchive; 404 en ruta desconocida, JS ausente y /_headers |
| Recuperación | Extracción limpia y 15 entradas cotejadas con manifiesto |

Checkout habitual preservado limpio en 438f1b1 según informe. Preview local reportada en 127.0.0.1:8794; no se afirma disponibilidad actual. Paquete anterior solo loopback. El responsable acepta diseño y botones inactivos. La copia persistente del kit completo está pendiente; no copiar al repositorio público ni al repo jurídico. [Handoff de custodia](WEB-009-D-CUSTODY-CODEX.md).

Fuente: informe Codex y confirmaciones del responsable en conversación. Sin acceso directo a Lenovo, TAR, capturas, playbooks globales o Cloudflare; resultados no reproducidos por agente documental. Permiso, TLS, rollback remoto y aceptación remota NOT_RUN. No autorización de creación/despliegue.
