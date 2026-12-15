# WEB-009 — Dominio corporativo e infraestructura web

**Plan maestro:** v1.0 | 2026-12-15 | CP-WEB-043 | DEC-WEB-021
**Estado:** IN_PROGRESS — documentación y planificación exclusivamente. Configuración y publicación NO-GO hasta gates específicos.
**Rama canónica:** agent/initial-mvp. **Baseline de revisión:** 6a4e640c310284800b0b277e1811b77f5aba17b2. Último despliegue acreditado: 4c4bf2a, Actions 49428986501, CP-WEB-042.
**Fuentes de control:** [workflow](WORKFLOW.md), [backlog](BACKLOG.md), [checkpoint](CHECKPOINTS.md#cp-web-043--organización-del-dominio-corporativo-2026-12-15), [decisiones](../decision-log.md#dec-web-021--dominio-corporativo-y-organización-web-009-2026-12-15).

## 01. Contexto y alcance

El responsable confirmó el 15/12/2026 la aprobación familiar del nombre FRACXA y la adquisición de fracxa.com en Spaceship. Aprobó la estructura WEB-009 y pidió iniciar exclusivamente documentación para persistencia y continuidad. No equivale a aprobar Cloudflare como proveedor definitivo ni autoriza nuevos cargos, DNS, permisos, despliegue o captación adicional.

Objetivo: dirección corporativa propia, independiente del equipo local, conservar GitHub/Codex como fuente de código, preparar infraestructura estática segura y recuperable y entregar la base a WEB-016 (SEO). Mantener el portal público actual mientras se valida un destino alternativo. Separar la identidad digital de la constitución legal y del laboratorio personal. No crear un repositorio nuevo ni renombrar el existente.

La tarea WEB-009 preexiste en P3 y depende de WEB-003 y WEB-008. DEC-WEB-021 autoriza anticipar únicamente adquisición ya reportada, inventario y planificación documental, no dispensar WEB-008 ni gates comerciales. Una activación intermedia del portal vigente requerirá autorización y gate explícito, sin declarar Production v1.0.

## 02. Adquisición y registro económico

| Campo | Evidencia / estado |
|---|---|
| Dominio | fracxa.com; adquisición confirmada verbalmente por responsable |
| Registrador | Spaceship, según flujo de compra reportado |
| Fecha de confirmación | 2026-12-15 |
| Periodo cotizado | 1 año |
| Promoción | COM67; registro USD 3.60 + ICANN USD 0.20 = USD 3.80 en carrito |
| Renovación anunciada | USD 10.68/año, posibles cuotas/impuestos adicionales; no tarifa garantizada |
| Renovación automática | Aparecía activada en carrito; estado posterior no comprobado |
| Recibo final, importe realmente cobrado, vigencia y titular | Pendiente de corroboración privada |
| Aprobación | Responsable reporta visto bueno de su hermano; organización documental autorizada |

Fuentes: conversación del 15/12 y captura del carrito previa al pago. No se verificó directamente el panel del registrador, correo de confirmación ni registro RDAP. No afirmar que el dominio resuelve, que el pago fue exactamente la cotización o que la titularidad jurídica esté a nombre de una sociedad. No guardar comprobantes íntegros ni datos de cuenta en Git público.

## 03. Gobernanza y custodia

Definir responsable de registro y renovación, contacto de recuperación, segundo responsable autorizado, titularidad apropiada según situación jurídica y mecanismo de continuidad ante pérdida de acceso. Registrar evidencia privada con ubicación recuperable y resumen sanitizado. Verificar acceso, vencimiento, contacto de verificación, bloqueo de transferencia, autenticación multifactor y recuperación sin modificar ajustes en esta fase. No compartir contraseñas; acceso individual de mínimo privilegio. No cambiar titular, cuenta, correo, nameservers ni renovación sin autorización y análisis de reversibilidad. Separar cuenta/proyecto empresarial del laboratorio de IA; no conectar túneles, servidores o secretos personales. Aplicar [clasificación](../company-memory/DATA_CLASSIFICATION.md) y [puente de memoria](../company-memory/PRIVATE_MEMORY_BRIDGE.md); no leer datos personales innecesarios.

## 04. AS-IS — infraestructura vigente

- Lenovo + Codex: desarrollo local, no dependencia de disponibilidad para el portal publicado.
- GitHub público: React/TypeScript/Vite/CSS, rama agent/initial-mvp, workflow .github/workflows/deploy.yml, dist estático. Base Vite relativa (./).
- GitHub Pages: https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/ ; CP-WEB-042 y WEB-040 DONE, [despliegue acreditado](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/49428986501).
- Google Forms principal; Google Sheets/Apps Script/Gmail externos, aviso integral v1.1 y WhatsApp Business nativo secundario. No backend propio ni CRM. WEB-012/013 generales no cerrados.
- Kapso WEB-019 BLOCKED y G1 NO-GO; preservar incidentes y soporte sin mezclar con dominio. Worker sandbox aislado, no reutilizar como hosting.

## 05. TO-BE — propuesta, no selección definitiva

Visitante -> fracxa.com o www.fracxa.com -> DNS/HTTPS -> hosting estático -> portal. GitHub/Codex producen artefacto aprobado; Spaceship conserva registro y renovación. Cloudflare candidato para DNS, TLS y hosting administrado; no depende de Lenovo. Elegir un hostname canónico (propuesta www.fracxa.com, alternativa apex), redirección 301 del otro tras aceptación. No publicar antes de comprobar certificado y ambos hostnames. GitHub Pages permanece disponible como contingencia durante transición. No crear API, DB, correo, CRM, túnel, chatbot ni nuevos datos reales en WEB-009.

## 06. Evaluación de proveedores y presupuesto

| Alternativa | Evaluar en WEB-009-B |
|---|---|
| Cloudflare Pages / Workers Static Assets | Condiciones vigentes para uso comercial, límites gratuitos, previews, GitHub o artefacto, TLS, configuración y recuperación |
| Vercel u otro hosting estático | Plan compatible con uso comercial, precio total, privacidad, restricciones, rollback y portabilidad |
| GitHub Pages con dominio propio | Reglas vigentes de uso y límites, compatibilidad comercial, TLS, continuidad; no asumir idoneidad para operación empresarial |

Comparación pendiente con documentación oficial vigente, fecha, enlaces y condiciones; no atribuir gratuidad garantizada. DNS/hosting/TLS objetivo USD 0; correo corporativo diferido, no suscripción. Cualquier costo, cambio de plan o tarjeta adicional requiere autorización específica. Revisar permisos solicitados por integración GitHub: limitar a repo FRACXA, no a toda la cuenta. Preferir artefacto inmutable y automatización con gate, no despliegue automático sin revisión. Registrar resultado y decisión separada antes de ejecutar.

## 07. Estrategia DNS — pendiente de inventario

Inventariar nameservers actuales, zona, A/AAAA/CNAME, MX/TXT, CAA, DNSSEC/DS, TTL y servicios existentes; guardar snapshot privado sanitizado y plan de rollback. Verificar que la zona corresponda exclusivamente a fracxa.com. Documentar requisitos oficiales del alojamiento elegido y valores exactos devueltos por proveedor, nunca inventar IPs. Si se delega DNS a Cloudflare, validar previamente consistencia DNSSEC/DS y registros; no eliminar registros de correo ni cambiar otros dominios. Activar en ventana autorizada con responsables y observación de propagación. Confirmar resolución autoritativa y desde resolvers independientes, HTTPS válido, redirecciones sin bucles y no exposición de origen/servicios privados. No modificar DNS en CP-WEB-043.

## 08. Hosting y build — control crítico

Inspección de vite.config.ts y .github/workflows/deploy.yml en baseline: build productivo incorpora FRACXA_PAGES_REQUIRED, FRACXA_PAGES_NOTICE, FRACXA_PAGES_FORM y FRACXA_PAGES_CAPTURE; valida aviso y enlace oficial de encuestado. El workflow usa Node 22, npm ci, npm run check y publica dist. Vite base './'. Un build nuevo sin equivalencia podría ocultar captación/aviso o alterar contenido. Inventariar configuración sin leer ni exportar valores privados; usar configuración autorizada de entorno, no copiar valores de secretos a Git, logs o PR. El aviso y enlace incorporados al bundle son datos públicos autorizados; nunca incluir credenciales reales en frontend. Reproducir guardas de publicación, comparar artefactos y probar enlaces. Evaluar si reutilizar build Actions y desplegar dist en lugar de duplicar configuración en otro proveedor. No modificar workflow, variables, secretos ni vite.config.ts todavía.

## 09. Entornos y entrega

Local: Codex, rama agent/web-009-<tema>, dev/preview con URL accesible desde equipo del responsable y comando de reinicio; datos sintéticos. Preview remoto: separado, acceso restringido si contiene datos no públicos, sin indexación, sin flujos reales nuevos. Producción: solo artefacto aprobado y commit identificable. Entregar capturas escritorio/tablet/móvil y liga real validada; no dar por completado si usuario no puede abrir preview. No mover rama canónica ni desactivar Pages sin decisión. Mantener frontend y canales aprobados idénticos durante migración.

## 10. Seguridad y privacidad

Checklist previo: titularidad, MFA y recuperación; permisos mínimos, separación personal/corporativa; revisar política de datos del proveedor y ubicación/retención de logs; certificados y redirecciones; no rastreo adicional; revisión de aviso de privacidad y URL si cambia el tratamiento; backups/snapshot DNS y build; límites y costos. No añadir secretos al bundle. No alterar Meta, Kapso, WhatsApp nativo, Google Forms, Apps Script ni canales comerciales. Aplicar DEC-WEB-018: costo, riesgo, requisito, reversión comprobada y autorización antes de cambio crítico.

## 11. SEO y enlace a WEB-016

Tras hostname definitivo aprobado: canonical, title/description, Open Graph, favicon, sitemap, robots, datos estructurados veraces, Search Console (verificación DNS solo autorizada), inspección de URL y solicitud de indexación. Evitar duplicidad entre GitHub Pages y dominio definitivo; elegir canonical y estrategia de redirección según proveedor sin destruir contingencia. Previews fuera de índice. Indexación y ranking no garantizados. No activar analytics, cookies, nuevos rastreadores ni prometer posición. WEB-016 y WEB-017 mantienen dependencias y gates.

## 12. Plan operativo y criterios de aceptación

| Paquete | Estado al corte | Entregable y gate |
|---|---|---|
| WEB-009-A Adquisición/gobernanza | IN_PROGRESS | Confirmación privada de registro/recibo/vigencia, control y responsables; resumen público; aprobación de custodia |
| WEB-009-B Evaluación | PROPOSED | Matriz vigente de opciones, costo, límites, permisos, seguridad y reversibilidad; decisión de arquitectura aprobada |
| WEB-009-C DNS | PROPOSED | Snapshot y plan aprobado; cambios únicamente autorizados; resolución/HTTPS según secuencia acordada |
| WEB-009-D Hosting/preview | PROPOSED | Build equivalente y preview accesible; preservar Pages; sin captación adicional; aprobación visual |
| WEB-009-E Validación | PROPOSED | npm run check, git diff --check, QA 390/820/1440, navegación, imágenes, menú, contraste, aviso v1.1, enlaces Forms y WhatsApp, errores 404, assets, TLS y recuperación; no enviar formularios/mensajes reales sin autorización |
| WEB-009-F Activación | PROPOSED | Gate explícito: WEB-008 o excepción autorizada, B-E PASS, privacidad/alcance comercial sin ampliación, rollback probado, autorización de hostname y publicación; smoke test externo y evidencia |
| WEB-009-G Operación | PROPOSED | Renovación, responsables, controles y manual de recuperación; handoff WEB-016, decisiones de correo pendientes |

C y D podrán secuenciarse para validar alojamiento antes del cambio efectivo de DNS; no cortar servicio por seguir el orden literal. P3 no se cierra automáticamente. WEB-009 DONE únicamente tras evidencia de sus criterios originales (incluido correo/datos comerciales o aplazamiento explícito), no por haber comprado dominio. Si se autoriza publicación intermedia, mantener etiqueta Preview/alcance vigente y gates de Production v1.0.

## 13. Rollback y criterios de parada

Antes de cualquier cambio: exportar/snapshot DNS y configuración autorizada, versión de código y build anterior recuperables, identificar responsable y tiempo esperado de recuperación, verificar mecanismo de reversión oficial. Si falla resolución, TLS, aviso, contacto, integridad de contenido, build o acceso: detener activación, no hacer cambios financieros o de activos por ensayo/error, restaurar configuración previa según procedimiento aprobado y mantener URL GitHub Pages. Propagación y cachés impiden garantizar reversión instantánea. No declarar rollback probado hasta ejercicio controlado y evidencia; no ensayar sobre producción sin permiso.

## 14. Operación y mantenimiento

Calendario de renovación basado en vencimiento real, aviso previo a responsable y respaldo autorizado, revisión de precios/medio de pago sin publicar datos financieros. Registrar cambios DNS, accesos, versiones, incidencias y recuperación. Mantener documentación en este archivo, estados en BACKLOG y decisiones/checkpoints globales. Correo corporativo pendiente de necesidad, costo y autorización; no activar ni comprar buzones. No crear automatizaciones ni recordatorios externos en este checkpoint.

## 15. Historial, evidencias y handoff

| Fecha | Registro | Resultado |
|---|---|---|
| 2026-12-14 | CP-WEB-042 | WEB-040 aprobado y publicado; baseline preservada |
| 2026-12-15 | CP-WEB-043 / DEC-WEB-021 | Organización aprobada, dominio adquirido según responsable, plan maestro v1.0; solo Markdown |

Evidencias futuras sanitizadas en [references/web-009/](references/web-009/README.md). La captura de compra no es comprobante final; no anexar originales de pago ni identificadores privados. Referencias oficiales de proveedores se recopilarán en B, no se consideran verificadas en esta sesión.

**Reanudación:** leer AGENTS.md, README, project-status, roadmap, índice product, WORKFLOW, BACKLOG, CHECKPOINTS, decision-log y ARCHITECTURE; recuperar este plan y verificar rama/PR. Iniciar A por lectura: confirmar dominio en Spaceship, registro/fecha/estado/renovación y recibo de forma privada; definir responsables. Después preparar B y presentar propuesta de arquitectura para autorización. No ejecutar C–G por inferencia ni modificar portal.

**Límites de CP-WEB-043:** playbooks globales locales y terminal Lenovo no accesibles; no se afirma lectura. npm/build/browser y git diff --check local NOT_RUN por alcance documental. No se consultaron paneles Spaceship/Cloudflare, DNS, banco o soporte, ni se verificó comprobante. Las validaciones remotas del diff y persistencia se registran en PR/commit; no afirmar aprobación técnica. No cambia WEB-019 ni actualiza sus incidencias.
