# Flujo de trabajo y aceptación del producto

**Versión propuesta:** 1.0 — 2026-12-09. Aplicar como organización documental; no implica aprobación de funcionalidades ni lanzamiento.

## Ciclo por fase / tarea

1. **Recuperar contexto:** archivos de entrada, último checkpoint, rama base, cambios no integrados, decisiones y dependencias.
2. **Definir:** crear o seleccionar ID WEB-NNN; registrar problema, alcance, exclusiones, entregable y criterio de aceptación observable. Para cambios visuales, acordar brief y referencia visual antes de programar. Para funciones comerciales, definir caso de uso, entradas, salidas, permisos y errores.
3. **Proponer:** comparar alternativas cuando cambien identidad, infraestructura, datos, costos, seguridad o alcance. Registrar decisión DEC-WEB-NNN y estado PROPOSED/APPROVED/SUPERSEDED. No convertir hipótesis en acuerdos.
4. **Implementar:** rama `agent/web-<id>-<tema>` desde la base canónica o rama de integración explícitamente aprobada. Cambios pequeños y coherentes; no modificar demo publicada accidentalmente. Mantener contenido de prueba sintético.
5. **Validar:** comparar con criterios, revisar diff, ejecutar `npm run check` y `git diff --check` para cambios de código; añadir pruebas de flujo, accesibilidad, seguridad y dispositivos según fase. Para cambios exclusivamente documentales, revisar enlaces, consistencia, privacidad y diff; no afirmar pruebas no ejecutadas.
6. **Revisar:** PR con objetivo, IDs, evidencia, limitaciones, cambios de datos/seguridad, riesgos y rollback. El usuario aprueba gates de identidad, cambios de alcance y lanzamiento. Separar aprobación documental, merge, build, deployment y aceptación visual.
7. **Cerrar y persistir:** actualizar estado, backlog, decisión si aplica y checkpoint con fecha, rama, commit/PR, evidencias, pendientes y próxima acción; verificar que sean recuperables.

## Estados y puertas

Backlog: PROPOSED → READY → IN_PROGRESS → REVIEW → DONE; BLOCKED si falta una decisión o insumo. DONE requiere evidencia. Una fase se cierra solo al cumplir criterios de su gate y registrar visto bueno; merge no significa aceptación ni deployment exitoso.

## Ramas y publicación

