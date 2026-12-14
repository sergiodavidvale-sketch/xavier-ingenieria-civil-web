# WEB-040 — Nuevo logotipo arquitectónico de FRACXA Ingeniería Civil

**Estado** · Candidata local para aprobación visual. La publicación requiere autorización independiente.

La instrucción del responsable sustituye el recoloreado previsto en CP-WEB-040. La [referencia visual aportada](references/FRACXA_logo_referencia_WEB040.png) fija el isotipo, el divisor, el dibujo de las letras, la X completa en turquesa y el descriptor con sus dos líneas. DEC-WEB-020 aporta la dirección cromática de XAVA. La referencia se conserva a su resolución original de 2172 × 724 px.

## Aplicación

El SVG de `BrandMark()` reproduce el área dibujada de la referencia sobre fondo transparente. El nombre y el descriptor están trazados para conservar su forma y espaciado. El enlace mantiene su nombre accesible «FRACXA Ingeniería Civil, inicio».

| Elemento | Encabezado claro | Footer y menú móvil abierto |
|---|---|---|
| Marco exterior, divisor, letras principales y descriptor | Azul marino #041426 | Blanco #FFFFFF |
| Plano interior y X completa | Turquesa #10B9BD | Turquesa #10B9BD |
| Plano posterior | Gris acero #AEB9C1 | Gris acero #AEB9C1 |
| Líneas laterales | Turquesa claro #63D5D5 | Turquesa claro #63D5D5 |

Ambas variantes comparten trazados y proporciones. El ancho varía entre 238 y 260 px para dar espacio al descriptor en los encabezados existentes.

## Revisión local

Base canónica `agent/initial-mvp`, commit `6529435`. Chrome local, con capturas antes y después a la misma escala. Las comparativas muestran recortes a tamaño real.

| Ancho de ventana | Tamaño renderizado del SVG | Vistas revisadas |
|---|---|---|
| [390 px](references/web-040/comparativa-390.png) | 238 × 57 px | Encabezado inicial, al desplazarse, menú abierto y footer |
| [820 px](references/web-040/comparativa-820.png) | 238 × 57 px | Encabezado inicial, al desplazarse y footer |
| [1440 px](references/web-040/comparativa-1440.png) | 260 × 62 px | Encabezado inicial, al desplazarse y footer |

Los tres anchos conservaron la relación de aspecto y el contenido dentro del ancho de la ventana. El contraste de las letras principales y del descriptor es de 17.39:1 sobre el encabezado y 18.53:1 sobre el footer. La X turquesa tiene menor contraste en el encabezado (2.27:1) que en el footer (7.67:1). La comparación a tamaño real permite valorar ese acento y el tamaño del descriptor.

Validaciones locales satisfactorias con `npm run check` (ESLint, TypeScript y compilación Vite) y `git diff --check`. Pendiente la aprobación visual del responsable.
