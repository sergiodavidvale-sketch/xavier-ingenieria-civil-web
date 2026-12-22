# AGENTS.md — xavier-ingenieria-civil-web

Sigue el flujo obligatorio de `/home/sergio/AGENTS.md`.

- Lee `/home/sergio/AI-PROJECT-PLAYBOOK.md` antes de planear, programar o depurar.
- Antes de escribir, verifica rama/base, estado de Git y alcance autorizado.
- La demo V4-B se mantiene estática hasta cerrar su gate. La evolución hacia sitio corporativo, captación y gestión comercial está permitida por fases aprobadas; no introducir backend, proveedores ni datos reales antes de los gates de arquitectura y seguridad.
- Si los archivos globales locales no están disponibles, dejar constancia y seguir el protocolo versionado de este repo; no afirmar que fueron leídos.
- Trata los datos comerciales, legales, de contacto y de portafolio como provisionales hasta su validación.
- Código: `npm run check` y `git diff --check` antes del checkpoint. Documentación: diff, enlaces, coherencia y privacidad; anotar pruebas NOT_RUN.

## Memoria de producto (2026-12-19)

- Identifica la tarea desde el estado de [README](README.md) o [project-status](docs/project-status.md); recupera el último checkpoint y la sección vigente de la fuente rectora, no todo el historial.
- Consulta BACKLOG para prioridades, WORKFLOW para cambios/gates, roadmap e índice de producto para alcance; decisiones, CONTENT_REGISTER y ARCHITECTURE solo cuando sean pertinentes. Verifica rama/PR antes de escribir.
- Preserva gates, estado, backlog y checkpoint cuando cambie un resultado sustantivo. Merge no equivale a aceptación ni despliegue. Sin credenciales, prospectos ni datos privados en el repo público; no activar gastos ni captación sin aprobación.

## Continuidad y eficiencia de IA (2026-12-19)

- Regla independiente del proveedor: menor modelo/esfuerzo suficiente. Instant para consultas y borradores; Sol estándar bajo/medio para tareas ordinarias; razonamiento alto/Astra solo por complejidad o riesgo. Evitar Fast y agentes paralelos por defecto. No afirmar que se cambió el modelo.
- Definir objetivo, alcance y cierre; pedir autorización antes de ampliar trabajo o ejecutar cambios críticos (acceso, costo, seguridad y reversión). No crear planes, subproyectos o informes innecesarios.
- Leer secciones pertinentes, reutilizar evidencia vigente, evitar volcados/largos logs. Agrupar controles afectados, preservar pruebas obligatorias y no repetir PASS sin cambio o fallo. Si hay espera obligatoria, parar y revalidar al vencer; no reintentar por rutina.
- ChatGPT/Codex comparten cuota según plan; el reinicio de 5 h no repone la semanal. Si el responsable reporta saldo semanal: >60% operación optimizada; 30–60% priorizar Sol; 15–30% Instant y agentes imprescindibles; <15% solo críticos. Umbrales internos, no oficiales. Si saldo/acceso insuficiente, detener en estado recuperable; no inventar saldo ni autorizar compras.
- Respuestas breves; un cierre por resultado real con commit, evidencia, reservas y siguiente paso; no microcheckpoints. Cambios de reglas se trazan por su commit. Git es la memoria portable; no asumir que otro agente carga este archivo.
- Para WEB-009 usar el [plan maestro vigente](docs/product/WEB-009-DOMAIN-HOSTING.md), no instrucciones históricas.

