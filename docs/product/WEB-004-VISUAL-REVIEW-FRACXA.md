# WEB-004 — Auditoría visual de FRACXA / primera preview

**Fecha:** 2026-12-09. **Estado:** REVIEW local reportado; refinamiento pendiente. El usuario solicita documentar las sugerencias y oportunidades; esto no aprueba el sistema visual definitivo ni autoriza publicación. **Fase:** P1.

## Referencias y evidencia

- Base canónica verificada: `4842a2ffb57eaa56848c7cc60e392e997e7acc7e`, PR #24 integrado. P0 cerrado; WEB-003 DONE. La versión pública permanece en la baseline XAVA.
- Preview local reportada por Codex: rama `agent/web-004-fracxa-preview`, commit `8f2e2a8`. No accesible desde GitHub al momento de esta revisión. No se inspeccionó el código local.
- Referencia aprobada: [brief WEB-003](WEB-003-BRIEF-FRACXA.md) y [lámina conceptual original](references/FRACXA-brand-concept-v01.png).
- Evidencia revisada: PDF de impresión de escritorio «FRACXA Ingeniería Civil.pdf», 10 páginas, aportado por el usuario el 2026-12-09. Se documentan sus observaciones sin subir el PDF bruto. Los saltos de página, recortes de cabecera fija y huecos pueden deberse a la impresión; no equivalen a fallos confirmados en navegador.
- Codex reportó PASS de npm run check, git diff --check, Chrome a 1440/768/390 px, 7 enlaces por tamaño, imágenes decodificadas, menú, pausa/reanudación, movimiento reducido y pares de contraste 11.17:1, 6.07:1 y 6.83:1. Son resultados reportados, no repetidos ni verificados independientemente en esta revisión.

## Evaluación cualitativa

Buena primera implementación; identidad más sólida y composición más clara que la baseline, pero todavía falta material visual propio y diferenciación. Valoración editorial orientativa: identidad 8/10, paleta 7, tipografía 8, encabezado 7, hero 8, servicios 7, recursos gráficos 5, comunicación 6, ritmo 6, fidelidad 7; promedio 6.9/10. No es una métrica automatizada ni un gate numérico.

**Conservar:** F geométrica y wordmark FRACXA con X naranja como base (vectores aún en revisión); titular «Del terreno a la construcción»; hero de composición diagonal; Montserrat y Source Sans 3; paleta grafito/gris concreto/blanco cálido/naranja quemado del brief; retículas y curvas de nivel discretas; navegación, responsive, pausa y movimiento reducido; tres servicios principales y cuatro capacidades contratables individualmente. Conservar React/TypeScript/Vite/CSS.

## Hallazgos y acciones propuestas

| ID | Prioridad | Evidencia (PDF) | Acción y criterio de aceptación |
|---|---|---|---|
| VIS-01 | Alta | p. 1: logotipo completo, de presencia moderada; pp. 2–10: wordmark ausente en cabecera impresa | Comprobar en navegador al hacer scroll y en móvil antes de corregir. Aumentar moderadamente la presencia del logo sin saturar la cabecera; verificar contraste, variantes y estabilidad. No tratar la impresión como bug confirmado. |
| VIS-02 | Alta | p. 1: escena vial nocturna; composición diagonal equilibrada | Renovar las cuatro escenas del hero con luz diurna, colores naturales, escala realista y estilo fotográfico consistente. Mantener titular, CTA, pausa, fallback y rotulación conceptual. |
| VIS-03 | Alta | p. 2: tres tarjetas ordenadas, iconos pequeños y retícula abstracta | Dar mayor presencia a Proyectos, Supervisión y Construcción mediante imágenes representativas y jerarquía clara; conservar textos esenciales y tres pilares. |
| VIS-04 | Alta | pp. 3–4: una escena estructural y dos diagramas genéricos | Sustituir diagramas de adecuación/supervisión e infraestructura por escenas conceptuales pertinentes; diversificar sin simular portafolio real. |
| VIS-05 | Alta | p. 5: tres diagramas elementales de plano, render y obra | Mostrar una misma edificación de escala media en tres etapas: proyecto técnico, visualización y ejecución. Geometría y proporciones coherentes entre imágenes. |
| VIS-06 | Alta | pp. 6–7: render repetido, capacidades con poco peso visual | Reforzar las cuatro capacidades mediante iconos/recursos representativos y jerarquía. Evitar repetir la misma imagen sin propósito; conservar contratación independiente. |
| VIS-07 | Media | pp. 6–8 y 9–10: bloques oscuros extensos | Priorizar superficies claras y alternancia editorial; reservar grafito para focos de contraste. Medir pares reales de contraste de textos secundarios y CTA en fondos claros/oscuros. |
| VIS-08 | Media | pp. 5, 6, 8, 9: narrativa de etapas, principios y proceso parcialmente reiterada | Mejorar ritmo, espaciado y diferenciación del propósito de cada sección sin eliminar funcionalidad ni alterar la oferta. No interpretar el hueco de p. 3 como fallo sin prueba en navegador. |
| VIS-09 | Baja | p. 10: footer coherente con la identidad | Conservar como base; revisar legibilidad y consistencia de variantes. Contacto provisional sin inventar datos. |

## Paquete gráfico propuesto (pendiente de producción y selección)

La prioridad siguiente es generar y seleccionar recursos conceptuales coherentes antes de ejecutar otro ciclo de Codex. No implica iniciar WEB-005 (inventario de material real).

