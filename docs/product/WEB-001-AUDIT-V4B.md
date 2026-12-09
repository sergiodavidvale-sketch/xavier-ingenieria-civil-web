# WEB-001 — Auditoría de V4-B / preparación de nueva identidad

**Fecha:** 2026-12-09. **Estado:** IN_PROGRESS / STATIC_REVIEW_COMPLETE / QA_FUNCIONAL_LOCAL_PASS / REVISIÓN_DEL_USUARIO. **Baseline:** V4-B, commit 954baf0a7a90c702afcd9774b76087c46b034d0d (PR #21, docs-only).
**Dirección de identidad registrada durante la auditoría:** FRAXA fue el nombre de trabajo indicado al iniciar WEB-001. El 2026-12-09 quedó sustituido por la decisión aprobada **FRACXA**. La marca publicada sigue siendo XAVA como baseline histórica. No se modifica denominación jurídica, frontend, logotipo ni deployment.

## Evidencia y alcance

- Lectura de `src/App.tsx`, `src/styles.css`, `src/siteConfig.ts`, `index.html`, `package.json`, `vite.config.ts`, `.github/workflows/deploy.yml` y documentos de producto.
- GitHub Actions [run 48330238102](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/48330238102), push del commit 954baf0: completed/success; jobs build/deploy success; instalación, Validate source (npm run check), upload y deploy success. Evidencia de CI, no sustituto de browser QA.
- URL publicada no accesible desde el entorno de consulta web; resolución DNS falló también desde entorno de ejecución. No se afirma caída del sitio. Capturas, navegación real, Lighthouse, Core Web Vitals y pruebas de dispositivos: NOT_RUN. Playbook global local no accesible.
- Auditoría estática y diagnóstico únicamente; no modificaciones a código o assets, no rebranding, no freeze ni aprobación de Demo v1.0.

## Qué conservar / evolucionar

| Sección | Evidencia del código | Dirección propuesta (no diseño aprobado) |
|---|---|---|
| Encabezado | App.tsx 198–227: marca, anclas, toggle móvil | Conservar navegación; nueva identidad y pruebas de foco |
| Hero | 230–258: cuatro escenas, copy y CTA a proyectos/servicios | Conservar narrativa visual; medios propios y control de movimiento |
| Servicios | 260–278; tres áreas | Validar oferta y jerarquía de servicios |
| Proyectos | 280–306: tres casos conceptuales | Casos reales con fichas, evidencia y permiso |
| Concepto a ejecución | 308–333 | Narrativa técnica respaldada con ejemplos reales |
| Visualización | 335–368; render y cuatro capacidades | Contenido multimedia real, accesibilidad y carga eficiente |
| Nosotros | 370–384 | Historia y experiencia verificadas; nueva identidad |
| Principios/proceso | 386–412 | Reducir reiteración, orientar a necesidades del cliente |
| Contacto | 414–426 | Actualmente aviso provisional, no formulario; implementar en fase aprobada |
| Footer | 429–436 | Identidad, canales y enlaces legales autorizados |

## Hallazgos trazables

| ID | Prioridad | Evidencia / hallazgo | Recomendación y criterio |
|---|---|---|---|
| AUD-001 | Alta | styles.css tokens cyan-500 #10b9bd y steel-500 #71808e; usos de texto en fondos claros (ej. 448,456,536). Contraste con blanco 2.41:1 y 4.05:1 por luminancia relativa. | En identidad P1 comprobar combinaciones reales WCAG 2.2 AA (4.5 normal/3 grande), no eliminar colores decorativos sin necesidad. |
| AUD-002 | Alta | App.tsx 133–159: intervalo 5200 ms; 230–258: no control explícito de pausa; styles.css 985: render-drift continuo. Existe reduced-motion y fallback móvil. | Revisar alcance WCAG 2.2 2.2.2, ofrecer pausa/stop o versión estática; probar teclado y reduced-motion. |
| AUD-003 | Alta para producción | siteConfig contacto vacío, App.tsx 414–426 aviso de canales futuros. | Correcto como demo; no inventar contacto. Requisitos WEB-010 y captación WEB-013 posterior a gate de seguridad. |
| AUD-004 | Media | App.tsx 199–204,249,380,431,435 y index.html: XAVA hardcodeado además de siteConfig. | Centralizar identidad/metadatos en P1/P3, controlar SVG y assets, verificar textos accesibles y SEO. |
| AUD-005 | Media | App.tsx 512 líneas, styles.css 1439 líneas; arrays, UI y SVG en una pieza. | Modularizar por secciones/componentes y datos conforme a necesidad; sin reescritura total. |
| AUD-006 | Media | App.tsx 147–159,232–244: temporizador de 900 ms habilita imágenes restantes sin comprobar onLoad/decode. | Validar carga real y fallback, dimensionado, formatos, poster de video y carga diferida. Medir LCP/CLS/INP en navegador. |
| AUD-007 | Media | App.tsx 290–296: etiqueta visible de demo dentro de aria-hidden; títulos incluyen conceptual. | Mantener calificación demostrativa accesible y no atribuir a obra real. |
| AUD-008 | Media | App.tsx 161–194: inert main/footer, cierre Escape y foco inicial; no skip link explícito; comprobar navegación por teclado, foco tras activar anclas y en resize. | Pruebas manuales; corregir si se confirma problema. |
| AUD-009 | Media | index.html: título, descripción, OG básico y fuentes externas; no canonical/OG imagen en este archivo. package.json dependencias latest, npm ci usa lockfile. | En fase P7 verificar metadata final, sitemap/robots, política de dependencias y rendimiento de fuentes; no afirmar vulnerabilidades sin escaneo. |

Referencia WCAG 2.2: https://www.w3.org/TR/WCAG22/ ; pausa: https://www.w3.org/WAI/WCAG22/Understanding/pause-stop-hide

## Matriz histórica de la revisión estática (CP-WEB-002)

| Prueba | Criterio | Resultado |
|---|---|---|
| Build, lint y typecheck via CI | Validate source success | PASS (CI, run citado) |
| Deploy via CI | build + deploy success | PASS (CI, run citado) |
| Anclas y secciones | destinos definidos en código | STATIC PASS; interacción NOT_RUN |
| Móvil 360/390 px; tablet 768/1024; desktop 1440 | sin overflow, legibilidad, CTA visibles, imágenes correctas | NOT_RUN |
| Menú/teclado | abrir, cerrar, Escape, foco, scroll, enlaces | NOT_RUN |
| Movimiento normal/reducido | carga sin flash/error; control de pausa o alternativa | NOT_RUN |
| Accesibilidad | contraste, semántica, foco, etiquetas y zoom | PARTIAL; hallazgos estáticos |
| Performance | medición real en dispositivos/red, sin inventar métricas | NOT_RUN |
| Honestidad demo | sin falsas obras/contactos; etiquetas perceptibles | STATIC PARTIAL; AUD-007 |

## Recomendación histórica de CP-WEB-002

V4-B es una base técnica aprovechable. No invertir en rediseño cosmético de una demo que será reemplazada. Completar prueba en navegador (local o URL desde entorno con acceso), clasificar bloqueantes y decidir si corregir solo lo indispensable o congelar la demo con limitaciones explícitamente aceptadas. No marcar WEB-001 DONE, WEB-002 ni P0 aprobados antes de evidencias y visto bueno. P1 (WEB-003/004) será el brief y sistema visual de **FRACXA**, nombre aprobado después de esta auditoría; no seleccionar logo, paleta, dominio ni proveedores todavía.

## Validación funcional local — CP-WEB-004 (2026-12-09)

Chrome headless sobre Vite local en d25676c. Las fuentes de la app coinciden con las del run de CI citado. Se pulsaron las cinco anclas del menú y ambos CTA en cada tamaño y se comprobó su destino. Se revisaron capturas de la vista inicial para comprobar legibilidad de cabecera, titular y botones.

| Viewport CSS | Navegación | Hero e imágenes decodificadas | Resultado |
|---|---|---|---|
| 1440 × 900 | Barra visible, 7/7 enlaces | Topografía → render, 6/6 imágenes | PASS |
| 768 × 1024 | Barra visible, 7/7 enlaces | Topografía → render, 6/6 imágenes | PASS |
| 390 × 844 | 7/7 enlaces, menú abre y cierra al seleccionar y con Escape | Topografía estática, 3/3 imágenes | PASS |

Nueve secciones en las tres vistas. Sin desbordamiento horizontal observado ni excepciones JavaScript durante los recorridos. Bloqueantes funcionales observados: ninguno. Deuda no bloqueante para esta demo: contraste y pausa del hero (AUD-001/002). Mejora futura: revisar ambos en el sistema visual FRACXA. Dispositivos físicos, métricas de rendimiento, modo de movimiento reducido y auditoría integral de accesibilidad: NOT_RUN en este recorrido.

Recomendación: preservar V4-B como referencia funcional. WEB-001 pasa a revisión del usuario para decidir el gate P0.
