# API candidata WEB-043 — ensayo

Esta implementación de Worker es exclusivamente de ensayo, no desplegada. Los hosts exactos están fijados a `admin-preview.fracxa.com` y `api-preview.fracxa.com`; se rechazan URLs alternativas y sirve el build V5 separado únicamente en el host administrativo después de validar Access y JWT. La demo V5 original conserva memoria local; no se importan ni convierten sus imágenes conceptuales en proyectos. La nueva UI remota no tiene fallback local. El catálogo de ensayo se consulta en el mismo host protegido; api-preview no tiene conexión DNS ni ruta autorizada. Ningún identificador de cuenta, correo real o credencial debe llegar al repo ni al cliente.

## Contrato

Todas las respuestas JSON usan códigos HTTP y `{error: "..."}` en fallo. Listados paginados `?page=1` devuelven `{page,hasMore,items}`, 20 registros. Los identificadores son UUID generados en servidor. Las solicitudes de escritura requieren `Origin: https://admin-preview.fracxa.com` y `X-FRACXA-Action: 1`, además del JWT Access verificado en el servidor. JSON con `Content-Type: application/json`; no aceptar cabeceras de identidad por sí solas. Ninguna ruta privada responde a CORS público.

### Proyectos: prefijo /api/admin

| Método y ruta | Contrato |
|---|---|
| GET /projects | Lista de fichas, nombre, estado, orden y punteros de revisión |
| POST /projects | `{}` o `{slug}`, genera ficha vacía y devuelve detalle |
| GET /projects/:id | `{id,slug,editorial,draftRevision,publishedRevision,draft,published}` |
| PUT /projects/:id | `{expectedRevision,project}`, crea revisión inmutable; 409 si cambia el puntero |
| GET /projects/:id/history | Todas las revisiones, paginadas, títulos y fechas |
| GET /projects/:id/history/:revision | Recuperar contenido de una versión; para restaurar, guardar como nuevo borrador |
| POST /projects/:id/publish | `{expectedRevision,expectedPublishedRevision}`; ficha con nombre, portada autorizada y alt de fotos autorizadas |
| POST /projects/:id/withdraw | Mismo cuerpo; retira puntero público sin borrar historial |
| POST /projects/:id/archive | Mismo cuerpo; exige retirarla primero |
| GET /taxonomy | Categorías y servicios, opciones iniciales más capturadas |
| POST /taxonomy | `{kind:"category" o "service",label}`, persiste opción, dedup por etiqueta normalizada |

El objeto `project` conserva el contrato V5: title, category, service, construction, year, summary, story, scope, cover, photos, stages, before, after, featured, order. Fotos: `{id,alt,caption,approved}`, etapas: `{id,title,description,photo}`; la portada, comparación y etapas referencian solo fotos adjuntas. Hasta 40 fotos y 20 etapas por revisión; campos acotados. No se admiten los IDs de demo. Las versiones no se modifican o eliminan mediante la API; todo guardado crea otra revisión. Publicar directamente no requiere un revisor. El DTO público filtra fotos y referencias no autorizadas.

### Biblioteca: prefijo /api/admin

| Método y ruta | Contrato |
|---|---|
| GET /media?folder=all&search=&page=1 | all, general, unassigned o UUID de proyecto; muestra miniaturas, clasificación, estado y si hay referencia |
| POST /media | multipart: name, classification (JSON), original, display y thumbnail, 1 de cada uno |
| PUT /media/:id/classification | `{general:boolean,projectIds:UUID[]}`, reemplaza clasificación sin duplicar objetos |
| GET /media/lookup?ids=UUID,UUID | Metadatos de imágenes listas para portada y galería, limitado a 40 IDs |
| GET /media/usage | Bytes ocupados (incluye reservas pendientes) y límite de ensayo |
| GET /media/:id/:variant | original (descarga autenticada), display, thumbnail |
| DELETE /media/:id | `{confirm:true}`, solo si no se utiliza en ninguna versión; operaciones interrumpidas conservan estado deleting para reintentar |

