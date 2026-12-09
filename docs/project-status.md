# FRACXA — Project Status (V4-B XAVA baseline)

## Checkpoint de identidad — 2026-12-09

- Programa: identidad corporativa, contenido real, sitio, captación, gestión comercial y lanzamiento.
- Fase activa: **P0 — cierre de baseline**, tarea **WEB-001 REVIEW**. [Auditoría estática y CI](product/WEB-001-AUDIT-V4B.md) completadas; validación funcional local completada; pendiente visto bueno del usuario. El usuario aprobó **FRACXA** como nombre definitivo de la marca corporativa y del producto digital, en correspondencia nominal con **FRACXA, S.A. de C.V.**; la propuesta anterior **FRAXA** quedó sustituida. Esta decisión no inicia WEB-003 ni acredita el estado jurídico de la sociedad.
- Propuesta de organización: [product workspace](product/README.md), [backlog](product/BACKLOG.md) y [checkpoints](product/CHECKPOINTS.md).
- Estado de código/publicación: V4-B documentada; no hay cambio de código ni nueva versión en este checkpoint. GitHub Actions run 48330238102: build y deploy exitosos; renderizado no comprobado por falta de acceso a la URL.
- Sistema visual, proveedores, dominio y arquitectura productiva pendientes de aprobación. La situación jurídica vigente se consulta en la memoria privada; no se publica automáticamente.

## Current version

V4-B

## Current deployment

<https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/>

## Current branch

`agent/initial-mvp` es la rama canónica de deployment.

## Current status

Demo funcional y desplegada.

Estado de aceptación: `Demo visual avanzada / pendiente de auditoría final de aceptación`.

## What works

- Branding visible XAVA Ingeniería Civil.
- Hero secuencial con cuatro escenas conceptuales y fallback estático para móvil y movimiento reducido.
- Servicios y capacidades técnicas complementarias.
- Proyectos destacados demostrativos.
- Storytelling de concepto, visualización y ejecución.
- Visualización y planeación técnica.
- Secciones corporativas, proceso y contacto provisional.
- Navegación y layout responsive en desktop, tablet y móvil.
- Build y publicación estática mediante GitHub Pages.

## What is still demo

- Isotipo y logotipo definitivos.
- Escenas del hero.
- Proyectos destacados y render conceptual.
- Fotografías, levantamientos y material de obra.
- Textos comerciales, cobertura y datos de contacto.
- Casos, clientes, métricas y resultados verificables.

Ningún recurso conceptual debe atribuirse a una obra, cliente, ubicación o resultado real de XAVA.

## Known pending decisions

- logotipo, descriptor y sistema visual final de FRACXA;
- datos de contacto;
- cobertura;
- contenido comercial definitivo;
- video y fotografías reales;
- renders reales;
- casos de éxito;
- permisos de publicación.

## Product roadmap

La ruta acordada desde la demo actual hasta un sitio corporativo productivo y una futura capa de captación/gestión comercial está documentada en [`product-roadmap.md`](product-roadmap.md).

Incluye como etapas posteriores: identidad final, material real, casos verificados, dominio y correo corporativo, formulario funcional, base de solicitudes/clientes, generación de folios, confirmación automática por correo, privacidad/seguridad, SEO, analytics y QA de producción.

## Next session

La siguiente sesión debe comenzar con:

**Decidir si se preserva V4-B como baseline.** Consultar la evidencia de escritorio, tablet y móvil en [WEB-001](product/WEB-001-AUDIT-V4B.md).

Después de esa auditoría se decidirá si:

- V4-B se congela como Demo v1.0;
- o requiere una lista corta de correcciones finales.

No iniciar una nueva versión automáticamente.
