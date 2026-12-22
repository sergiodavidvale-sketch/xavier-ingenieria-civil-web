# WEB-043 — Promoción controlada del portafolio público (22/12/2026)

## Estado

Sergio confirmó la validación móvil satisfactoria en ensayo (`https://prueba.fracxa.com/`) con la Pages Function y el Service Binding `PORTFOLIO_API` hacia `fracxa-portfolio-preview`. Para producción confirmó el Service Binding `PORTFOLIO_API` en `fracxa-www`, apuntando a `fracxa-portfolio-production` con Entrypoint `Default`.

La promoción se prepara de forma selectiva en la rama local `agent/web-043-prod-promotion`, commit de código `017e8119697d872de924977215ea4542abe9d0e0`, sobre la canónica `agent/initial-mvp` en `1f593944697d02932686a63252eb9befcaecf072`. La rama `agent/web-043-portafolio-proyectos` se conserva en `72e2180cb8c7925361f6d55729f6c8cb9f892b20`; la base común es `72cf0e4320407b1778c868e38b537a3569f97da8`. No hay merge completo, reescritura de historial ni cambios a la rama canónica.

## Traslado selectivo

- `src/PublicPortfolio.tsx`: consulta relativa `/api/public/` en lugar de `https://api.fracxa.com/api/public/` y valida UUID estricto; conserva `credentials: 'omit'`, `cache: 'no-store'`, timeout y fallback.
- `functions/api/[[path]].js`: Pages Function con Service Binding `PORTFOLIO_API` y origen interno `https://api.fracxa.com`. Acepta solo `GET` y `HEAD` sobre la allowlist exacta `/api/public/projects`, `/api/public/projects/<uuid>` y `/api/public/media/<uuid>/(display|thumbnail)`. Rechaza administración, originales, traversal, UUID inválidos, rutas codificadas, barras finales o segmentos extra con `404`; otros métodos devuelven `405` con `Allow: GET, HEAD`. Construye una petición interna sin cabeceras del cliente, conserva la query y devuelve `503` genérico si falta o falla el binding. Propaga estado y cabeceras del Worker, fijando `Cache-Control: no-store`, `X-Robots-Tag: noindex, nofollow` y `X-Content-Type-Options: nosniff`; no envía cuerpo en `HEAD`, `204` o `304`.
- `tests/pages-public-api.test.mjs`: cubre origen productivo, allowlist, métodos, eliminación de cabeceras, rechazo de admin/originales/traversal, fallback `503` y respuestas `204`/`304`.
- `.github/workflows/cloudflare-production.yml`: ejecuta `node --test tests/pages-public-api.test.mjs`, bloquea `https://api.fracxa.com` en `dist/assets/*.js`, exige `/api/public/` en el bundle y añade checkout raíz en `deploy` para incluir `functions/`. Se mantienen el filtro `agent/initial-mvp`, el lanzamiento manual y el entorno `cloudflare-production` con aprobación.
- `backend/portfolio/src/worker.mjs`: no existe en la canónica y no se modificó. En la rama WEB-043 ya restringe hosts exactos por entorno (`api-preview.fracxa.com` en ensayo y `api.fracxa.com` en producción) y falla cerrado con `404`; la Function productiva usa el host productivo para respetar esa restricción.

## Validación y alcance

Sobre `017e8119697d872de924977215ea4542abe9d0e0`: `npm run check`, `node --check 'functions/api/[[path]].js'`, `node --test tests/pages-public-api.test.mjs`, verificación del bundle (sin host directo y con `/api/public/`) y `git diff --check` del código PASS. Despliegue productivo y validación productiva: `NOT_RUN`, pendientes de aprobación expresa de Sergio.

No se modificaron producción, DNS, Access, Worker, D1, R2, administrador, permisos, costos ni infraestructura; no se hizo push ni despliegue. Punto de retorno: `agent/initial-mvp` / `origin/agent/initial-mvp` en `1f593944697d02932686a63252eb9befcaecf072`. Siguiente paso: obtener aprobación de Sergio para promover selectivamente este commit a la canónica y ejecutar el despliegue productivo controlado mediante el workflow existente.

## Navegación e imágenes de inicio (CP-WEB-110)

Sobre el punto de retorno productivo estable `origin/agent/initial-mvp` en `7d15a2b52dd59c82c2f8279010d97400c14973d2`, se implementaron las mejoras en la rama local `agent/web-043-navigation-hero` mediante el commit `65d154027bfdd4d201cba627b84dfaba9e4ec6ed` (`src/App.tsx`, `src/PublicPortfolio.tsx`, `src/portfolio.css`).

- **Navegación:** catálogo (`?portafolio=1`) y ficha (`?proyecto=`) como vistas independientes, conservando encabezado, pie de página, aviso de privacidad y contenido completo. Se añadió «Volver a proyectos» al inicio y al final de la ficha preservando `pagina`, «Solicitar cotización» apunta a `/#contacto`, y los enlaces del menú y el historial (`popstate`/`pageshow`) reutilizan los parámetros URL existentes.
- **Hero:** portada `cover` de todos los proyectos publicados, incluyendo todas las páginas del catálogo, sin filtrar por `featured`; actualización automática sin despliegues; nombre del proyecto y contador dinámico; carga progresiva por `/api/public/media/<uuid>/display`; respaldo con imágenes conceptuales; intervalo de 5.2 s, responsive, pausa y `prefers-reduced-motion` conservados.
- **Conectividad móvil:** todas las consultas de proyectos y fotografías del hero usan únicamente `/api/public/`; sin hosts directos a `api.fracxa.com`, Workers o R2. API, Pages Functions, Service Binding, DNS, Access, Worker, D1, R2, workflows, administrador, simulador y captación comercial permanecen intactos.
- **Validación:** `npm run check`, `node --test tests/pages-public-api.test.mjs` (1/1), `git diff --check`, bundle con `/api/public/` sin `https://api.fracxa.com`, y revisión visual local en Chrome headless con datos sintéticos en escritorio y móvil PASS. **NOT_RUN:** despliegue productivo, verificación productiva, validación móvil real sin Wi-Fi/WARP y aprobación manual de `cloudflare-production`.

No se publicó nada. La canónica local `agent/initial-mvp` sigue en `1f593944697d02932686a63252eb9befcaecf072`. Próximo paso, tras autorización de Sergio: actualizar la canónica con `--ff-only`, promover la rama, ejecutar el workflow productivo existente y detenerse en la aprobación manual de `cloudflare-production`.