- **Precompra de infraestructura (DEC-WEB-025):** Antes de comprar un dominio o contratar infraestructura para un proyecto nuevo, evaluar conjuntamente registrador, DNS/DNSSEC, alojamiento y TLS, con costos de adquisición/renovación/operación, esfuerzo de integración/migración, seguridad, portabilidad y reversión. Si Cloudflare es destino previsto, comparar primero Cloudflare Registrar con registrador externo; preferir integración nativa cuando sea compatible con requisitos y costo total, no por defecto irreversible. Registrar alternativas, limitaciones, fuentes vigentes y aprobación antes de comprar; no activar servicios ni gastos por inferencia. Para sitios nuevos sin dependencias activas, ajustar controles al riesgo y evitar ensayos o ventanas de migración innecesarios. Para dominios existentes, inventariar servicios y DNSSEC antes de intervenir. Consultar [regla de workflow](docs/product/WORKFLOW.md#selección-integrada-antes-de-adquirir-infraestructura-dec-web-025).

Fuentes: [cuota compartida](https://help.openai.com/es-419/articles/20001625-understanding-chatgpt-and-codex-shared-usage-limits), [contexto y AGENTS.md](https://developers.openai.com/blog/rethinking-skills-and-prompts-for-gpt-6-astra).

## WEB-043 — Reanudación productiva sin sobreingeniería (CP-WEB-105)

**Continuidad 22/12/2026:** [CP-WEB-105](docs/product/WEB-043-PROJECT-PORTFOLIO.md#cp-web-105--administrador-productivo-y-migración-privada-verificados-2026-12-22-monterrey--plan-v114) sustituye el estado operativo de CP-WEB-104. Los pasos 1–3 terminaron; admin productivo, tres fichas y tres originales verificados. No repetir. Pendiente exclusivamente autorización e integración pública (paso 4); reglas de seguridad y economía siguientes siguen vigentes.

Instrucción explícita de Sergio (21/12/2026). Para retomar, leer solo la sección vigente [CP-WEB-104 y ruta de ejecución](docs/product/WEB-043-PROJECT-PORTFOLIO.md#cp-web-104--preparación-productiva-aislada-y-pausa-2026-12-21-monterrey--plan-v113). Rama `agent/web-043-portafolio-proyectos`; no partir de la canónica ni reabrir diseño V5. La autorización de infraestructura y token ya está documentada: no repetirla salvo cambios de alcance/permisos o expiración de autorización. El portal público y cualquier gasto requieren aprobación independiente.

- **Ruta única:** (1) adaptar el candidato existente para producción y corregir validación de imágenes; (2) desplegar solo el nuevo Worker, migrar D1 y conectar admin protegido, revocar token; (3) importar exclusivamente los tres proyectos/imágenes que ya están en www, validar; (4) solicitar aprobación y conectar catálogo al portal público conservando simulador, contacto y resto del sitio intactos.
- **Economía de trabajo:** un agente responsable por defecto, sin red de agentes en paralelo, auditorías duplicadas, nuevas demos, arquitecturas o automatizaciones. Solo delegar una tarea de alcance acotado si el responsable lo pide o existe necesidad objetiva conforme al protocolo vigente. Utilizar código, infraestructura y evidencia ya existentes; no crear otro sistema de gestión de usuarios, migrador ni módulo adicional. No ampliar pruebas salvo código afectado, fallo o riesgo real; mantener controles obligatorios de seguridad, build e integridad. No repetir pruebas PASS del ensayo.
- **Parada:** si falla un paso, identificar el error concreto y corregirlo una vez con evidencia; si el mismo bloqueo persiste, informar de manera breve y pedir decisión, no entrar en bucles de cambios de token/despliegue. Con cuota reportada por debajo del 15 %, documentar y detenerse salvo acción crítica de seguridad. No afirmar que se consultó el saldo ni ejecutar acciones externas estando pausado.
- **Entrega:** un checkpoint al final de un resultado funcional, no por cada comando, con qué está operativo, qué falta y ruta de reanudación; no declarar productivo hasta validación. Los permisos, credenciales, límites gratuitos y aislamiento no se sacrifican por ahorrar cuota.

## Corporate memory recovery

For any task related to corporate formation, shareholders, capital, notary work, SAT, banking, IMSS, SIROC, public procurement, legal identity, corporate contact data, or formalization status:

1. Start with `docs/company-memory/README.md` and `CURRENT_STATE.md`; consult the sections that govern the requested task.
2. Consult `CORPORATE_PROFILE.md`, `DECISIONS.md`, `DOCUMENT_REGISTER.md` and `OPEN_ITEMS.md` as relevant to the facts, decision or action in question; use `SOURCE_PRECEDENCE.md` when sources conflict.
3. Apply `DATA_CLASSIFICATION.md` before committing or exposing corporate data. Follow the additional mandatory controls below for private identity or notary work.

Do not assume chat history reflects the current corporate state. Keep sensitive originals outside this public repository.

### Private identity-data memory

For requests needing exact shareholder RFC, CURP, INE or dated SAT details, read `docs/company-memory/PRIVATE_MEMORY_BRIDGE.md`. The private repository `sergiodavidvale-sketch/xava-corporate-memory` is **created and imported** (13 files verified on 2026-11-05). Always reverify its `private` visibility and authorized access in each new session before fetching exact field-level values. Read `AGENTS.md`, `CURRENT_STATE.md`, and `sources/SOURCE_REGISTER.md` there first. Never copy private values into this public repo, its PRs, logs or website.

### Notary forms and external documents

For any request about a received notary form, quotation, requirements, pre-filling or submission, read `docs/company-memory/notary/NTR-001/README.md`, `SOURCE_REVIEW.md`, and `FORM_FIELD_MATRIX.md` before drafting or editing.

- **Corporate source precedence:** consult the private repository CURRENT_STATE.md after verifying access and privacy. The public snapshot dated 2026-11-25 and DOC-019 are historical; private evidence was updated on 2026-12-08. Do not infer notarial authorization, RPC or fiscal registration. Do not duplicate the private evidence here.
- `REQUISITOS SOCIEDAD.doc` (DOC-005) and `FORMASACV.doc` (DOC-006) are external source documents, not government-verified legal rules.
- Original binary files are **not held in GitHub**. Confirm a private source location or request re-upload before producing an exact edited form.
- Do not copy personal identifiers, private address, bank numbers, payment instructions, or unredacted form answers into GitHub, logs, issues, pull requests, or review comments.
- Preserve original questionnaires and deeds unchanged; archive full **private** text with source and version when authorized, and keep a sanitized public cross-reference. For current deed review use the latest private evidence; DOC-019 and the A–M intake form are historical.
- Record intake, approval, sending, and notary acceptance as distinct events; do not infer progress from the existence of documents.
- Keep the digital-product frontend unchanged unless expressly requested.

