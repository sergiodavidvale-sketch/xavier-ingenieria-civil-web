# Backlog inicial — producto digital

**Corte:** 2026-12-09. Propuesta de trabajo, no calendario comprometido. Las prioridades y dependencias se ajustan mediante decisiones documentadas. P0 es la única fase lista para comenzar. No marcar DONE sin evidencia.

| ID | Fase | Entregable / criterio de aceptación | Depende de | Estado |
|---|---|---|---|---|
| WEB-001 | P0 | Auditoría V4-B: navegación, hero, oferta, contacto, responsive, accesibilidad básica, rendimiento y honestidad de demo; evidencias y lista de hallazgos | Baseline V4-B | IN_PROGRESS — revisión estática y CI documentadas; [QA navegador pendiente](WEB-001-AUDIT-V4B.md) |
| WEB-002 | P0 | Cierre de correcciones críticas/menores acordadas; congelar Demo v1.0 con commit/tag y aprobación | 001 | PROPOSED |
| WEB-003 | P1 | Brief de identidad FRACXA: público, propuesta de valor, descriptor, tono y referencias; respetar nombre y relación nominal con FRACXA, S.A. de C.V. ya aprobados | 002 | PROPOSED |
| WEB-004 | P1 | Sistema visual aprobado: logo/isotipo, paleta, tipografía, componentes, responsive, accesibilidad y aplicaciones | 003 | PROPOSED |
| WEB-005 | P2 | Inventario real de fotografías, renders, videos y proyectos; permisos y fichas completas | 003 | PROPOSED |
| WEB-006 | P2 | Arquitectura de información, textos y oferta verificada; mapa de sitio y prototipos | 004,005 | PROPOSED |
| WEB-007 | P2 | Pipeline de contenido: ingesta, clasificación, optimización, revisión, publicación y retiro; evaluar CMS si aporta valor | 005,006 | PROPOSED |
| WEB-008 | P3 | Web corporativa implementada en preview: páginas, navegación, portafolio, recursos reales y CTA; sin falsas atribuciones | 004,006,007 | PROPOSED |
| WEB-009 | P3 | Datos comerciales autorizados, dominio/correo elegidos y plan DNS/hosting/preview; no publicar datos no confirmados | 003,008 | PROPOSED |
| WEB-010 | P4 | Requisitos de captación: formulario, campos mínimos, folio, estados, destinatarios, errores, notificaciones, métricas | 008 | PROPOSED |
| WEB-011 | P4 | Arquitectura y modelo de datos aprobados: API/DB/autenticación, proveedores, costo, entornos y plan de migración | 010 | PROPOSED |
| WEB-012 | P4 | Gate de privacidad y seguridad: aviso aplicable, acceso, retención, antiabuso, backups y pruebas con datos sintéticos | 011 | PROPOSED |
| WEB-013 | P5 | Captación operativa en staging: envío validado, persistencia, folio, confirmación y aviso interno, reintentos sin duplicados | 009,010,011,012 | PROPOSED |
| WEB-014 | P5 | Panel privado de gestión: solicitudes, responsables, estados e historial; acceso autorizado probado | 012,013 | PROPOSED |
| WEB-015 | P6 | Gestión comercial mínima: prospectos, clientes, oportunidades y cotizaciones/referencias; seguimiento y filtros | 014 | PROPOSED |
| WEB-016 | P7 | SEO, accesibilidad, rendimiento, analítica responsable, QA end-to-end, monitoreo y recuperación | 008,012,013,015 | PROPOSED |
| WEB-017 | P7 | Go/no-go Production v1.0: aprobación, dominio/TLS, contacto real, aviso, seguridad, pruebas y rollback; publicación y smoke test | 009,012,016 | PROPOSED |
| WEB-018 | P7 | Operación: responsables de contenido, prospectos, soporte y mantenimiento; revisión de métricas y backups | 017 | PROPOSED |

Fuera de alcance inicial: portal de clientes, gestión integral de obra, ERP/contabilidad, automatizaciones complejas, cobros, adjuntos de clientes sin diseño de seguridad. Registrar nueva decisión si se incorporan.

## Criterio de selección

Continuar WEB-001 con pruebas de navegador antes de cerrar P0. **FRACXA** es el nombre definitivo aprobado para la marca corporativa y el producto digital; **FRAXA** queda como propuesta anterior sustituida. Esta decisión no inicia WEB-003: su brief y sistema visual siguen sujetos a la secuencia de dependencias. Seleccionar una tarea acotada a la vez y cerrar sus criterios antes de abrir otras dependientes. Los IDs son estables: no reutilizarlos si una tarea se elimina o sustituye. Los hallazgos de auditoría se convertirán en tareas nuevas cuando exista evidencia.
