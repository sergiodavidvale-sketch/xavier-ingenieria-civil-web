# Evidencias WEB-009

Directorio de referencias sanitizadas del [plan maestro](../../WEB-009-DOMAIN-HOSTING.md). CP-WEB-043: sin capturas ni comprobantes incorporados. Conservar recibo, titularidad, datos de cuenta y configuraciones sensibles en custodia privada autorizada; solo añadir evidencia técnica pública revisada. Registrar fecha, fuente, versión, resultado y limitaciones por evidencia. No guardar secretos, identificadores privados ni datos de clientes. Aplicar [clasificación](../../../company-memory/DATA_CLASSIFICATION.md).

## CP-WEB-044 — registro sanitizado de evidencias, 2026-12-15

| ID local | Fuente aportada por responsable | Resultado acreditado | Límite |
|---|---|---|---|
| DOM-E01 | Recibo Spaceship (PDF, p. 1–2) | Dominio, fecha, periodo, cupón y costo USD 3.80 | Original sensible; custodia privada persistente por confirmar |
| DOM-E02 | Captura poscompra | Compra completada, renovación anual activa, privacidad incluida; ofertas adicionales no seleccionadas según evidencia | No activar pruebas |
| DOM-E03 | Administrador de dominios y detalle | Vence 2027-12-15, auto-renovación ON USD 10.88, Privado, 0 productos | Tarifa futura no garantizada |
| DOM-E04 | Servidores de nombres | launch1.spaceship.net / launch2.spaceship.net | No cambio realizado |
| DOM-E05 | Contactos de Dominio | Roles configurados para un registrante individual, privacidad seleccionada | Verificación de correo no visible, datos omitidos |
| DOM-E06 | Transferencia | Dos opciones disponibles; bloqueo no visible | No se inició flujo ni solicitó código |
| DOM-E07 | DNS avanzado | ONLINE según panel; 0 registros personalizados | DNSSEC/DS, resolución externa, registros implícitos y redirecciones no inspeccionados |

No se anexan originales, capturas ni números de factura/pedido. Las evidencias se revisaron en conversación; no afirmar que existe archivo privado persistente hasta verificarlo. El plan maestro conserva el resultado, no los datos personales. Fuentes oficiales en su sección 16.

## CP-WEB-045 — evidencias sanitizadas (2026-12-15)

| ID local | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E08 | Panel DNSSEC y DS | Activado, DS automático; key tag 36910, algoritmo 13, digest type 2 | Huella pública en plan maestro; sin modificación |
| DOM-E09 | Salida de terminal aportada | dig disponible; NS Cloudflare, DS Cloudflare y DS Google NOERROR/AD; DS coincide; TTL 1800/86400/21600 s | Consultas recursivas, no TTL autoritativo ni prueba criptográfica local; sin acceso directo al equipo |
| DOM-E10 | Revisión autorizada de correo | Confirmación de compra, bienvenida y verificación de cuenta; sin solicitud específica de contacto registrante encontrada | No acredita verificación del contacto; no se incluyen códigos ni enlaces privados |
| DOM-E11 | Panel de seguridad antes/después | 2FA activado por responsable; mecanismos de recuperación identificados | No se realizó prueba de login nuevo ni recuperación; capturas privadas excluidas |
| DOM-E12 | Confirmación del responsable | Material de recuperación guardado bajo custodia privada | No se accedió al almacén; revisión privada de recuperación pendiente; no publicar ubicación ni secretos |

DOM-E08/E09 actualizan los pendientes de DOM-E07, sin modificar evidencia histórica. DOM-E10 corrobora DOM-E01/E02, no sustituye verificación del registrante. No se anexan capturas, códigos, contraseñas, datos de contacto o documentos privados. El recibo original aún no tiene custodia persistente corroborada.

## CP-WEB-046 — evaluación y decisión (2026-12-15)

