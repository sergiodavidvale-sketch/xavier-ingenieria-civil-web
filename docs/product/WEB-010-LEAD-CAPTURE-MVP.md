# FRACXA — Lead Capture MVP v0.1

**Fecha:** 2026-12-09. **Estado:** prueba sintética del núcleo PASS; integración y captación real pendientes. **Checkpoint:** CP-WEB-010. **Decisión:** DEC-WEB-008.

## Objetivo y alcance

El usuario autoriza adelantar el prototipo de captación mientras se recopila material corporativo (P2), usando su cuenta personal de Google como administradora temporal. Mantener la demo FRACXA v0.2 estática y no habilitar recepción pública todavía. Sin dominio nuevo ni servicios de pago contratados. Esto no equivale a aprobar arquitectura productiva ni cerrar P4/P5.

## Arquitectura provisional

Sitio React/Vite en GitHub Pages (todavía sin conexión) → Google Forms (creado, no publicado según registro de ejecución) → activador instalable de Apps Script (pendiente) → registro privado en Google Sheets → folio y confirmación al solicitante + aviso al responsable comercial → atención humana.

Google Sheets es el registro operativo provisional, no un CRM ni base relacional definitiva. Gmail personal es el remitente temporal; el nombre mostrado puede ser FRACXA, pero no oculta la dirección de origen. La configuración final de destinatarios y Reply-To se hará en privado tras validación. No se necesita un dominio para el piloto; dominio/correo corporativo y migración permanecen en el roadmap.

## Recursos externos y recuperación

- Hoja nativa privada **FRACXA — Solicitudes comerciales (MVP)**, pestañas **Solicitudes** y **Operación**. Propiedad y acceso exclusivo del administrador verificados al crearla.
- Proyecto Apps Script **FRACXA — Lead Capture MVP**, vinculado a la hoja y autorizado por el titular. Archivo de trabajo `FRACXA_Lead_Capture_v01.gs` instalado en el editor por el usuario. No se exportó ni auditó el código ejecutado completo desde el conector en este checkpoint.
- Funciones observadas: `prepararFormulario` (creación de formulario sin publicar, modo TEST, sin instalar activadores) y `probarCircuito` (solicitud ficticia y dos correos dirigidos exclusivamente al administrador).
- Recuperar desde la cuenta autorizada por nombre del recurso; abrir la hoja → Extensiones → Apps Script. Los IDs de hoja, formulario, proyecto, enlaces de edición, direcciones de correo, registros y capturas privados no se incorporan a Git. Mantener copia privada del código/configuración antes de cambios; respaldo independiente y recuperación aún no probados.

## Esquema verificado del registro

| Grupo | Campos |
|---|---|
| Identificación | Folio, Fecha de recepción, ID respuesta |
| Solicitante | Nombre, Empresa, Correo, Teléfono |
| Proyecto | Ciudad / estado, Servicios, Descripción |
| Privacidad | Aviso aceptado |
| Operación | Estado comercial, Confirmación, Aviso interno, Modo |

Estados comerciales configurados: Nuevo, Contactado, Visita, Cotización, Negociación, Ganado, Perdido. En prueba: modo TEST, aceptación SIMULADO y estados de envío ENVIADO. El folio de prueba tiene prefijo FRACXA-TEST- y un identificador largo; no es todavía el formato comercial definitivo. No usar la fila sintética como prospecto real.

## Evidencia del 2026-12-09

| Control | Resultado | Fuente y límite |
|---|---|---|
| Creación de formulario y autorización | PASS | Captura del registro de ejecución de prepararFormulario, 15:20 h; sin publicación ni activadores según log |
| Hoja privada y esquema | PASS | Lectura de metadatos, permisos y encabezados con conector Drive/Sheets |
| Registro sintético | PASS | Lectura de Solicitudes!A1:O10: una fila ficticia, modo TEST, 15:21 h |
| Folio | PASS para esta prueba | Mismo identificador en hoja y dos correos; unicidad bajo concurrencia y repetición no probada |
| Confirmación simulada | PASS | Mensaje encontrado en Gmail INBOX/SENT, 15:21:58 h, destinatario administrador |
| Aviso interno simulado | PASS | Mensaje encontrado en Gmail INBOX/SENT, 15:22:01 h, destinatario administrador |
| Estado de envío | PASS | Ambas columnas ENVIADO; no prueba entrega a otras cuentas |
| Envío desde formulario y activador | NOT_RUN | Función de prueba ejecutada manualmente; no se recibió respuesta real del formulario |
| Validación negativa, abuso, duplicación y errores/reintentos | NOT_RUN | No se verificaron mediante esta prueba |
| Aviso de privacidad, retención y recuperación | PENDING | Aprobación previa a recepción pública |
| Integración web y destinatarios comerciales | PENDING | No se modificó frontend ni se enviaron mensajes a terceros |

La prueba demuestra persistencia de una solicitud sintética y recepción de dos correos de prueba, no un flujo de captación end-to-end ni capacidad productiva.

## Próximo incremento

1. Revisar formulario, campos mínimos, textos, aviso y destinatarios; confirmar que los recursos y el código siguen en TEST.
2. Revisar código/validaciones y guardar versión privada; preparar activador instalable en entorno restringido con datos sintéticos. Verificar envío real desde formulario, registro, folio, correo a administrador, deduplicación, fallas parciales, cuota, controles antiabuso y mecanismo de desactivación. No reintentar a ciegas envíos de estado incierto.
3. Completar gate WEB-012: responsable y aviso aplicable, finalidades, acceso mínimo, retención/borrado, protección contra abuso, recuperación y tratamiento de datos. Aprobación de remitente/destinatarios y canal de respuesta. Evitar datos sensibles y adjuntos en MVP.
4. Preparar integración local/preview de formulario con identidad FRACXA. No exponer enlaces de edición ni credenciales, no habilitar captación pública hasta QA y autorización expresa. Mantener demo pública intacta durante el piloto.
5. Evaluar límites, operación y migración a correo corporativo/API/base de datos futura según demanda. P2 y P3 continúan pendientes; no sustituir WEB-010–018 por la prueba.

## Persistencia

Registro exclusivamente documental y público-safe. No se anexan correos completos, folios exactos, respuestas, IDs privados, script con configuración personal, ni screenshots. Los resultados de Gmail/Sheets se verificaron por lectura; no se volvieron a enviar correos. El playbook global local no está disponible desde el conector; se aplican AGENTS.md y WORKFLOW.md. No se ejecutan npm ni git diff --check local en este cambio documental. El sitio público conserva FRACXA v0.2; no se activa ningún servicio nuevo en este checkpoint.