| Grupo | Recursos previstos | Dirección artística |
|---|---|---|
| Hero | H01 topografía; H02 planeación/render; H03 estructura; H04 infraestructura urbana | Fotografías conceptuales de día, naturalistas; topógrafo y estación total, planos/modelo, nave de acero y concreto, vialidad/drenaje urbano. Encuadre compatible con recorte del hero; evitar megainfraestructura. |
| Servicios | S01 proyectos; S02 supervisión; S03 construcción | Planos y trabajo técnico, revisión de obra con EPP, ejecución civil de escala plausible. Formato horizontal consistente. |
| Proyectos demostrativos | D01 estructura industrial; D02 adecuación/supervisión; D03 infraestructura | Escenarios de aplicación; reutilizar recursos del hero o servicios si son adecuados y no generan reiteración excesiva. Etiquetas demostrativas visibles. |
| Narrativa | N01 plano; N02 render; N03 obra | Una misma edificación de escala media, geometría y composición consistentes, progresión técnica. |
| Capacidades | C01 topografía; C02 render; C03 cuantificación; C04 documentación | Aprovechar iconografía y recursos ya disponibles; generar adicionales solo si aportan valor. |

Criterios transversales: paleta natural moderada, luz diurna, precisión técnica plausible, acero/concreto, contexto industrial/comercial/residencial y urbano de escala realista, sin logos ajenos, textos incrustados innecesarios, clientes o ubicaciones inventados. Seleccionar antes de integrar; derivados web optimizados, alt/caption y registro de origen conforme al [CONTENT_REGISTER](CONTENT_REGISTER.md). Todo recurso generado sigue siendo conceptual y no acredita obra, experiencia ni trayectoria real. No descargar ni incorporar las imágenes ilustrativas de terceros del chat sin verificar derechos.

## Ruta inmediata y gate

1. ChatGPT + usuario: dirección artística, generación y selección del paquete gráfico mínimo (comenzar por hero, servicios y secuencia plano–render–obra; reutilizar donde convenga).
2. Codex: incorporar recursos seleccionados en la rama local WEB-004; optimizar imágenes y aplicar correcciones VIS-01–09 en un incremento acotado. No reconstruir el sitio, añadir dependencias innecesarias ni modificar deployment.
3. Validar npm run check, git diff --check, navegación, imágenes y etiquetas, contraste, menú, pausa y movimiento reducido, sin overflow a 1440/768/390 px. Capturas reales de escritorio y móvil; confirmar cabecera al scroll y diferenciar posibles problemas de impresión. No repetir pruebas sin cambios pertinentes.
4. Usuario + ChatGPT: revisión visual y aprobación expresa antes de cerrar WEB-004 e integrar/publicar. Mantener P2/P3 pendientes; sin backend, CMS, CRM, dominio ni datos de contacto nuevos.

## Persistencia y limitaciones del checkpoint documental

Rama documental `agent/web-004-visual-review-20261209` basada en la canónica verificada. Se añade únicamente este informe, separado de la preview local para evitar conflictos en los documentos de estado. Incorporar el commit documental a la rama local WEB-004 mediante cherry-pick y enlazar este informe desde BACKLOG, CHECKPOINTS y project-status en el siguiente checkpoint de implementación, preservando su historial y numeración local. No crear un ID CP-WEB duplicado sin inspeccionar la rama local. No cambiar estados canónicos ni declarar WEB-004 DONE.

Validación de este registro: revisión de coherencia con el brief, referencias locales y contenido público-safe; no se ejecutaron npm, navegador, medición de rendimiento ni git diff --check local. El playbook global del equipo no es accesible desde este conector; se aplica AGENTS.md y el workflow versionado. La auditoría responsive directa y la aprobación final siguen pendientes. No se modifica frontend ni se integra la rama canónica.

## Segunda auditoría — Preview v0.2 / aceptación

Fecha: 2026-12-09. Fuente: capturas completas de escritorio y móvil aportadas por el usuario; vistas comprimidas en el chat. Se observa mejora en identidad, hero, tres servicios, escenarios demostrativos, continuidad del edificio en plano–modelo–obra, capacidades complementarias, alternancia de fondos y footer. Valoración editorial orientativa 8.7/10 frente a 6.9/10 en v0.1 (no métrica de QA). VIS-01–09 atendidas visualmente o según evidencia de CP-WEB-008. La desaparición impresa del logo de v0.1 no se reprodujo en navegador según Codex. No se repiten pruebas de interacción ni mediciones de contraste.

El usuario acepta v0.2 como referencia visual y solicita publicarla como demo para compartir y revisar. WEB-004 DONE / P1 cerrado para identidad visual, no para lanzamiento productivo. Deuda no bloqueante: REF-01 renovar ilustración de Nosotros; REF-02 reducir repetición de imágenes cuando haya material real; REF-03 revisar longitud/espaciado móvil; REF-04 representar supervisión y control como actividad transversal a la ejecución. Conservar estructura y narrativa plano–modelo–obra. No abrir otro rediseño.

Publicación intermedia autorizada exclusivamente como sitio demostrativo, imágenes conceptuales rotuladas y contacto provisional, sin recepción de datos ni automatizaciones reales. La URL de Pages será pública, no un espacio privado. La referencia histórica XAVA permanece recuperable mediante demo-v1.0-xava; v0.1 mediante fracxa-preview-v0.1. El código v0.2 está en a59aec0; el merge y la comprobación de deployment se registran por separado.
