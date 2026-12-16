# AGENTS.md — xavier-ingenieria-civil-web

Sigue el flujo obligatorio de `/home/sergio/AGENTS.md`.

- Lee `/home/sergio/AI-PROJECT-PLAYBOOK.md` antes de planear, programar o depurar.
- Revisa este README y el estado de Git antes de modificar el proyecto.
- La demo V4-B se mantiene estática hasta cerrar su gate. La evolución hacia sitio corporativo, captación y gestión comercial está permitida por fases aprobadas; no introducir backend, proveedores ni datos reales antes de los gates de arquitectura y seguridad.
- Si los archivos globales locales no están disponibles, dejar constancia y seguir el protocolo versionado de este repo; no afirmar que fueron leídos.
- Trata los datos comerciales, legales, de contacto y de portafolio como provisionales hasta su validación.
- Ejecuta `npm run check` y `git diff --check` antes de cada checkpoint.

## Product memory recovery (2026-12-09)

For any product, brand, content, website or commercial-function task:
1. Read README, docs/project-status.md, docs/product-roadmap.md and docs/product/README.md.
2. Read docs/product/WORKFLOW.md, BACKLOG.md and CHECKPOINTS.md; select the current WEB task and verify branch/PR status.
3. Consult docs/decision-log.md, CONTENT_REGISTER.md and ARCHITECTURE.md as relevant.
4. Work through the phase gates; update status, backlog and checkpoint with evidence. Do not infer approval from merge.
5. Keep all real leads, credentials and private customer records out of this public repository. Do not activate paid services or real data collection without approval.
6. Documentation-only checkpoints require link, consistency, privacy and diff checks; record build/browser tests as NOT_RUN if not performed.

## Continuidad de producto: mínimo control útil (2026-12-15)

- Preferir Codex para ejecución técnica y ChatGPT para estrategia, revisión y persistencia documental; responsable autoriza operaciones críticas y acepta resultados.
- Recuperar última fuente rectora y evidencias pertinentes, no todo el historial ni repetir pruebas PASS sin cambio de artefacto, entorno o evidencia de fallo. Agrupar controles compatibles; registrar checkpoints por resultados reales o decisiones sustantivas, no por microacciones. Mantener estado y backlog alineados; no generar nuevos planes/protocolos por defecto.
- No ejecutar cambios críticos sin autorización, acceso, alcance, costo y reversión aplicables. Si cuota/acceso insuficiente, parar en estado recuperable. Para WEB-009 consultar la sección de continuidad vigente del [plan maestro](docs/product/WEB-009-DOMAIN-HOSTING.md); sus hitos históricos no son instrucciones actuales.

- **Precompra de infraestructura (DEC-WEB-025):** Antes de comprar un dominio o contratar infraestructura para un proyecto nuevo, evaluar conjuntamente registrador, DNS/DNSSEC, alojamiento y TLS, con costos de adquisición/renovación/operación, esfuerzo de integración/migración, seguridad, portabilidad y reversión. Si Cloudflare es destino previsto, comparar primero Cloudflare Registrar con registrador externo; preferir integración nativa cuando sea compatible con requisitos y costo total, no por defecto irreversible. Registrar alternativas, limitaciones, fuentes vigentes y aprobación antes de comprar; no activar servicios ni gastos por inferencia. Para sitios nuevos sin dependencias activas, ajustar controles al riesgo y evitar ensayos o ventanas de migración innecesarios. Para dominios existentes, inventariar servicios y DNSSEC antes de intervenir. Consultar [regla de workflow](docs/product/WORKFLOW.md#selección-integrada-antes-de-adquirir-infraestructura-dec-web-025).

## Corporate memory recovery

For any task related to corporate formation, shareholders, capital, notary work, SAT, banking, IMSS, SIROC, public procurement, legal identity, corporate contact data, or formalization status:

1. Read `docs/company-memory/README.md`.
2. Read `docs/company-memory/CURRENT_STATE.md`.
3. Read `docs/company-memory/CORPORATE_PROFILE.md`.
4. Read `docs/company-memory/DECISIONS.md`.
5. Read `docs/company-memory/DOCUMENT_REGISTER.md`.
6. Read `docs/company-memory/OPEN_ITEMS.md`.
7. Use `SOURCE_PRECEDENCE.md` when sources conflict.
8. Apply `DATA_CLASSIFICATION.md` before committing or exposing corporate data.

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

