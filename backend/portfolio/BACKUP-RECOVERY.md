# WEB-043 — Respaldo y recuperación operativa
**CP-WEB-103 · 2026-12-21 · datos sintéticos de ensayo; no producción.**

## Estrategia inicial sin contratar otro servicio

- D1 Time Travel está disponible en la base de ensayo; Dashboard confirma recuperación de hasta siete días. Es un buen primer recurso para D1, pero restaurar sobre una base existente sustituye sus datos y no recupera objetos borrados de R2.
- Mantener una copia coordinada D1 + R2 fuera de Cloudflare (directorio privado del Lenovo, preferentemente protegido/cifrado y una segunda copia privada). No guardar los dumps, originales, hashes privados, credenciales ni rutas de objetos en GitHub.
- Frecuencia propuesta para el volumen inicial: después de cada lote de altas/ediciones relevantes, una copia semanal si hubo cambios y siempre antes de migraciones o cambios de infraestructura. Retener, como punto de partida, cuatro copias semanales, sujeto al espacio y necesidades del responsable. No borrar la única copia válida.
- Los 500 MB configurados son un límite de aplicación de ensayo, no un límite contractual de facturación. No se crea bucket adicional ni se cambia de plan.

## Procedimiento de copia coordinada

1. Acordar una ventana privada sin escrituras en el panel, sin cargas activas. Verificar destino exacto, ambiente y cuenta; comprobar cero activos `pending`/`deleting` y reservas. Anotar hora UTC y alcance; Time Travel puede registrar el bookmark actual desde Dashboard.
2. Exportar D1 con Wrangler autenticado por Sergio desde Lenovo; el export nativo puede bloquear temporalmente consultas. Ejemplo **solo ensayo**, en una carpeta privada nueva:

   ```bash
   npx wrangler d1 export fracxa-portfolio-db-preview --remote --output=./database.sql
   ```

   No ejecutar contra otro ambiente sin autorización y revisar el archivo completo. Para pruebas de muy pequeño volumen se puede reconstruir SQLite con los datos de las tablas de aplicación leídos en una consulta de solo lectura y las migraciones versionadas, como se hizo en CP-WEB-103; no sustituye el formato de exportación nativo.
3. Copiar todos los objetos del bucket privado `fracxa-portfolio-media-preview` conservando la clave relativa exacta. Para muy pocos objetos, descargar individualmente desde Dashboard (no cambiar acceso público). Para volumen operativo, configurar rclone/S3 en el Lenovo con token Object Read Only limitado al bucket correcto; crear/guardar/revocar con autorización. Usar una copia a carpeta nueva, nunca sincronización con borrado:

   ```bash
   rclone copy fracxa-r2:fracxa-portfolio-media-preview ./r2
   ```

   `fracxa-r2` es un nombre de remoto de ejemplo, no está configurado. Verificar que la copia no contenga archivos adicionales dentro de `r2/`. No imprimir ni versionar las credenciales.
4. Verificar en la segunda copia los datos y objetos de forma independiente desde el repo (Python 3.11+ y Pillow instalados en entorno virtual):

   ```bash
   python3 backend/portfolio/tools/verify_backup.py /ruta/privada/database.sql /ruta/privada/r2 > /ruta/privada/verification.json
   ```

   Un código 0 / `PASS` confirma restauración local SQLite en memoria, claves foráneas, inventario, variantes, bytes, decodificación de fotos, reservas y hashes SHA256. Cualquier FAIL bloquea aceptación de la copia. El informe incluye claves privadas y no va al repo. Usar solo export SQL de origen confiable/controlado por Sergio.
5. Verificar los conteos con el estado retornado por Cloudflare; reabrir el panel solo al terminar la copia coherente. Conservar el informe y los hashes con el respaldo. El verificador no llama a Cloudflare, ni modifica SQL/archivos, ni repara automáticamente.

## Reconciliación y retorno seguro

- Un activo ready debe tener tres objetos registrados: original, display y thumbnail; las claves son `portfolio/<UUID>/<variant>`. Un archivo ausente, extra, incoherente, reserva sin resolver o estado pending/deleting produce FAIL. No liberar reservas solo por vencimiento.
- Si falla, suspender modificaciones de multimedia, preservar el estado, inspeccionar claves exactas de D1 y R2 y confirmar que no hay carga en curso. Si es recuperable, restaurar **los tres objetos exactos** desde la última copia coherente, preservar MIME y bytes, comprobar hash/decodificación. Si sobra un objeto o falla una eliminación, verificar ausencia de referencias históricas y de objetos remanentes antes de cualquier limpieza, con aprobación específica. No automatizar borrado.
- Para recuperación completa, crear destino de ensayo independiente solo con autorización y restaurar primero copia D1 + todos los objetos R2 del mismo punto; verificar contenido y publicación antes de cualquier conexión. Time Travel de D1 no reemplaza esa recuperación coordinada. No restaurar sobre producción ni sobre el ensayo activo simplemente para probar.
- Para seguridad de cada carga futura, conservar validación server-side actual y añadir generación y decodificación real de derivados desde el original dentro de la infraestructura, no solo comprobación de estructura. El verificador offline detecta daños del respaldo, no protege la carga en tiempo real ni acredita que dos variantes proceden de la misma foto.

## Evidencia CP-WEB-103

- Sergio confirma auditoría UX funcional de la V5. Se prueba publish/withdraw real, portada en catálogo, retirada y ausencia de ficha del catálogo privado. Una operación sobre revisión previa devolvió conflicto y se resolvió recargando; el segundo ciclo explícito pasó. Bloqueo visual de eliminación para imagen referenciada; copia sintética sin uso cargada y eliminada correctamente. Estado final: cero publicados, un borrador.
- D1 Time Travel muestra ventana de 7 días. SELECT de solo lectura: un proyecto, cuatro versiones, una imagen ready, tres objetos, 364 bytes, cero estados pendientes/deleting, cero reservas, cero publicados. Dashboard R2 muestra exactamente original PNG 156 B, display WebP 104 B y thumbnail WebP 104 B; acceso público Disabled. Las tres variantes descargadas se decodificaron (80×60).
- Snapshot de 11 tablas de aplicación en un SELECT, reconstrucción SQLite con migraciones exactas, restauración en memoria: PASS integridad, claves foráneas, 11 auditorías, misma cuenta de filas y bytes, todos los SHA256, cero incidencias. Archivo privado de evidencia guardado con Sergio fuera del repositorio. 4 pruebas del verificador local PASS (copia válida, falta/huérfano, imagen corrupta de misma longitud, reserva pendiente).
- Se hizo la verificación real con copia de ensayo, no un export oficial de Wrangler, ni restore remoto, ni copia productiva. No se abrió ni cambió infraestructura, facturación, Access o producción. Las pruebas del verificador no dependen de la CI de deployment; se ejecutan localmente con Pillow. Próximo gate: candidato de procesamiento servidor y diseño de publicación productiva con datos reales posterior a la autorización.

Referencias: [D1 Time Travel](https://developers.cloudflare.com/d1/reference/time-travel/), [D1 import/export](https://developers.cloudflare.com/d1/best-practices/import-export-data/), [R2 descargar objetos](https://developers.cloudflare.com/r2/objects/download-objects/), [credenciales R2](https://developers.cloudflare.com/r2/api/tokens/).