Clasificación al cargar: `{"general":false,"projectIds":[]}` o proyectos concretos. El cliente V5 remoto genera display WebP hasta 1920 px y 500 KB; miniatura WebP hasta 480 px y 100 KB; original JPEG/PNG/WebP hasta 10 MB. El Worker limita el cuerpo antes de parsear, comprueba tipo/firmas, estructura RIFF, dimensiones WebP y rechaza metadatos o animación en derivados. **No decodifica realmente, ni acredita que las variantes derivan de la misma foto**: usar recodificación cliente y validar imágenes mediante decodificación integral antes de datos reales. Validación de JPEG/PNG original es superficial; original nunca se sirve a visitantes. Contenido privado, sin URLs de R2 ni nombres de claves en respuestas.

El límite duro de la aplicación es 500 MB de ensayo, reducible por privado; no equivale a tope de facturación. Reserva SQL atómica antes de R2; solo convertirla en objetos registrados después de completar la carga. Fallo con limpieza incierta mantiene reserva y objetos pendientes ocultos. Reconciliar manualmente en ensayo con inventario verificado de cada clave generada; **no liberar reservas por expiración automáticamente**. Antes del gate real, implementar/probar procedimiento de reconciliación, respaldo de D1/R2 y recuperación. Se conserva bloqueo por historial aun si una imagen ya no aparece en la ficha; purgar historial requiere decisión futura.

### API pública: prefijo /api/public en api-preview.fracxa.com

| GET/HEAD | Resultado |
|---|---|
| /projects | Lista paginada de fichas publicadas, campos de tarjeta y portada |
| /projects/:id | `{id,slug,project}`, únicamente versión publicada filtrada |
| /media/:id/display o /thumbnail | Solo recurso aprobado y referenciado por un puntero publicado activo |

Cuando se autorice conectar el host público separado, el navegador de ensayo podrá leer desde `https://prueba.fracxa.com` mediante CORS exacto de lectura, sin cookies. No se devuelven originales, borradores, clasificaciones, datos internos ni las claves de R2. No se permite escribir en este host. `Cache-Control: no-store`, tanto público como privado para garantizar retirada en peticiones posteriores (no elimina copias previamente descargadas).

## Pruebas y preparación de conexión

- `python3 backend/portfolio/tests/test_schema.py` (SQLite local).
- `node --test backend/portfolio/tests/worker.test.mjs` (Node 24: SQL real SQLite en memoria, adaptación D1, R2 simulado, JWT RS256 firmado/validado localmente). No es una ejecución en Workers.
- [Plantilla de configuración](wrangler.preview.example.jsonc), no utilizable con el placeholder. Configurar privadamente `ACCESS_ISSUER` (origen exacto de equipo), `ACCESS_AUD`, `ADMIN_EMAIL` y UUID de D1 ensayo; verificar cuenta y nombres de bindings antes de migrar. No generar archivos con valores reales en el repositorio. Deshabilitar workers.dev y preview URLs; los hosts están bloqueados en código adicionalmente.
- Migraciones 0001 y 0002 se deben aplicar en ese orden a D1 de ensayo, nunca a producción. Antes de autorizar enrutamiento y migración, revisar controles y destino; no compartir recursos. D1 batch transaccional y R2 binding según [D1 SQL](https://developers.cloudflare.com/d1/sql-api/sql-statements/), [R2 Workers](https://developers.cloudflare.com/r2/api/workers/workers-api-reference/), [verificación JWT](https://developers.cloudflare.com/cloudflare-one/access-controls/applications/http-apps/authorization-cookie/validating-json/).
- Gate: desplegar aislado solo con aprobación, autenticar Sergio y demostrar rechazo de otros/expirados/firma falsa, comprobar rutas alternativas, confirmar adaptación V5 y recodificación efectiva en navegador, probar de extremo a extremo en D1/R2 con datos sintéticos, QA móvil, estricto decodificador/reconciliación/respaldo. No tocar Pages/DNS actuales ni portal, canales comerciales o simulador. No datos reales hasta autorización posterior.
