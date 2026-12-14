# WEB-040 — Logotipo FRACXA en azul marino y turquesa

**Fecha:** 2026-12-14 · **Estado:** READY — especificación documental para Codex; código, QA y publicación pendientes.
**Decisión:** DEC-WEB-020; checkpoint CP-WEB-040.
**Fuente cromática verificada:** [CSS de XAVA Demo v1.0](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/blob/eca456e658e3e27e987fe1c4c1eb6edd5ac7a45e/src/styles.css) (tag demo-v1.0-xava); [CSS FRACXA vigente](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/blob/672a2f4550fcd954c62fd57f5f99d540606297d2/src/styles.css). La última imagen conceptual del chat muestra azul marino con dos turquesas y sin amarillo; no es un original vectorial ni fuente de valores HEX. El usuario aprobó esa dirección y pidió documentar los códigos para Codex. La asignación exacta de tonos es propuesta técnica, no aceptación de una implementación aún inexistente.

## 1. Mapeo canónico para el logo web

| Elemento | Token existente | HEX | Aplicación |
|---|---|---|---|
| F exterior, letras principales y descriptor en header claro | --navy-950 | #041426 | Sustituir gris actual del logo, no el fondo |
| Cara principal del plano interior de F | --cyan-300 | #63D5D5 | Sustituir naranja #D7651F en ese path |
| Cara lateral del plano interior de F | --cyan-500 | #10B9BD | Sustituir naranja oscuro #9C4317 en ese path |
| Diagonal acentuada de la X | --cyan-500 | #10B9BD | Sustituir naranja #D7651F en ese path; conservar otra diagonal en currentColor |
| F exterior, texto y descriptor en footer oscuro y menú móvil oscuro | --white | #FFFFFF | Variante invertida; conservar acentos turquesas |
| Fondo header existente | --off-white | #F6F8F8 | Sin cambio |
| Fondo footer existente | --navy-950 | #041426 | Sin cambio |
| CTA existentes | --yellow-500 | #F3C63B | Sin cambio; excluir del logo |
| CTA WhatsApp | --whatsapp | #25D366 | Sin cambio |

No incorporar amarillo, naranja, gradientes, sombras, contorno circular ni nueva tipografía al SVG web. La imagen conceptual circular es referencia cromática, no reemplazo de la composición horizontal existente. Mantener todos los paths, viewBox, descriptor, escala, accesibilidad y enlaces. Los tokens ya existen; no redefinir la paleta global.

## 2. Handoff técnico para Codex

Base canónica: agent/initial-mvp (CP-WEB-039, `672a2f4`, más este checkpoint documental). Crear rama `agent/web-040-logo-turquesa` desde HEAD actualizado; verificar que no haya cambios concurrentes. Leer AGENTS.md y playbooks locales si disponibles.

- `src/App.tsx`, componente `BrandMark()`: SVG inline `viewBox="0 0 194 50"`, usado en header y footer. Aplicar los tres cambios de fill mediante tokens CSS (p. ej. fill="var(--cyan-300)" y fill="var(--cyan-500)"). Distinguir el path de cara frontal (m11 25 23-10...) del lateral (m11 25 9 5...) y la diagonal de X (M115 0h8...). No editar geometría, texto ni transformaciones.
- `src/styles.css`: sustituir el color de `.site-header .brand` (#2B2E34) por var(--navy-950). Conservar/asegurar currentColor blanco para footer y menú móvil abierto, sin alterar otras reglas de navegación. Verificar cascada efectiva en los tres contextos, incluidos scroll y móvil.
- No sustituir el SVG por imagen raster ni usar el badge circular. No crear favicon nuevo, cambiar logo de WhatsApp Business, documentos corporativos, perfiles externos, formularios, privacidad, infraestructura o servicios. Si se detectan otras aplicaciones de marca, inventariarlas para decisión posterior, no modificarlas sin autorización.
- Conservar colores de secciones, CTA amarillo, verde WhatsApp, hero, imágenes, texto, tipografías Montserrat / Source Sans 3 y geometría de toda la página. No efectuar refactor general.
- Preview local primero. Comprobar a 390, 820 y 1440 px: header inicial y scroll, menú móvil abierto y cerrado, footer, ausencia de deformación, desbordamiento o pérdida de legibilidad, links y CTA intactos. Verificar fills efectivos y distinguir contraste de logo de contraste de textos funcionales. Los turquesas claros tienen menor contraste sobre fondo claro; evaluar legibilidad real a tamaño de header, no alterar tonos sin mostrar propuesta al usuario.
- Ejecutar `npm run check` y `git diff --check`; presentar antes/después y diff mínimo. Registrar PASS/FAIL/NOT_RUN según ejecución real. PR y aceptación visual antes de publicar; no hacer merge/deploy automáticamente. Rollback: revertir el cambio acotado de logo a CP-WEB-037 (despliegue 37f40d8), sin revertir documentación ni cambios ajenos.
- Sin pruebas de envío, cambios de facturación, permisos, conexiones ni servicios. WA-INC-004/005 y pausa CP-WEB-039 siguen vigentes.

## 3. Criterio de cierre

Logo original reconocible, nueva combinación sin naranja/amarillo, contraste y legibilidad en las variantes, resto del portal inalterado. Requiere aprobación visual del responsable y autorización independiente de publicación. WEB-040 READY, no DONE.

**Referencia de ejecución:** [backlog](BACKLOG.md), [decisiones](../decision-log.md#dec-web-020--logotipo-fracxa-en-azul-marino-y-turquesa-2026-12-14), [checkpoint](CHECKPOINTS.md#cp-web-040--handoff-cromático-del-logotipo-2026-12-14).