- `agent/initial-mvp`: rama canónica actual y origen de los workflows manuales de producción y GitHub Pages histórico. No renombrar ni cambiar su configuración sin decisión.
- Ramas de trabajo por tarea; los cambios de diseño pueden revisarse localmente o en una preview separada antes de integrarse. No usar Pages público como entorno de datos reales.
- [CP-WEB-076](WEB-009-DOMAIN-HOSTING.md#cp-web-076--publicación-automática-de-ensayo-2026-12-19): ensayo automatizado en `agent/preview` con Actions y Pages `fracxa-acceso-01`. Actualizar esa rama deliberadamente con candidato revisado; no ejecutar código externo/no revisado con secretos. Producción se regula por [CP-WEB-077](WEB-009-DOMAIN-HOSTING.md#cp-web-077--publicación-controlada-de-producción-2026-12-19): revisión/merge de candidato aprobado, Actions → `FRACXA - Cloudflare production` → `Run workflow` desde `agent/initial-mvp` → validar build/artefacto → `Review deployments` → aprobación expresa del responsable → publicación y verificación. No aprobar gate sin el responsable; no disparar producción por push. [CP-WEB-078](WEB-009-DOMAIN-HOSTING.md#cp-web-078--verificación-automática-de-producción-validada-2026-12-20): dejar `verify_run_id` vacío para publicación normal; indicar ID de ejecución productiva completada con artefacto aún disponible para verificar de solo lectura (build/deploy omitidos, sin credencial Cloudflare). No republicar solo para reintentar verificación. GitHub Pages histórico queda manual. Preservar Pages anterior y Worker manual; seguir [mantenimiento CP-WEB-079](WEB-009-DOMAIN-HOSTING.md#cp-web-079--qa-funcional-y-mantenimiento-operativo-2026-12-20) para vigencia de credenciales/dominio, custodia y recuperación; [CP-WEB-080](WEB-009-DOMAIN-HOSTING.md#cp-web-080--aceptación-formal-y-cierre-de-web-009-2026-12-20) cierra WEB-009 sin alterar gates de otros proyectos. Los cambios de aviso se autorizan por texto, se guardan en configuración de contenido y se publican mediante el mismo gate; no publicar el texto privado en Git. Los cambios funcionales, de privacidad, captación o backend requieren sus propios gates.
- No activar servicios, planes de pago, dominio, envío de correos reales ni recolección de datos sin autorización expresa y gates correspondientes.
- Registrar tag/release o commit verificable al congelar una versión. No asignar etiquetas de release que no existan.

## Control previo para cambios críticos (CP-WEB-038)

Antes de proponer cambios de facturación, identidades, activos, vinculación de proveedores o permisos críticos: comprobar fuente vigente y alcance, riesgo, costo, condiciones de reversión y autorización expresa. Si la reversión no es verificable, no presentar el cambio como experimento reversible. Priorizar lectura y soporte; no escalar pruebas por ensayo y error. Distinguir recepción nativa, recepción Inbox, envío por API y entrega comprobada; no inferir PASS de un estado de salud. Separar incidentes financieros de técnicos y registrar número de caso real, no solo solicitud interna. No guardar datos financieros o identificadores privados en Git.

## Checklist por PR

- ID de tarea y alcance definido; evidencia de revisión.
- Dependencias y decisiones actualizadas; ningún secreto/dato real privado en código, docs, logs, screenshots o PR.
- Pruebas realmente ejecutadas (PASS/FAIL/NOT_RUN, con razón); cambios visuales revisados en móvil/tablet/escritorio cuando corresponda.
- Criterios de aceptación; impacto de despliegue y rollback.
- Estado, backlog y checkpoint alineados; próximo paso claro.

## Plantilla de checkpoint

Fecha | fase/tarea | rama/PR/commit | objetivo | decisiones | qué se hizo | qué se comprobó (con evidencia) | qué no se comprobó | pendientes/bloqueos | próxima acción | estado de publicación. No copiar todo el chat: conservar decisiones, requisitos y resultados.

## Regla de mínima intervención y persistencia (2026-12-15)

Aplicar el mínimo control útil: reutilizar evidencias vigentes, ejecutar solo verificaciones afectadas o necesarias para el gate siguiente y agrupar operaciones compatibles sin fusionar autorizaciones distintas. No repetir auditorías, recompilar artefactos aceptados, investigar proveedores ya elegidos, crear servicios o abrir checkpoints por lectura, instrucciones o microacciones. Una sola evidencia por hito real, con referencia al commit/PR y límites; mantener estados y backlog coherentes. Codex ejecuta preferentemente las operaciones técnicas; ChatGPT consolida documentación a partir de salidas reales; el responsable conserva autorización y aceptación. Si falta cuota, acceso o reversibilidad aplicable, detenerse en estado seguro; no improvisar cambios manuales ni conceder privilegios amplios. Esta regla no suprime controles de seguridad, gates ni autorización explícita. Para merges exclusivamente documentales que no deban publicar Pages, usar [skip ci] y comprobar ausencia de ejecución del workflow de despliegue.

## Selección integrada antes de adquirir infraestructura (DEC-WEB-025)

Antes de comprar un dominio o contratar infraestructura para un proyecto nuevo, evaluar conjuntamente registrador, DNS/DNSSEC, alojamiento y TLS, con costos de adquisición/renovación/operación, esfuerzo de integración/migración, seguridad, portabilidad y reversión. Si Cloudflare es destino previsto, comparar primero Cloudflare Registrar con registrador externo; preferir integración nativa cuando sea compatible con requisitos y costo total, no por defecto irreversible. Registrar alternativas, limitaciones, fuentes vigentes y aprobación antes de comprar; no activar servicios ni gastos por inferencia. Para sitios nuevos sin dependencias activas, ajustar controles al riesgo y evitar ensayos o ventanas de migración innecesarios. Para dominios existentes, inventariar servicios y DNSSEC antes de intervenir.

Evaluar costo total y esfuerzo, no solo promoción de dominio. Incluir requisitos y restricciones de NS, DNSSEC, TLS, correo, titularidad, MFA, recuperación y salida de proveedor. Ver [DEC-WEB-025](../decision-log.md#dec-web-025--selección-integrada-de-infraestructura-antes-de-adquirir-dominios-2026-12-16) y [evaluación WEB-009-B](references/web-009/WEB-009-B-HOSTING-PUBLICATION.md). Para esta clase de decisión, actualizar el brief existente y obtener aprobación antes de compra; no crear un nuevo flujo de trabajo por defecto.
