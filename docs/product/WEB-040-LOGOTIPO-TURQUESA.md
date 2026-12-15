# WEB-040 — Logotipo original de FRACXA sobre azul

**DONE · Aprobado visualmente, desplegado y verificado en GitHub Pages.**

El responsable aprobó la candidata `f15f6a0`. El commit de integración `4c4bf2a` conserva exactamente su árbol de código fuente. Chrome verificó el encabezado público a 390, 820 y 1440 px, el menú móvil y la identidad SHA-256 del PNG original utilizado en encabezado y footer. [PR #29](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/pull/29) · [GitHub Actions 49428986501](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/49428986501) · [Portal público](https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/) · [Captura pública, 1440 px](references/web-040/publica-1440.png).

El encabezado, el menú móvil y el footer muestran directamente el [PNG original](references/FRACXA_logo_referencia_WEB040.png) de 2172 × 724 px. El archivo conserva su fondo azul y sus colores originales. El nombre accesible permanece en el enlace de inicio.

El encabezado fijo usa el azul representativo del fondo del PNG (#012139). El espacio reservado al inicio de la página y al navegar a una sección acompaña la altura del encabezado. El menú abierto y el footer conservan sus fondos.

| Ventana | Ancho visible de la imagen | Comparación con la candidata SVG 310df39 |
|---|---:|---|
| Móvil, 390 px | 300 px | [Encabezado, footer y menú](references/web-040/original-390.png) |
| Tablet, 820 px | 312 px | [Encabezado y footer](references/web-040/original-820.png) |
| Escritorio, 1440 px | 372 px | [Encabezado y footer](references/web-040/original-1440.png) |

Chrome local mostró la imagen con proporción 3:1 en los tres anchos, en el encabezado inicial, al desplazarse y en el footer. Hubo separación entre marca y navegación en los tres casos. Sobre #012139 los enlaces blancos tienen contraste 16.43:1 y el subrayado turquesa 6.81:1. Las muestras interiores del PNG dan aproximadamente 16.18:1 en las letras blancas y 11.14:1 en la X respecto al azul del encabezado. El PNG tiene variación tonal, por lo que estos dos últimos valores son representativos.

Pasaron `npm run check` y `git diff --check`.

## Refinamiento de navegación aprobado

Comparación con la candidata bbc6929. Tras probar 16, 17 y 18 px, la fila horizontal usa Source Sans 3 semibold (600) de 16 a 18 px. A 761 px, la prueba de 18 px dejaba solo 7 px entre marca y navegación. La combinación final deja 45 px a ese ancho y amplía la separación entre enlaces hasta 32 px en escritorio. El botón Contacto comparte el eje vertical del logotipo, tiene borde acero y responde al puntero con fondo azul y borde turquesa. El foco de teclado añade un contorno turquesa de 3 px.

[Escritorio, incluye foco](references/web-040/navegacion-1440.png) · [Tablet](references/web-040/navegacion-820.png) · [Móvil, incluye menú abierto](references/web-040/navegacion-390.png).

Validado en Chrome a 390, 761, 820, 901, 1025 y 1440 px, con apertura del menú móvil y recorrido de teclado hasta Contacto en escritorio. Pasaron `npm run check` y `git diff --check`.

## Historial de la candidata anterior

La instrucción del responsable sustituye el recoloreado previsto en CP-WEB-040. La [referencia visual aportada](references/FRACXA_logo_referencia_WEB040.png) fija el isotipo, el divisor, el dibujo de las letras, la X completa en turquesa y el descriptor con sus dos líneas. DEC-WEB-020 aporta la dirección cromática de XAVA. La referencia se conserva a su resolución original de 2172 × 724 px.

### Aplicación anterior

El SVG de `BrandMark()` reproduce el área dibujada de la referencia sobre fondo transparente. El nombre y el descriptor están trazados para conservar su forma y espaciado. El enlace mantiene su nombre accesible «FRACXA Ingeniería Civil, inicio».

| Elemento | Encabezado claro | Footer y menú móvil abierto |
|---|---|---|
| Marco exterior, divisor, letras principales y descriptor | Azul marino #041426 | Blanco #FFFFFF |
| Plano interior y X completa | Turquesa #10B9BD | Turquesa #10B9BD |
| Plano posterior | Gris acero #AEB9C1 | Gris acero #AEB9C1 |
| Líneas laterales | Turquesa claro #63D5D5 | Turquesa claro #63D5D5 |

Ambas variantes comparten trazados y proporciones. El ancho varía entre 238 y 260 px para dar espacio al descriptor en los encabezados existentes.

### Validación anterior

Base canónica `agent/initial-mvp`, commit `6529435`. Chrome local, con capturas antes y después a la misma escala. Las comparativas muestran recortes a tamaño real.

| Ancho de ventana | Tamaño renderizado del SVG | Vistas revisadas |
|---|---|---|
| [390 px](references/web-040/comparativa-390.png) | 238 × 57 px | Encabezado inicial, al desplazarse, menú abierto y footer |
| [820 px](references/web-040/comparativa-820.png) | 238 × 57 px | Encabezado inicial, al desplazarse y footer |
| [1440 px](references/web-040/comparativa-1440.png) | 260 × 62 px | Encabezado inicial, al desplazarse y footer |

Los tres anchos conservaron la relación de aspecto y el contenido dentro del ancho de la ventana. El contraste de las letras principales y del descriptor es de 17.39:1 sobre el encabezado y 18.53:1 sobre el footer. La X turquesa tiene menor contraste en el encabezado (2.27:1) que en el footer (7.67:1). La comparación a tamaño real permite valorar ese acento y el tamaño del descriptor.

Validaciones locales satisfactorias con `npm run check` (ESLint, TypeScript y compilación Vite) y `git diff --check`. Pendiente la aprobación visual del responsable.