DOM-E13: [evaluación WEB-009-B y estrategia de publicación](WEB-009-B-HOSTING-PUBLICATION.md), versión 1.0; revisión de documentación oficial y configuración versionada, no prueba de alojamiento. DOM-E14: aprobación del responsable de arquitectura y estrategia de publicación con Codex, incluida capacidad futura de herramientas interactivas en navegador; no autoriza implementación ni publicación. Sin credenciales o capturas privadas. Preflight pendiente.

## CP-WEB-047 — preflight técnico (2026-12-15)

DOM-E15: [informe de Codex y revisión](WEB-009-B-PREFLIGHT-CODEX.md), versión 1.0. Build sintético PASS reportado; código/lockfile/workflow contrastados en remoto. Hash reportado, sin TAR ni logs brutos en custodia verificada. Dictamen técnico condicionado para D; no autorización de ejecución. No publicar credenciales o datos de contacto.

## CP-WEB-048 — inspección Cloudflare (2026-12-15)

| ID | Fuente aportada | Resultado | Límite |
|---|---|---|---|
| DOM-E16 | Panel inicial cuenta existente y FRACXA | IDs de cuenta distintos, segregación de cuenta | Mismo perfil; IDs y capturas omitidos |
| DOM-E17 | Observability Plans y Workers plans | Free vigente en ambos, USD 0 base | Condiciones futuras y consumo no garantizados |
| DOM-E18 | User settings General y Account members | Correo verificado; un Super admin activo visible | No acredita credencial específica de despliegue |
| DOM-E19 | Authentication | 2FA Active, TOTP configurado, recordatorios activos | Recuperación/login no ensayados |
| DOM-E20 | Declaración responsable | Custodia privada redundante de códigos de Cloudflare | No auditada, no publicar ubicaciones |
| DOM-E21 | Billing Subscriptions | Workers Free activo, sin método de pago ni suscripciones pagadas visibles | Billable usage e Invoices no inspeccionados |
| DOM-E22 | Account home FRACXA | Pantalla inicial sin recursos visibles | Inventario preliminar; listas específicas pendientes |

No anexar capturas originales ni datos privados. Evidencia de cuenta aportada por responsable, no acceso directo del agente. No confundir verificación del usuario Cloudflare con verificación del registrante Spaceship. No se crea Worker ni zona por este checkpoint.

## CP-WEB-049 — RDAP, contacto y gobernanza (2026-12-15)

| ID | Fuente aportada | Resultado | Límite |
|---|---|---|---|
| DOM-E23 | Captura ICANN Lookup/RDAP | fracxa.com, clientTransferProhibited, launch1.spaceship.net y launch2.spaceship.net; creación 2026-12-15, vencimiento 2027-12-15; datos registrante redactados, servicio de privacidad visible | Consulta por responsable, no consulta directa del agente; no acredita verificación de correo ni DNSSEC por sí sola |
| DOM-E24 | Captura Spaceship Contactos de Dominio | Privado seleccionado; cuatro roles configurados; renovación activa; concordancia con RDAP | No publicar datos de contacto ni inferir titularidad societaria |
| DOM-E25 | Capturas Alf y chat humano de soporte Spaceship, 15/12/2026 | Alf no mostró Pending Verification; agente humano confirmó información de contacto ya verificada y ninguna acción adicional necesaria | Confirmación de soporte en respuesta a consulta específica; no acceso directo ni modificación solicitada |
| DOM-E26 | Confirmación expresa del responsable en conversación | Custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación | Declaración, sin inspección del almacén ni ensayo completo de recuperación; segundo responsable no designado |

DOM-E23–E26 resuelven los controles administrativos acordados de A y actualizan DOM-E01/E05/E06/E10/E12. Conservar evidencia sensible fuera de Git; no anexar capturas, datos personales, códigos, identificadores ni ubicaciones de respaldo.

## CP-WEB-050 — inventarios y estrategia de permisos (2026-12-15)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E27 | Captura Domains Overview cuenta FRACXA | No data available, sin zonas visibles | No acceso directo del agente; no agregar dominio |
| DOM-E28 | Captura Workers & Pages, Show all, cuenta FRACXA | No projects found; fracxa.workers.dev asignado; consumo diario 0/100000 solicitudes y 0/200000 eventos; Access requiere Zero Trust | No implica URL de preview existente; no activar Zero Trust; IDs omitidos |
| DOM-E29 | Documentación oficial consultada 15/12/2026 | Assets estáticos gratuitos e ilimitados, Free 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día; roles Admin producto para creación, Editor individual existente para despliegue | No garantiza condiciones futuras ni permisos efectivos; no confundir invocaciones con visitas estáticas |
| DOM-E30 | Handoff preparatorio Codex y propuesta de autorización | Creación inicial por responsable previa autorización, Editor individual posterior; nombre propuesto fracxa-preview | No se ha creado ni probado recurso/token; no autorización de D |

Fuentes DOM-E29: [facturación estática](https://developers.cloudflare.com/workers/static-assets/billing-and-limitations/), [límites](https://developers.cloudflare.com/workers/platform/limits/), [roles Workers](https://developers.cloudflare.com/workers/authorization/workers/), [autorización](https://developers.cloudflare.com/workers/authorization/). [Handoff](WEB-009-D-CODEX-HANDOFF.md). No anexar capturas ni identificadores privados.

## CP-WEB-051 — validación local y modalidad de ensayo (2026-12-15)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E31 | Informe Codex B/D | Wrangler 4.173.1/Node 22.23.5; build/check, HTTP/integridad, noindex/404, Chrome y recuperación local PASS reportados | No repetidos por agente; loopback |
| DOM-E32 | Inventario/hash reportados | 15 archivos, 4,079,809 bytes; TAR 4,096,000; SHA-256 dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03; Forms ficticio, WhatsApp real | Solo loopback; TAR/manifiesto no recibidos; custodia temporal |
| DOM-E33 | Diagnóstico permisos Codex | Sin credencial disponible; creación neutra, permiso individual y rollback propuestos | Permiso efectivo, creación, token, TLS y rollback remoto NOT_RUN |
| DOM-E34 | Aprobación expresa del responsable | DEC-WEB-023: fixture público sin captación Forms/WhatsApp; adecuación local y persistencia autorizadas | Nuevo paquete/custodia/QA pendientes; no infraestructura |

[Informe](WEB-009-D-LOCAL-VALIDATION.md) y [handoff](WEB-009-D-FIXTURE-CODEX.md). No guardar aprobaciones de comandos, secretos o rutas privadas.

## CP-WEB-052 — fixture y aceptación (2026-12-15)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E35 | Informe Codex CP051 definitivo | 6 grupos de pruebas PASS reportados; Forms/WhatsApp inactivos y cero solicitudes externas/ventanas nuevas | No reproducción independiente; no QA remoto |
| DOM-E36 | Inventario/hash reportados | TAR 4,096,000 bytes, 15 entradas, 4,079,131 bytes; SHA-256 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052 | TAR no recibido por agente documental, custodia temporal |
| DOM-E37 | Confirmación del responsable | Diseño conservado y botones inactivos aceptados visualmente | Aceptación local, no remota ni productiva |
| DOM-E38 | Confirmación del responsable | Estrategia de custodia en carpeta privada del servidor personal fuera de Git público aprobada | Ruta concreta, copia y verificación persistente pendientes; no autoriza infraestructura |

[Informe](WEB-009-D-FIXTURE-VALIDATION.md) y [handoff de custodia](WEB-009-D-CUSTODY-CODEX.md).

## CP-WEB-053 — destino de custodia actualizado (2026-12-15)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E39 | Autorización expresa del responsable | Reutilizar repositorio corporativo privado para kit sanitizado, separado del expediente jurídico | No autoriza nuevos accesos ni infraestructura |
| DOM-E40 | Revisión GitHub y PR documental privado | Privacidad corroborada, excepción técnica y ficha de destino preparadas | No acredita carga/recuperación de binarios ni permisos efectivos de Cloudflare |

[Handoff actualizado](WEB-009-D-CUSTODY-CODEX.md). No exponer evidencia privada en Git público.

## CP-WEB-054 — custodia remota (2026-12-15)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E41 | Informe Codex compartido por responsable; PR privado #2 | TAR 4,096,000 bytes y SHA-256 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052; recuperación 15/15, kit 20/20; privacidad y revisión de contenido PASS reportados | Agente documental no reprodujo hash, extracción o revisión del contenido; original /tmp, copia local persistente pendiente |
| DOM-E42 | GitHub conectado: metadatos, main, PR #2, diff y ficha técnica | Visibilidad private y commit fae8b11f7203ba54df9c372eed167d6329ec939f; cuatro cambios limitados al subárbol autorizado; PR integrado | No acredita permisos Cloudflare, recuperación remota de Worker ni publicación |

No incorporar binarios ni evidencia privada a Git público. Próximo gate: autorización específica de creación neutra. D remoto NO-GO.

## CP-WEB-055 — Worker neutro creado (2026-12-15)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E43 | Autorización expresa del responsable e informe Codex | Creación neutra de fracxa-preview PASS; HTTPS 200, noindex; USD 0 reportados | Sin comprobación independiente de API o costo; no incluye fixture ni DNS |
| DOM-E44 | Informe de sesión Codex | Versión inicial de retorno 4e74d489-d3b8-48db-88b5-abed44b2ce38, 100% del tráfico según API; aviso cuota cinco horas inferior a 10% | No acredita rollback probado ni Editor individual; revocación inicialmente pendiente, cerrada por DOM-E45 |
| DOM-E45 | Confirmación del responsable y dos capturas posteriores | Lista de Account API tokens vacía; página neutra sigue accesible tras eliminación del token | Sin reproducción API ni prueba de uso de token revocado; Editor pendiente |

URL neutra: https://fracxa-preview.fracxa.workers.dev/. No exponer credenciales, configuración privada o IDs de cuenta. Revocación confirmada por DOM-E45. Próximo: cuota suficiente y acceso limitado autorizado. Fixture remoto NO-GO.

## CP-WEB-056 — Ensayo remoto y recuperación (2026-12-16)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E46 | Captura de revisión del token, confirmación del responsable e informe Codex | Individual Workers Editor solo fracxa-preview, lectura HTTP 200 y escritura posterior PASS; expiración 17/12 | Cierre Editor confirmado posteriormente por DOM-E50; no almacenar secretos |
| DOM-E47 | Informe Codex de despliegue y QA | TAR 4,096,000 bytes SHA-256 aceptado; 14/14 públicos byte a byte antes/después; QA 390/820/1440, CTA inertes, noindex, 404 y cero solicitudes externas/ventanas nuevas según Chrome | urllib 403 inicial; curl/Chrome PASS; capturas remotas no aportadas al agente documental; aceptación visual posteriormente confirmada por DOM-E49 |
| DOM-E48 | Informe Codex retorno/restauración | Neutra 4e74d489-d3b8-48db-88b5-abed44b2ce38 al 100% y HTTPS 200; ensayo e6c00e52-532d-484b-af2e-7ef97a641a7e restaurado al 100%; cuota 63%/61%; costo previsto USD 0 | No reproducido por agente documental; no rollback DNS ni facturación auditada |
| DOM-E49 | Declaración del responsable tras abrir la URL de ensayo | Aceptación visual del diseño actual, equivalente en apariencia al previamente montado en GitHub Pages; evolución futura prevista | No acepta candidato productivo, DNS ni captación real |

| DOM-E50 | Confirmación expresa del responsable | Eliminación del token Editor temporal | Sin captura posterior ni comprobación API independiente; no implica autorización productiva |


URL de ensayo: https://fracxa-preview.fracxa.workers.dev/. D DONE para ensayo sin captación. Cierre de acceso temporal confirmado por responsable DOM-E50; candidato productivo y DNS requieren autorizaciones separadas.

## CP-WEB-057 — Candidato y preflight público (2026-12-16)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E51 | Informe Codex | TAR fracxa-CP042-candidato.tar, 4106240 bytes, SHA-256 ceb4dc8dc5358a44ae9e7900522a01197e85debcc57afb5d72205cbd16757997; 14/14 archivos idénticos a Pages, QA local PASS | Original Actions no disponible; aceptación y custodia persistente pendientes; capturas/manifiesto no recibidos por agente documental |
| DOM-E52 | Informe Codex consultas autoritativas y recursivas | Padre .com DS TTL 86400 s, NS TTL 172800 s; DS anterior coincidente, AD/NOERROR; A apex 34.216.117.25 y 54.149.79.189 TTL 300 s | Inventario público parcial, función A no confirmada; revalidar antes de cambio |
| DOM-E53 | Informe Codex preflight y revisión fuentes oficiales | Secuencia retirada DS, expiración, NS, estabilidad y nuevo DS; rollback por etapas | Paneles NOT_RUN, no autoriza cambios, no se probó rollback DNS |

E REVIEW; C IN_PROGRESS, cambios NO-GO. Próximo: aceptación local, custodia y revisión Spaceship solo lectura.

### Seguimiento CP-WEB-057 — 16/12/2026

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E54 | Confirmación responsable y capturas Spaceship/Alf | Candidato local aceptado; inventario y DS externos; IP de estacionamiento identificadas por asistente | Continuidad DNSSEC/NS no confirmada; no soporte humano |
| DOM-E55 | Capturas Cloudflare y confirmación responsable | Zona Free fracxa.com preparada, NS josephine/kai; Worker fracxa-production creado y Editor limitado | Sin cambio DS/NS reportado; custodia y revocación Editor no confirmadas |
| DOM-E56 | Informe Codex primer despliegue | Integridad FAIL en calle-BqSKWme6.webp versión 9024b707-2204-4681-b446-8b8d85d2f33a; retorno 73ca33d6-29b6-450f-90c1-308c65a47e7a 100%, HTTP 200 Hello World; restauración NOT_RUN | Causa desconocida; no evidencia de hashes de imagen, QA restante, custodia o cuota/costo; no prueba independiente |

E BLOCKED, C transición NO-GO. Diagnóstico sin cambios y revalidación bajo autorización específica.

### Cierre técnico CP-WEB-057 — 16/12/2026

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E57 | Informe Codex diagnóstico | Imagen TAR/copia/Pages 218106 bytes y SHA-256 8e45b4f3f67337abdd698202520d82e5aa3c5a4675c0440d119e1eda243f4599; cuerpo/cabeceras Cloudflare no recuperables; comparador detecta diferencia pero diagnóstico insuficiente | Causa indeterminada; no demuestra corrupción ni transformación; versión específica URL deshabilitada |
| DOM-E58 | Informe Codex custodia | TAR candidato 14/14, fixture 15/15, SHA-256 acreditados y kit original PASS | Ruta específica no aportada; no reproducción independiente |
| DOM-E59 | Informe Codex cierre | Worker inicial 100%, cuota 20%/54% a 20:39 UTC; prueba mínima NOT_RUN | Reactivación/retorno requieren autorización específica; revocación Editor productivo pendiente de confirmación |

E BLOCKED, DS/NS NO-GO; detener ejecución técnica. Plan v1.16 y mismo checkpoint.

### Investigación CP-WEB-057 — 16/12/2026

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E60 | Documentación oficial [Static Assets](https://developers.cloudflare.com/workers/static-assets/), [version overrides](https://developers.cloudflare.com/workers/versions-and-deployments/version-overrides/), [headers](https://developers.cloudflare.com/workers/static-assets/headers/), [compresión](https://developers.cloudflare.com/speed/optimization/content/compression/), [curl](https://curl.se/docs/manpage.html), [issue #16658](https://github.com/cloudflare/workers-sdk/issues/16658); ensayo HTTP sintético agente documental | Estrategia de captura persistente y clasificación; 8/8 casos sintéticos esperados tras corregir cuerpo ausente en 304; precedente de plataforma no causal | Sin respuesta histórica ni prueba remota real, sin acceso a Lenovo; reactivación y QA NOT_RUN; no autorización implícita |

Ver sección Investigación técnica y estrategia mínima de recuperación del [plan maestro](../../WEB-009-DOMAIN-HOSTING.md). E BLOCKED, DS/NS NO-GO.

## CP-WEB-058 — Validación remota (16/12/2026)

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E61 | Informe Codex 21:32 UTC y referencia carpeta privada DOM-E60 | Candidato 9024b707-2204-4681-b446-8b8d85d2f33a activo 100%; imagen 218106 bytes SHA-256 8e45b4f3f67337abdd698202520d82e5aa3c5a4675c0440d119e1eda243f4599 en tres solicitudes; 14/14, HTTPS, 404, responsive, privacidad, CTA, noindex técnico PASS; cuota 92%/52%, USD 0 previsto | Causa histórica indeterminada/no reproducida; envíos NOT_RUN; evidencia privada no inspeccionada independientemente; aceptación remota y QA dominio pendientes; revocación Editor no confirmada |

E REVIEW con bloqueo de integridad levantado. C preparación GO, DS/NS NO-GO. Ver [plan v1.17](../../WEB-009-DOMAIN-HOSTING.md).

| DOM-E62 | Confirmación expresa del responsable y consulta de fuentes oficiales Cloudflare/Spaceship | Apertura y aceptación visual de URL técnica PASS; secuencia DNSSEC corroborada documentalmente | QA final dominio pendiente; continuidad previa no confirmada; no autoriza DS/NS |
| DOM-E63 | Respuesta Liliia V. aportada por responsable; dig directo .com; [Cloudflare DNSSEC](https://developers.cloudflare.com/dns/dnssec/) y [migración activa](https://developers.cloudflare.com/dns/dnssec/dnssec-active-migration/) | Retirar DS implica zona sin firma; NS antiguos responden tiempo no especificado; TTL DS 86400, NS 172800; multifirmante no acreditado | Sin cambios DNS; aceptación expresa del riesgo y autorización pendientes |
| DOM-E64 | Captura Spaceship y salida dig del responsable | DNSSEC deshabilitado; a/b.gtld-servers.net NOERROR aa ANSWER 0 DS a 21:53:34 UTC 16/12/2026; SOA TTL 900 | Dos observaciones, no prueba global; NS sin cambio reportado; espera 86400 s, siguiente autorización pendiente |

**Cierre documental:** [DEC-WEB-025](../../../decision-log.md#dec-web-025--selección-integrada-de-infraestructura-antes-de-adquirir-dominios-2026-12-16) incorpora aprendizaje de integración antes de compra, con fuentes oficiales Cloudflare verificadas el 16/12; no es nueva evidencia de ejecución. [Reanudación del 17/12](../../WEB-009-DOMAIN-HOSTING.md#cierre-de-jornada-y-reanudación-del-17122026--fuente-vigente-cp-web-058). DOM-E64 sigue siendo último resultado DNS. No se creó evidencia técnica ficticia.

### Cierre de acceso temporal — CP-WEB-058

| ID | Fuente | Resultado | Límite |
|---|---|---|---|
| DOM-E65 | Confirmación expresa del responsable 16/12/2026 | Eliminación de FRACXA-Codex-Production-Editor | Sin verificación API independiente; cierre sesión Codex no confirmado; no autoriza NS ni nuevos permisos |

## CP-WEB-059 — Delegación y activación pendiente (17/12/2026)

| ID | Fuente aportada por responsable | Resultado acreditado | Límite |
|---|---|---|---|
| DOM-E66 | Terminal date -u 17/12 22:05:16 UTC y dig DS/NS a/b.gtld-servers.net, 1.1.1.1 y 8.8.8.8 | 24 h 11 min 42 s desde DOM-E64; 4/4 NOERROR sin DS; padre NS launch1/launch2.spaceship.net TTL 172800; recursivos NS TTL 1800; autoridad DS padre SOA TTL 900 y recursivos NSEC3/RRSIG .com | Muestra previa al cambio; no prueba ausencia global ni AD explícito |
| DOM-E67 | Capturas Cloudflare Overview y DNS Records, antes de cambio | FRACXA Free, Full, Pending; josephine/kai asignados; exactamente 2 A apex proxied Auto: 54.149.79.189 y 34.216.117.25; sin www ni MX en zona importada | No prueba registros fuera de zona ni activación; no copiar IDs de cuenta ni capturas al repo |
| DOM-E68 | Capturas Spaceship de valores introducidos y guardado exitoso | Responsable sustituyó launch1/launch2 por josephine.ns.cloudflare.com y kai.ns.cloudflare.com; aviso “Nameservers actualizados para fracxa.com”; panel personalizados | Guardado no equivale a delegación efectiva; riesgo explicado, sin declaración textual separada; no revalidación de interruptor DNSSEC |
| DOM-E69 | Terminal date -u 17/12 22:17:21 UTC y dig NS/DS a/b.gtld-servers.net | 2/2 NS NOERROR, AUTHORITY 2, josephine/kai TTL 172800; 2/2 DS NOERROR aa ANSWER 0, SOA .com TTL 900; seriales 1797545819 y 1797545804 | Sin postcontrol recursivo ni prueba global; referencia inicio TTL NS 48 h; no publicar DS antes 19/12 22:17:21 UTC y revalidación/autorización |
| DOM-E70 | Captura Cloudflare Overview posterior a cambio | Aviso azul de comprobación en curso; Pending, Free, Full, No Workers connected | Active, asociación y HTTPS no acreditados; no tiempo garantizado |

Capturas originales y salida íntegra aportadas en conversación por el responsable; no se adjuntan originales al repositorio público. Revisión de sus contenidos y extracción sanitizada, no verificación independiente del DNS o panel. [Plan maestro](../../WEB-009-DOMAIN-HOSTING.md#cp-web-059--delegación-confirmada-y-activación-pendiente-2026-12-17) y [checkpoint](../../CHECKPOINTS.md#cp-web-059--delegación-confirmada-y-activación-pendiente-2026-12-17).

## CP-WEB-060 — Publicación intermedia y HTTPS (17/12/2026)

| ID | Fuente aportada por responsable | Resultado acreditado | Límite |
|---|---|---|---|
| DOM-E71 | Captura Overview Cloudflare postactivación | Your domain is now protected by Cloudflare; Free, Full, registrador Spaceship | Active observado, no propagación global ni DNSSEC |
| DOM-E72 | Capturas Worker Overview/Domains y conexión | fracxa-production, 9024b707 y 73ca33d6 Ready; www.fracxa.com Production conectado; URL técnica ON, Preview URL OFF | Sin nuevo despliegue reportado; no confirma % tráfico actual ni permisos de API |
| DOM-E73 | Captura portada/incógnito, declaración de acceso y curl HEAD 22:34:13–33 UTC | www HTTP 200, HTTPS 200; apex HTTP 200 compatible con parking, HTTPS timeout 20 s | Host exacto de captura no inequívoco; causa timeout no confirmada; QA funcional/robots pendientes |
| DOM-E74 | Capturas regla 302 y curl 22:59:48 UTC | Single Redirect habilitada 1/10, apex HTTP/HTTPS 302 a www HTTPS y ruta/query preservadas | Aviso proxy “http” no bloqueante en prueba, no prueba existencia de ruta destino |
| DOM-E75 | Capturas DNS antes/después | Sustitución A 54.149.79.189 por 192.0.2.0 y retirada A 34.216.117.25; dos filas visibles: apex A Proxied Auto y www Worker Proxied Auto | Contador 3/200 no actualizado; no MX; validar efectivo por QA, no agregar registros por rutina |
| DOM-E76 | Capturas SSL/TLS Overview y Edge Certificates | Full automático; Universal y Advanced Managed Active, Backup Issued; TLS 1.3 y Automatic HTTPS Rewrites ON | Sin auditoría de facturación; mínimo TLS 1.0, HSTS no habilitado, no modificación |
| DOM-E77 | Captura Always Use HTTPS | ON; cambio confirmado por panel | Validación efectiva DOM-E79 |
| DOM-E78 | Captura edición Single Redirect y resultado terminal posterior | FRACXA - Root to WWW, http*://fracxa.com/* → https://www.fracxa.com/${2}, 301, preserve query, First | Guardado acreditado por 301 efectivo; no inferir otros redirects |
| DOM-E79 | Curl final 23:11:50–51 UTC, HEAD y GET -L sin -k | 3 variantes 301 a www HTTPS; www HTTPS 200; apex /proyectos?test=1 301 conserva ruta/query; GET final 200, URL canónica, 1 salto, SSL 0 | Conexión del responsable; no propagación global, QA funcional/indexación/aceptación formal pendientes |

No se incorporan originales, IDs de cuenta, cabeceras de telemetría ni secretos. [Plan v1.19](../../WEB-009-DOMAIN-HOSTING.md#cp-web-060--publicación-intermedia-y-validación-https-2026-12-17) y [checkpoint](../../CHECKPOINTS.md#cp-web-060--publicación-intermedia-y-validación-https-2026-12-17).

## CP-WEB-061 — Verificación Meta (17/12/2026)

| ID | Fuente aportada por responsable | Resultado acreditado | Límite |
|---|---|---|---|
| DOM-E80 | Capturas Información del negocio/Centro de seguridad | URL canónica registrada; empresa Sin verificar; proceso WhatsApp Business iniciado 15/12, Envío pendiente | No verificación legal ni cambio datos compartidos |
| DOM-E81 | Capturas método dominio y Subir documentos; declaración responsable | Documento legal exigido; acta constitutiva en trámite, flujo detenido | Sin documentos enviados; no acreditar constitución ni inferir figura jurídica |
| DOM-E82 | Capturas Dominios/alta activo | fracxa.com añadido al portafolio; método TXT seleccionado | Alta no equivale a verificación; sin conexión activos |
| DOM-E83 | Capturas Cloudflare y terminal dig @1.1.1.1 / @8.8.8.8 fracxa.com TXT +short | TXT apex DNS only Auto, ambos recursivos devuelven valor esperado; tres filas DNS visibles, A/Worker preservados | Sin consulta independiente ni propagación universal; valor completo omitido |
| DOM-E84 | Captura final Meta | Etiqueta verde Verificado, PASS control dominio | No verificación jurídica, Cloud API ni resolución Kapso |

Sesión 17/12/2026; terminal sin timestamp explícito. Sin originales, IDs ni datos personales incorporados. [Plan v1.20](../../WEB-009-DOMAIN-HOSTING.md#cp-web-061--verificación-del-dominio-corporativo-ante-meta-2026-12-17) y [checkpoint](../../CHECKPOINTS.md#cp-web-061--verificación-del-dominio-corporativo-ante-meta-2026-12-17).
