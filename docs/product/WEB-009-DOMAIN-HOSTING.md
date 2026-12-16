# WEB-009 — Dominio corporativo e infraestructura web

**Plan maestro:** v1.13 | 2026-12-16 | CP-WEB-056 | DEC-WEB-021 / DEC-WEB-022 / DEC-WEB-023
**Estado:** IN_PROGRESS — A DONE CP-WEB-049; B IN_PROGRESS, controles técnicos de ensayo y Editor PASS CP-WEB-056, custodia remota PASS CP-WEB-054; copia local persistente pendiente; cierre Editor confirmado por responsable. D DONE para el ensayo sin captación — ensayo remoto y retorno/restauración PASS reportados, aceptación visual confirmada. C/E/F/G PROPOSED; candidato productivo distinto, DNS y publicación no autorizados.
**Rama canónica:** agent/initial-mvp. **Baseline de revisión:** 385e744d8f529522556a7208b6e929e21869cb87. Último despliegue acreditado: 4c4bf2a, Actions 49428986501, CP-WEB-042.
**Fuentes de control:** [workflow](WORKFLOW.md), [backlog](BACKLOG.md), [checkpoint](CHECKPOINTS.md#cp-web-056--ensayo-remoto-y-recuperación-verificados-2026-12-16), [DEC-WEB-021](../decision-log.md#dec-web-021--dominio-corporativo-y-organización-web-009-2026-12-15), [DEC-WEB-022](../decision-log.md#dec-web-022--infraestructura-estática-y-publicación-controlada-con-codex-2026-12-15), [DEC-WEB-023](../decision-log.md#dec-web-023--preview-pública-de-ensayo-sin-captación-2026-12-15).

## 01. Contexto y alcance

El responsable confirmó el 15/12/2026 la aprobación familiar del nombre FRACXA y la adquisición de fracxa.com en Spaceship. Aprobó la estructura WEB-009 y pidió iniciar exclusivamente documentación para persistencia y continuidad. La autorización inicial era documental; DEC-WEB-022 aprueba posteriormente Cloudflare como arquitectura objetivo, no autoriza nuevos cargos, DNS, permisos, despliegue o captación adicional.

Objetivo: dirección corporativa propia, independiente del equipo local, conservar GitHub/Codex como fuente de código, preparar infraestructura estática segura y recuperable y entregar la base a WEB-016 (SEO). Mantener el portal público actual mientras se valida un destino alternativo. Separar la identidad digital de la constitución legal y del laboratorio personal. No crear un repositorio nuevo ni renombrar el existente.

La tarea WEB-009 preexiste en P3 y depende de WEB-003 y WEB-008. DEC-WEB-021 autoriza anticipar únicamente adquisición ya reportada, inventario y planificación documental, no dispensar WEB-008 ni gates comerciales. Una activación intermedia del portal vigente requerirá autorización y gate explícito, sin declarar Production v1.0.

## 02. Adquisición y registro económico

| Campo | Evidencia / estado al 15/12/2026 |
|---|---|
| Dominio / registrador | fracxa.com / Spaceship; recibo y administrador de dominios corroborados |
| Compra | 2026-12-15; 1 año |
| Precio antes de descuento | USD 10.58 |
| Promoción / ahorro | COM67 / USD 6.78 |
| Costo final | USD 3.80, acreditado por recibo (p. 1); no verificación bancaria independiente |
| Vencimiento | 2027-12-15 según panel |
| Renovación automática | ON según compra y administrador de dominios |
| Renovación anunciada | USD 10.88/año según detalle del panel; reemplaza estimación USD 10.68 más cuotas. Diferencia USD 0.20 compatible con cuota ICANN, sin desglose explícito; no tarifa garantizada |
| Privacidad | Incluida y seleccionada Privado según panel; RDAP público contrastado mediante captura ICANN (CP-WEB-049) |
| Productos conectados | 0 según panel; recibo solo contiene registro de dominio |
| Titularidad | Contacto individual configurado en roles registrante, administrativo, técnico y facturación; no acredita titularidad de sociedad; contacto verificado según soporte CP-WEB-049 |
| Aprobación | Responsable reportó visto bueno de su hermano; documentación aprobada |

Fuentes: recibo/factura Spaceship del 15/12/2026, p. 1 (costo, periodo, promoción); p. 2 indica gestión en Domain List; capturas poscompra, administrador de dominios y detalle de renovación. Evidencias aportadas por responsable, revisadas en conversación, sin acceso directo al panel; consulta RDAP aportada posteriormente en CP-WEB-049. No guardar originales, identificadores de pedido, datos de contacto ni financieros en Git público. Custodia privada del original confirmada por el responsable en CP-WEB-049; no auditada.

Ofertas poscompra de Spacemail, Alf Website, hosting y EasyWP son pruebas con cargos posteriores; no contratar ni activar Unbox. Correo corporativo diferido; ningún gasto adicional autorizado.

## 03. Gobernanza y custodia

**Actualización CP-WEB-045 (15/12/2026):** el responsable habilitó autenticación de dos factores mediante aplicación; el panel posterior confirma su activación. Se identificaron opciones de recuperación y el responsable confirmó custodia privada de material de recuperación fuera de Git. No se ha probado un nuevo inicio de sesión ni un flujo de recuperación; no se accedió al almacén privado. Completar revisión privada de recuperación y rotación de material de respaldo cuando corresponda antes de cambios críticos. Mantener acceso vigente mientras se comprueba recuperación; no forzar cierre de sesión, no exportar secretos. No publicar detalles de métodos de recuperación, credenciales, códigos, capturas sensibles ni ubicación exacta de almacenamiento.

La revisión del correo autorizado del responsable encontró tres comunicaciones de Spaceship: verificación de cuenta de usuario, bienvenida y confirmación de compra. No se encontró solicitud específica de verificación del contacto registrante de fracxa.com; ausencia de correo no acredita verificación del contacto. La cuenta de usuario y el registrante son controles distintos. Estos pendientes históricos se resuelven para los controles acordados en CP-WEB-049; véase actualización de gobernanza. No iniciar transferencia ni cambiar datos de contacto para comprobar su estado.

**Hallazgo histórico CP-WEB-044:** un contacto individual figura en los cuatro roles; privacidad WHOIS seleccionada como Privado. La pantalla no muestra validación del correo. La sección Transferencia ofrece cambio de registrador y cambio de propiedad pero no muestra bloqueo; no abrir flujos de transferencia ni solicitar código para diagnosticar. Pendientes al corte CP-WEB-044: verificación, bloqueo, MFA/recuperación, responsables y custodia; véase actualización CP-WEB-045. No publicar identidad ni datos de contacto. No cambiar titularidad por inferencia.

Definir responsable de registro y renovación, contacto de recuperación, segundo responsable autorizado, titularidad apropiada según situación jurídica y mecanismo de continuidad ante pérdida de acceso. Registrar evidencia privada con ubicación recuperable y resumen sanitizado. Verificar acceso, vencimiento, contacto de verificación, bloqueo de transferencia y recuperación por lectura; el responsable ya activó 2FA en CP-WEB-045, sin que ello autorice otras modificaciones. No compartir contraseñas; acceso individual de mínimo privilegio. No cambiar titular, cuenta, correo, nameservers ni renovación sin autorización y análisis de reversibilidad. Separar cuenta/proyecto empresarial del laboratorio de IA; no conectar túneles, servidores o secretos personales. Aplicar [clasificación](../company-memory/DATA_CLASSIFICATION.md) y [puente de memoria](../company-memory/PRIVATE_MEMORY_BRIDGE.md); no leer datos personales innecesarios.

**Actualización CP-WEB-049:** consulta ICANN/RDAP aportada por responsable confirma clientTransferProhibited, NS concordantes, fechas y privacidad. Soporte humano confirmó contacto verificado y ninguna acción adicional. El responsable confirma expresamente custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al respaldo de recuperación. Controles administrativos acordados A DONE; no se inspeccionó el almacén ni se ensayó inicio de sesión o recuperación completa. No se ha designado segundo responsable; revisar continuidad y recuperación operativa antes de cambios críticos y en G, sin presumir titularidad de sociedad. No se cambió configuración.

## 04. AS-IS — infraestructura vigente

- Lenovo + Codex: desarrollo local, no dependencia de disponibilidad para el portal publicado.
- GitHub público: React/TypeScript/Vite/CSS, rama agent/initial-mvp, workflow .github/workflows/deploy.yml, dist estático. Base Vite relativa (./).
- GitHub Pages: https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/ ; CP-WEB-042 y WEB-040 DONE, [despliegue acreditado](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/49428986501).
- Google Forms principal; Google Sheets/Apps Script/Gmail externos, aviso integral v1.1 y WhatsApp Business nativo secundario. No backend propio ni CRM. WEB-012/013 generales no cerrados.
- Kapso WEB-019 BLOCKED y G1 NO-GO; preservar incidentes y soporte sin mezclar con dominio. Worker sandbox aislado, no reutilizar como hosting.

## 05. TO-BE — arquitectura objetivo aprobada (DEC-WEB-022)

Spaceship conserva registro y renovación. Cloudflare DNS Free y Workers Static Assets Free seleccionados para destino, sujetos a preflight y gates. GitHub Actions compila artefacto dist; Codex ejecutará preparación, validación y publicación controlada bajo aprobación explícita del responsable. Workers Builds diferido. Propuesta www.fracxa.com canónico y apex redirigido, confirmar en F. Sin dependencia de Lenovo en producción. Sin backend, DB, correo, CRM, túnel, chatbot ni nuevos datos reales en WEB-009. GitHub Pages se conserva durante transición sujeto a política de uso, no destino comercial definitivo.

## 06. Evaluación de proveedores y presupuesto

[Evaluación WEB-009-B y estrategia Codex](references/web-009/WEB-009-B-HOSTING-PUBLICATION.md): matriz comparativa Workers Static Assets, Pages, Netlify, Vercel y GitHub Pages; fuentes oficiales, condiciones, controles de publicación, permisos, retención y requisitos de interactividad futura. Workers Static Assets elegido por distribución de assets, compatibilidad con React/Vite y reutilización del build actual. Objetivo USD 0/mes adicionales para DNS/hosting/TLS; USD 10.88 renovación anunciada del dominio, sin garantía de tarifa. CP-WEB-048 acredita cuenta diferenciada, plan Free, perfil verificado, 2FA y custodia privada declarada; quedan inventario específico, permisos efectivos de ejecución y condiciones al momento de actuar. Tamaño de artefacto sintético favorable según Codex en CP-WEB-047; B selección documental aprobada y preflight técnico favorable condicionado; no confundir con DONE ni con autorización de ejecución.

## 07. Estrategia DNS — inventario inicial y contraste externo

| Elemento | Baseline observado en panel Spaceship |
|---|---|
| Nameservers | launch1.spaceship.net; launch2.spaceship.net |
| Estado de propagación | ONLINE (estado reportado por Spaceship, no prueba de resolución web) |
| Registros personalizados | 0; grupo predeterminado vacío; A/AAAA/CNAME/MX/TXT/CAA personalizados no visibles |
| DNSSEC / DS | Activo según panel; DS gestionado automáticamente por Spaceship, no editable directamente; consultas externas coincidentes |
| Redirecciones, registros gestionados/implícitos, NS personales | No inspeccionados; no inferir ausencia de todo registro autoritativo (SOA/NS) |
| Resolución externa / RDAP | NS y DS: PASS en consultas aportadas por responsable; RDAP contrastado por captura ICANN CP-WEB-049; HTTP/TLS, demás RR y validación criptográfica local NOT_RUN |

No modificar registros ni pulsar Cambiar. DNSSEC y DS inspeccionados; conservarlos. No activar ni desactivar DNSSEC como prueba.

### Baseline DNSSEC (CP-WEB-045)

Registro DS público (sin material de clave privada), transcrito del panel y corroborado por dos resolvers:

```text
36910 13 2 22ACB90FA6095B898D960E08C070C49C6366F1150A8109A2DCB4FEAC32B97162
```

Key tag 36910; algoritmo 13 ECDSA/SHA-256; digest type 2 SHA-256. La interfaz indica que el DS se mantiene activo mientras el dominio use Spaceship DNS y DNSSEC esté habilitado.

### Consultas externas de solo lectura (ejecutadas por responsable, 15/12/2026)

```bash
command -v dig
dig -r @1.1.1.1 fracxa.com. NS +noall +comments +answer
dig -r @1.1.1.1 fracxa.com. DS +noall +comments +answer
dig -r @8.8.8.8 fracxa.com. DS +noall +comments +answer
```

| Consulta | Resultado | TTL observado (s) |
|---|---|---:|
| Disponibilidad de dig | /usr/bin/dig | — |
| NS Cloudflare 1.1.1.1 | NOERROR; AD; launch1.spaceship.net y launch2.spaceship.net | 1800 |
| DS Cloudflare 1.1.1.1 | NOERROR; AD; DS coincidente | 86400 |
| DS Google 8.8.8.8 | NOERROR; AD; DS coincidente | 21600 |

AD indica validación reportada por cada resolver; no equivale a validación criptográfica local independiente. TTL observados son de respuestas recursivas; pueden variar por caché o políticas del resolver. No deducir que 6 h bastan para una transición. Antes de delegar DNS, verificar DS y TTL autoritativo en zona padre .com, requisitos de migración vigentes y retirada/expiración del DS anterior si el procedimiento seleccionado lo requiere; comprobar ausencia o compatibilidad del DS antes de cambiar NS, y restablecer DNSSEC en destino con verificación posterior. No fijar ventana de cambio hasta verificar condiciones reales. No afirmar que se probó HTTP, TLS, RDAP, DNSKEY o todos los registros. Las consultas no alteran servicios ni configuración; no se instalaron paquetes ni se usó sudo.

Inventariar nameservers actuales, zona, A/AAAA/CNAME, MX/TXT, CAA, DNSSEC/DS, TTL y servicios existentes; guardar snapshot privado sanitizado y plan de rollback. Verificar que la zona corresponda exclusivamente a fracxa.com. Documentar requisitos oficiales del alojamiento elegido y valores exactos devueltos por proveedor, nunca inventar IPs. Si se delega DNS a Cloudflare, validar previamente consistencia DNSSEC/DS y registros; no eliminar registros de correo ni cambiar otros dominios. Activar en ventana autorizada con responsables y observación de propagación. Confirmar resolución autoritativa y desde resolvers independientes, HTTPS válido, redirecciones sin bucles y no exposición de origen/servicios privados. No se modificó DNS en CP-WEB-043, CP-WEB-044 ni CP-WEB-045.

## 08. Hosting y build — control crítico

CP-WEB-047: [informe de Codex y revisión](references/web-009/WEB-009-B-PREFLIGHT-CODEX.md). Build sintético PASS reportado, 14 archivos y 4,079,623 bytes, mayor 1,402,089 bytes; versiones lockfile y guardas corroboradas por inspección de código. No declarar candidato real aceptado. Verificar prefijo/texto íntegro del aviso v1.1, identidad Forms y bandera de captura, destino WhatsApp (presente incluso en build sintético), rutas por fragmento y 404 real. No utilizar workflow Pages para ensayo aislado. Hash sintético no representa el candidato final.

Inspección de vite.config.ts y .github/workflows/deploy.yml en baseline: build productivo incorpora FRACXA_PAGES_REQUIRED, FRACXA_PAGES_NOTICE, FRACXA_PAGES_FORM y FRACXA_PAGES_CAPTURE; valida aviso y enlace oficial de encuestado. El workflow usa Node 22, npm ci, npm run check y publica dist. Vite base './'. Un build nuevo sin equivalencia podría ocultar captación/aviso o alterar contenido. Inventariar configuración sin leer ni exportar valores privados; usar configuración autorizada de entorno, no copiar valores de secretos a Git, logs o PR. El aviso y enlace incorporados al bundle son datos públicos autorizados; nunca incluir credenciales reales en frontend. Reproducir guardas de publicación, comparar artefactos y probar enlaces. Evaluar si reutilizar build Actions y desplegar dist en lugar de duplicar configuración en otro proveedor. No modificar workflow, variables, secretos ni vite.config.ts todavía.

## 09. Entornos y entrega

Aplicar la estrategia de publicación controlada aprobada en DEC-WEB-022 y detallada en [evaluación WEB-009-B](references/web-009/WEB-009-B-HOSTING-PUBLICATION.md). Codex prepara plan y rama, build verificable, manifest/hash, preview aislada, QA y liga accesible; aprobación explícita de candidato antes de producción. Mantener separados preview sintética y artefacto final aprobado; no ejecutar deploy productivo para obtener preview. Automatización posterior mediante workflow separado y gate de aprobación comprobado, no push automático. No modificar workflow actual en este checkpoint.

Local: Codex, rama agent/web-009-<tema>, dev/preview con URL accesible desde equipo del responsable y comando de reinicio; datos sintéticos. Preview remoto: separado, acceso restringido si contiene datos no públicos, sin indexación, sin flujos reales nuevos. Producción: solo artefacto aprobado y commit identificable. Entregar capturas escritorio/tablet/móvil y liga real validada; no dar por completado si usuario no puede abrir preview. No mover rama canónica ni desactivar Pages sin decisión. Mantener frontend y canales aprobados idénticos durante migración.

## 10. Seguridad y privacidad

Checklist previo: titularidad, MFA y recuperación; permisos mínimos, separación personal/corporativa; revisar política de datos del proveedor y ubicación/retención de logs; certificados y redirecciones; no rastreo adicional; revisión de aviso de privacidad y URL si cambia el tratamiento; backups/snapshot DNS y build; límites y costos. No añadir secretos al bundle. No alterar Meta, Kapso, WhatsApp nativo, Google Forms, Apps Script ni canales comerciales. Aplicar DEC-WEB-018: costo, riesgo, requisito, reversión comprobada y autorización antes de cambio crítico.

## 11. SEO y enlace a WEB-016

Tras hostname definitivo aprobado: canonical, title/description, Open Graph, favicon, sitemap, robots, datos estructurados veraces, Search Console (verificación DNS solo autorizada), inspección de URL y solicitud de indexación. Evitar duplicidad entre GitHub Pages y dominio definitivo; elegir canonical y estrategia de redirección según proveedor sin destruir contingencia. Previews fuera de índice. Indexación y ranking no garantizados. No activar analytics, cookies, nuevos rastreadores ni prometer posición. WEB-016 y WEB-017 mantienen dependencias y gates.

## 12. Plan operativo y criterios de aceptación

| Paquete | Estado al corte | Entregable y gate |
|---|---|---|
| WEB-009-A Adquisición/gobernanza | DONE — controles administrativos acordados CP-WEB-049 | Compra, NS/DS, RDAP, privacidad, bloqueo, contacto verificado por soporte, 2FA, custodia recibo y acceso al respaldo declarados, responsable administrativo confirmado; continuidad secundaria y recuperación operativa no ensayadas |
| WEB-009-B Evaluación | IN_PROGRESS — controles técnicos de ensayo PASS | CP-WEB-052 fixture aceptado; CP-WEB-054 custodia remota PASS; CP-WEB-055 creación y revocación Admin; CP-WEB-056 Editor individual lectura/escritura y recuperación PASS; copia local persistente pendiente; cierre Editor confirmado por responsable; candidato final en E |
| WEB-009-C DNS | PROPOSED | Snapshot y plan aprobado; cambios únicamente autorizados; resolución/HTTPS según secuencia acordada |
| WEB-009-D Hosting/preview | DONE — alcance de ensayo sin captación | Versión de ensayo activa 100%, QA remoto, HTTPS, integridad, noindex, 404, CTA inertes y retorno/restauración PASS reportados CP-WEB-056; aceptación visual confirmada DOM-E49; preservar Pages |
| WEB-009-E Validación | PROPOSED | npm run check, git diff --check, QA 390/820/1440, navegación, imágenes, menú, contraste, aviso v1.1, enlaces Forms y WhatsApp, errores 404, assets, TLS y recuperación; no enviar formularios/mensajes reales sin autorización |
| WEB-009-F Activación | PROPOSED | Gate explícito: WEB-008 o excepción autorizada, B-E PASS, privacidad/alcance comercial sin ampliación, rollback probado, autorización de hostname y publicación; smoke test externo y evidencia |
| WEB-009-G Operación | PROPOSED | Renovación, responsables, controles y manual de recuperación; handoff WEB-016, decisiones de correo pendientes |

Orden operativo propuesto al corte: A (controles acordados cerrados) + B (completar preflight) → D (preview aislada con build equivalente) + E (QA previo en preview) → C (preparar zona, comprobar DNSSEC/DS, aprobar y ejecutar delegación si procede) → F (asociación del dominio, TLS, QA final y autorización de publicación) → G (operación y entrega SEO). La selección B está aprobada y el diagnóstico técnico de Codex es favorable condicionado; completar pendientes específicos de cuenta B, sin autorizar ejecución; C puede planearse en paralelo sin cambios efectivos; E se completa también tras vincular el dominio. Si el proveedor exige otra secuencia técnica, documentarla y obtener autorización antes de ejecutarla; no cortar servicio por seguir el orden literal. P3 no se cierra automáticamente. WEB-009 DONE únicamente tras evidencia de sus criterios originales (incluido correo/datos comerciales o aplazamiento explícito), no por haber comprado dominio. Si se autoriza publicación intermedia, mantener etiqueta Preview/alcance vigente y gates de Production v1.0.

### Continuidad operativa y mínima intervención (actualización CP-WEB-056, 2026-12-16)

- Fuente rectora vigente: WEB-009 v1.13 y CP-WEB-056. Los handoffs de preparación, compilación y custodia son históricos para esas etapas; no reejecutarlos por defecto. Artefacto aceptado y custodia remota comprobada según informe Codex; GitHub privado confirmado. Copia local persistente pendiente de ruta autorizada; mantener original y no repetir respaldo remoto salvo necesidad real.
- Creación neutra CP-WEB-055 y acceso Editor CP-WEB-056 acreditados. No repetirlos. Token Admin revocado; token Editor temporal eliminado según responsable (DOM-E50); no ampliar permisos, no usar credenciales del laboratorio.
- B/D: ensayo desplegado y recuperación verificada según Codex CP-WEB-056; versión de ensayo restaurada por ID al 100% del tráfico. D DONE para el ensayo sin captación tras aceptación visual. B conserva pendiente copia local; cierre Editor confirmado por responsable; no confundir respaldo remoto acreditado con copia local.
- Ensayo remoto realizado CP-WEB-056; no repetirlo salvo cambio o fallo relevante. Para migración intermedia, candidato distinto, aviso v1.1 y canales aprobados, WEB-008 DONE o excepción expresa, gates y autorización DNS/hostname/publicación. Snapshot DNS/DS y reversión antes de cambios DNS; no ensayar recuperación sobre producción sin permiso.
- Mantener Pages CP-WEB-042, cuenta/laboratorio y WEB-019 intactos. Sin nuevas plataformas, protocolos, workflows o servicios por defecto. No utilizar la cuota de Codex para documentación que puede consolidar ChatGPT. No iniciar operaciones críticas si la cuota no permite llegar a una parada segura. Un informe por hito real y un checkpoint consolidado posterior; no abrir checkpoints ni incrementar la versión del plan por instrucciones, lecturas o microacciones sin cambio sustantivo de estado. Esta revisión aclara ejecución, no modifica gates ni concede autorizaciones.

#### Ruta de reanudación — CP-WEB-056

1. **B: controles de ensayo acreditados.** Editor limitado lectura/escritura PASS; token Admin revocado. Credencial Editor eliminada según responsable (DOM-E50); no generar otra por rutina. Conservar copia local persistente cuando el responsable autorice ruta; custodia remota acreditada. No repetir autenticación ni ampliar permisos.
2. **D: ensayo aceptado.** El responsable confirmó apariencia conforme al diseño previamente publicado en GitHub Pages. Ensayo remoto, QA, retorno y restauración PASS según Codex. No asociar dominio al ensayo ni habilitar captación. No repetir pruebas acreditadas salvo fallo observado.
3. **E: candidato para migración intermedia.** Antes de tratar una fecha como lanzamiento, decidir con responsable si se busca trasladar únicamente el portal existente CP-WEB-042, con alcance comercial ya aprobado, o completar WEB-008 y Production v1.0. Para la primera opción, solicitar excepción expresa WEB-008 y gate de publicación intermedia; revisar los controles de contenido y privacidad aplicables, sin cerrar WEB-005/006/007/008/012/013/016/017 por inferencia. Preparar candidato distinto del ensayo, preservando aviso v1.1, Forms y WhatsApp nativo según autorizaciones existentes; comprobar destinos y funcionamiento sin envíos reales no autorizados, sin introducir nuevas funcionalidades. Recuperar/reutilizar build equivalente autorizado cuando sea posible, o generar y validar el candidato con guardas vigentes. Confirmar artefacto y aceptación, recurso de destino separado del ensayo y permisos necesarios antes de cualquier creación o despliegue de producción. No usar el fixture de ensayo como candidato productivo.
4. **C/F: dominio.** Solo tras gates aplicables y autorización expresa, preparar zona y verificar DNS/DS/TTL, procedimiento de cambio y reversión; confirmar `www.fracxa.com` y redirección apex, TLS y publicación. Codex ejecuta con permisos adecuados a cada acto, sin tocar laboratorio ni ampliar privilegios por comodidad. Conservar Pages como contingencia y comprobar portal externo tras cambio. No confundir retorno de versión con reversión DNS; esperar verificaciones de propagación si procede.
5. **G / alcance posterior.** Cerrar únicamente hitos acreditados. Correo corporativo, SEO y demás controles de Production v1.0 continúan pendientes o se aplazan explícitamente según corresponda; CRM, chatbot, automatización y WEB-019 no se incluyen en la migración inmediata. No declarar Production v1.0 ni WEB-009 DONE por la mera disponibilidad del dominio.

Objetivo inmediato: decisión de alcance del siguiente candidato; cierre Editor confirmado; aceptación visual del ensayo confirmada. Cuota reportada al cierre 63% cinco horas / 61% semanal, transitoria. Preparar candidato solo tras autorización aplicable; documentar resultados reales sin microcheckpoints. No prometer fecha de Production v1.0 ni inferir aprobación de migración intermedia.

## 13. Rollback y criterios de parada

Antes de cualquier cambio: exportar/snapshot DNS y configuración autorizada, versión de código y build anterior recuperables, identificar responsable y tiempo esperado de recuperación, verificar mecanismo de reversión oficial. Si falla resolución, TLS, aviso, contacto, integridad de contenido, build o acceso: detener activación, no hacer cambios financieros o de activos por ensayo/error, restaurar configuración previa según procedimiento aprobado y mantener URL GitHub Pages. Propagación y cachés impiden garantizar reversión instantánea. No declarar rollback probado hasta ejercicio controlado y evidencia; no ensayar sobre producción sin permiso.

## 14. Operación y mantenimiento

Calendario de renovación basado en vencimiento real, aviso previo a responsable y respaldo autorizado, revisión de precios/medio de pago sin publicar datos financieros. Registrar cambios DNS, accesos, versiones, incidencias y recuperación. Mantener documentación en este archivo, estados en BACKLOG y decisiones/checkpoints globales. Correo corporativo pendiente de necesidad, costo y autorización; no activar ni comprar buzones. No crear automatizaciones ni recordatorios externos en este checkpoint.

## 15. Historial, evidencias y handoff

| Fecha | Registro | Resultado |
|---|---|---|
| 2026-12-14 | CP-WEB-042 | WEB-040 aprobado y publicado; baseline preservada |
| 2026-12-15 | CP-WEB-043 / DEC-WEB-021 | Organización aprobada, dominio adquirido según responsable, plan maestro v1.0; solo Markdown |
| 2026-12-15 | CP-WEB-044 | Compra acreditada, inventario parcial Spaceship y ruta segura; plan maestro v1.1 |
| 2026-12-15 | CP-WEB-045 | DNSSEC/DS y NS contrastados, seguridad reforzada por responsable, custodia de respaldo reportada; plan maestro v1.2 |
| 2026-12-15 | CP-WEB-046 / DEC-WEB-022 | Arquitectura y estrategia de publicación aprobadas; requisito futuro de herramientas interactivas; plan maestro v1.3 |
| 2026-12-15 | CP-WEB-047 | Preflight técnico Codex favorable condicionado; build sintético reportado, controles A/B pendientes; plan v1.4 |
| 2026-12-15 | CP-WEB-048 | Cuenta Cloudflare FRACXA separada, Free, seguridad y facturación revisadas; plan v1.5 |
| 2026-12-15 | CP-WEB-049 | RDAP, bloqueo, privacidad, verificación de contacto y gobernanza acordada A cerrados; plan v1.6 |
| 2026-12-15 | CP-WEB-050 | Inventarios Cloudflare, condiciones estáticas y handoff preparatorio Codex; plan v1.7 |
| 2026-12-15 | CP-WEB-051 / DEC-WEB-023 | Validación Wrangler local y modalidad sin captación aprobada; plan v1.8 |
| 2026-12-15 | CP-WEB-052 | Fixture sin captación validado y aceptado; custodia privada aprobada, ejecución pendiente; plan v1.9 |
| 2026-12-15 | CP-WEB-053 | Reutilización de repositorio privado para archivo técnico autorizada; carga pendiente; plan v1.10 |
| 2026-12-15 | CP-WEB-054 | Custodia remota PASS; copia local persistente y permisos pendientes; plan v1.11 |
| 2026-12-15 | CP-WEB-055 | Worker neutro PASS reportado; revocación PASS; Editor y fixture remoto pendientes; plan v1.12 |
| 2026-12-16 | CP-WEB-056 | Ensayo remoto/Editor/recuperación PASS reportados; aceptación visual y cierre Editor confirmados; plan v1.13 |

Registro sanitizado en [references/web-009/](references/web-009/README.md). Recibo final y capturas revisados; no anexar originales ni identificadores privados. Custodia del comprobante original y acceso privado al material de recuperación confirmados por responsable CP-WEB-049, no auditados. Selección B aprobada; preflight técnico favorable, remanentes B pendientes.

**Reanudación:** leer AGENTS.md y memoria de producto, comprobar rama/PR y [evidencias CP-WEB-056](references/web-009/README.md). Ensayo remoto y recuperación acreditados según Codex; aceptación visual confirmada DOM-E49; revocación Editor confirmada por responsable DOM-E50, copia local si ruta autorizada. Solicitar decisión de alcance y autorización para candidato distinto; WEB-008 o excepción expresa y controles aplicables. C/F y publicación NO-GO.

**Límites históricos de CP-WEB-043 (superados parcialmente por CP-WEB-044):** playbooks globales locales y terminal Lenovo no accesibles; no se afirma lectura. npm/build/browser y git diff --check local NOT_RUN por alcance documental. No se consultaron paneles Spaceship/Cloudflare, DNS, banco o soporte, ni se verificó comprobante. Las validaciones remotas del diff y persistencia se registran en PR/commit; no afirmar aprobación técnica. No cambia WEB-019 ni actualiza sus incidencias.

## 16. Fuentes oficiales y control previo de migración (CP-WEB-044)

Consultadas el 15/12/2026, no equivalen a selección ni ejecución:

- [Spaceship: nameservers de terceros](https://www.spaceship.com/es/knowledgebase/connect-domain-custom-nameservers/) (actualizado 21/01/2026): registros anteriores permanecen inactivos al delegar; conexiones existentes pueden terminar; transición hasta 48 h según guía. Volver a NS originales reactiva registros anteriores, pero no garantiza restauración instantánea ni recupera conexiones de productos automáticamente.
- [Cloudflare: zona primaria y nameservers](https://developers.cloudflare.com/dns/zone-setups/full-setup/setup/) (16/11/2026): revisar zona destino y registros (escaneo no exhaustivo), gestionar DNSSEC/DS según procedimiento oficial antes de cambiar delegación. Revalidar instrucción vigente y estado real; no modificar DNSSEC sin autorización.
- [Cloudflare Pages: custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/) (28/11/2026): apex requiere zona en cuenta Cloudflare del proyecto y nameservers correspondientes; para subdominio puede usarse CNAME externo, previa asociación en Pages. No crear CNAME anticipado sin asociación; no inventar destino.
- [Cloudflare Pages: Git integration](https://developers.cloudflare.com/pages/get-started/git-integration/) (30/11/2026): recomienda Workers Builds para nuevas apps conectadas a Git; Pages permite integración Git, pero no cambiar posteriormente el tipo de proyecto Git a Direct Upload. Evaluar opciones y control de despliegue antes de crear proyecto.

**Puertas de seguridad:** antes de C/D, aprobar proveedor, cuenta separada o segregación, plan y costo, permisos, estrategia de build y reversibilidad. Mantener snapshot original y URL GitHub Pages. Preparar preview accesible y probar equivalencia de Forms, aviso y WhatsApp nativo antes de cambiar DNS; prueba real de envío requiere permiso separado. No vincular repositorio, cambiar nameservers, configurar pago, habilitar DNSSEC, solicitar transferencia ni activar servicios en CP-WEB-044. No registrar secretos. Reversión pendiente de diseño y verificación, no garantizada.

**Límites de CP-WEB-044:** solo evidencias aportadas y fuentes oficiales; no acceso directo a cuentas, consulta DNS externa, prueba de resolución, RDAP o confirmación bancaria. Playbooks globales/terminal local no disponibles; npm/build/browser y git diff --check local NOT_RUN por alcance Markdown. No modificar portal, Meta, Kapso, Forms, laboratorio personal ni estado comercial. Siguiente: completar A y preparar B; no iniciar implementación sin autorización.

## 17. Control CP-WEB-045 — validación y seguridad

Fuentes: capturas de DNSSEC/DS, resultados de terminal aportados por responsable, inspección autorizada de correo (resumen sin enlaces privados), panel de seguridad antes/después y confirmación del responsable sobre custodia privada. Registro sanitizado DOM-E08 a DOM-E12 en [referencias](references/web-009/README.md). Manual de referencia de [dig en Ubuntu](https://manpages.ubuntu.com/manpages/noble/man1/dig.1.html), [DNSSEC de Cloudflare](https://developers.cloudflare.com/dns/dnssec/) y fuentes de sección 16; revalidar requisitos del proveedor antes de ejecutar migración. No se recopilan ni incluyen credenciales ni material de autenticación. La activación 2FA fue realizada por el responsable, no por el agente. No se comprueba la custodia mediante acceso al gestor ni se declara recuperación probada.

**Puerta siguiente:** B por lectura, con matriz de alternativas y recomendación a aprobar. A continúa IN_PROGRESS; no cerrar por inferencia. No se autoriza integrar cuentas, desplegar nuevo servicio ni alterar DNS. Mantener GitHub Pages y canales aprobados. No realizar nuevas pruebas administrativas de riesgo para obtener evidencia.

**Límites CP-WEB-045:** sin acceso directo al registrador ni ejecución propia en Lenovo; resultados externos corresponden a salida aportada por el responsable. Sin consulta autoritativa de .com, RDAP, prueba local de DNSSEC, login nuevo ni recuperación. Custodia de respaldo reportada, no auditada; custodia de recibo aún pendiente. Playbooks globales locales no disponibles. npm/build/browser/git diff --check local NOT_RUN por alcance exclusivamente documental. QA remoto de rutas, consistencia, privacidad y diff previo a integración. Sin cambios externos por el agente salvo lectura de correo autorizada y acciones GitHub documentales.

## 18. CP-WEB-046 — decisión de arquitectura y publicación con Codex

CP-WEB-046 / DEC-WEB-022: arquitectura objetivo aprobada por responsable el 15/12/2026: Spaceship registrador, Cloudflare DNS Free y Workers Static Assets Free, GitHub Actions como compilador y Codex como ejecutor de implementación/publicación controlada; www.fracxa.com canónico propuesto y apex redirigido tras validación. Workers Builds diferido. Herramientas interactivas en navegador como requisito futuro, sin autorizar desarrollo ni tarifas reales. B: selección documental aprobada; preflight de cuenta, permisos, condiciones, artefacto y recuperación pendiente. A IN_PROGRESS; C–G PROPOSED y NO-GO hasta gates. Sin cambios externos, frontend, DNS, gastos o publicación. Mantener último despliegue CP-WEB-042 y alcance comercial existente; WEB-019 fuera de alcance.

Detalle: [evaluación WEB-009-B](references/web-009/WEB-009-B-HOSTING-PUBLICATION.md). Se incorpora capacidad de simulaciones, presupuestos preliminares, calculadoras, visualizaciones y PDF local como requisito futuro. La aprobación de infraestructura no aprueba fórmulas, precios, marca de herramientas ni fecha de lanzamiento; abrir tarea específica y validación técnica/comercial antes de implementar. Mantener lógica confidencial fuera de assets públicos. No incorporar APIs o almacenamiento sin nueva decisión.

**Límites:** revisión documental de repo y fuentes oficiales. Sin acceso a cuenta Cloudflare, playbooks globales ni terminal; tamaño de dist y pruebas build/browser/rollback NOT_RUN. No se crean recursos, permisos, workflows ni cambios DNS. No se cierra A/B operativamente. Próximo paso: preflight y propuesta técnica de Codex sin ejecución crítica hasta autorización expresa.

## 19. CP-WEB-047 — preflight técnico Codex

CP-WEB-047: preflight técnico de Codex favorable condicionado para D (preview aislada), NO-GO operativo hasta autorización específica y cierre de controles A/B; publicación y DNS NO-GO. Snapshot remoto 824b027, npm run check PASS reportado con datos sintéticos, 14 archivos/4,079,623 bytes, mayor 1,402,089 bytes; guardas negativas PASS reportado. Código, lockfile y workflow corroborados por revisión remota; build/hash no reproducidos por agente. Arquitectura DEC-WEB-022 sin cambio; B sigue IN_PROGRESS por cuenta, plan, permisos y segregación pendientes. D–G y C no ejecutados. Herramientas interactivas solo capacidad general futura. Sin nuevos servicios, costos, DNS, código ni publicación; CP-WEB-042 preservado, WEB-019 fuera de alcance.

[Informe y revisión](references/web-009/WEB-009-B-PREFLIGHT-CODEX.md): fuente aportada por responsable, evidencia local no reproducida; versiones y código revisados remotamente. No se recibió TAR, ni se verificó hash de forma independiente. Controles pendientes de A y B antes de autorización D; C/F requieren gates separados. Interactividad futura permanece general, sin nueva tarea. Sin playbooks/terminal accesibles al agente; no se ejecutó build, browser o git diff --check local por el agente. Próxima acción: inspección de cuenta y gobernanza por lectura, no despliegue.

## 20. CP-WEB-048 — segregación, seguridad y plan Free

CP-WEB-048: cuenta Cloudflare FRACXA diferenciada de la cuenta del laboratorio, bajo mismo perfil de usuario; Workers Free y Observability Free activos, USD 0 base, sin suscripción de pago ni método de pago visible en Billing. Perfil verificado, administrador autorizado activo y 2FA TOTP observado; custodia redundante de recuperación declarada por responsable, no auditada. Account home muestra pantalla inicial sin recursos visibles; inventario de dominios y Workers por listas específicas aún no corroborado. B: preflight técnico favorable CP-WEB-047 y controles de cuenta principales acreditados por capturas; confirmar inventario específico, alcance efectivo de permisos de despliegue y condiciones antes de D. A IN_PROGRESS con pendientes de Spaceship. D GO técnico condicionado, NO-GO operativo hasta gates A/B y autorización expresa. C/F y publicación NO-GO. Sin cambios DNS, código, publicación ni nuevos cargos reportados; cuenta separada preparada por responsable, sin creación de recursos por agente. DEC-WEB-022 vigente; laboratorio y sandbox previo sin intervención; WEB-019 fuera de alcance.

### Evidencias de inspección (15/12/2026)

| Control | Resultado y límite |
|---|---|
| Segregación | Cuenta FRACXA con identificador distinto del laboratorio, corroborado por capturas; mismo perfil de usuario. No separación de identidad ni auditoría integral de recursos |
| Plan Workers | Free, Current plan y Active en suscripciones; USD 0 base. Límite mostrado 100,000 solicitudes/día y 10 ms CPU corresponde a ejecución de Workers, no a entrega directa de assets según documentación de B |
| Observability | Free, Current plan; sin activar plan Paid |
| Facturación | Workers Free único producto visible en Subscriptions; sin método de pago registrado en pantalla; consumo facturable e historial de facturas no inspeccionados; no afirmar ausencia absoluta de cargos futuros |
| Identidad y permisos | Correo verificado, un miembro activo visible con Super admin; acceso API Default no prueba existencia de token ni permisos de futura credencial |
| Seguridad | Authentication indica Two-Factor Authentication Active y TOTP configurado; recordatorios de respaldo activos. Inicio mediante proveedor externo vinculado. No se realizaron cambios ni prueba nueva de login/recuperación |
| Custodia | Responsable confirma dos respaldos privados de códigos de Cloudflare; no se accedió a almacenes, no se auditó cifrado o restauración. Mantener fuera de servicios públicos; no incluir ubicaciones, identificadores ni claves en Git |
| Inventario preliminar | Account home muestra onboarding para crear app y añadir dominio, sin recursos visibles. No equivale a inventario completo; contrastar listas Domains y Workers & Pages antes de D |

Fuente: capturas de panel facilitadas por responsable y declaración de custodia; [registro DOM-E16 a DOM-E22](references/web-009/README.md). No incorporar imágenes originales, IDs de cuenta, correo personal, códigos, rutas o datos de pago. El responsable preparó la cuenta FRACXA; el agente no accedió directamente a Cloudflare ni creó cuentas/servicios. No trasladar el sandbox existente, no tocar laboratorio. El perfil de usuario compartido implica riesgo de acceso común pese a segregación de recursos; no cambiar autenticación global sin autorización. No delegar privilegios Super admin a Codex; definir acceso limitado a recurso y verificar alcance antes de ejecutar. No generar token aún.

**Puerta siguiente:** terminar A y verificar las listas específicas y permisos de B por lectura; presentar autorización D separada. No añadir fracxa.com a Cloudflare, no cambiar NS/DS ni crear Worker, token, workflow o plan de pago. Mantener estrategia de preview aislada de DEC-WEB-022 y herramientas interactivas diferidas. Sin nuevas pruebas build/browser/rollback ni git diff --check local por agente; playbooks globales no disponibles, QA remoto de documentación. No declarar preflight operativo cerrado ni DNS/TLS verificados.

## 21. CP-WEB-049 — validación externa y gobernanza del dominio

CP-WEB-049: WEB-009-A DONE para los controles administrativos acordados. Consulta ICANN/RDAP aportada por responsable: fracxa.com, clientTransferProhibited, NS de Spaceship concordantes, registro 15/12/2026 y vencimiento 15/12/2027, privacidad pública corroborada. Soporte humano de Spaceship confirmó el 15/12/2026 que la información de contacto ya está verificada y no requiere acción adicional. Responsable confirmó custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación. No se auditó almacén, no se ensayó recuperación completa ni se designó segundo responsable; continuidad y recuperación operativa deberán revisarse antes de cambios críticos y en G. B IN_PROGRESS: cuenta FRACXA Free segregada y preflight técnico favorable condicionado; inventario específico Domains y Workers & Pages, permisos efectivos y condiciones pendientes. D GO técnico condicionado, NO-GO operativo hasta cierre B, comprobación de gates y autorización expresa; C/F y publicación NO-GO. Sin cambios de infraestructura, DNS, código, costos, permisos ni canales comerciales; CP-WEB-042 y DEC-WEB-022 preservados, WEB-019 fuera de alcance.

[DOM-E23 a DOM-E26](references/web-009/README.md). Revisión de evidencia aportada, no consulta RDAP propia ni acceso directo a panel, soporte o custodia. No se autoriza D, no se modifica DNS ni se ejecuta build, browser o rollback. Próximo: remanentes B y autorización explícita D.

## 22. CP-WEB-050 — inventario Cloudflare y handoff Codex

CP-WEB-050: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Capturas del responsable en cuenta FRACXA: Domains sin zonas visibles, Workers & Pages (Show all) sin proyectos, subdominio fracxa.workers.dev asignado, consumo diario mostrado 0/100000 solicitudes y 0/200000 eventos de observabilidad; Cloudflare Access requiere configuración Zero Trust, no activada. Plan Free y facturación CP-WEB-048 preservados. Documentación oficial consultada 15/12/2026: assets estáticos sin cargo ni límite de solicitudes, 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día Free, no límite de visitas estáticas. Objetivo USD 0 adicionales, condicionado al alcance estático y condiciones efectivas. Propuesta: responsable crea Worker aislado fracxa-preview tras autorización específica; token Editor de Worker individual existente para Codex si disponible, sin permisos globales, DNS o facturación. Creación exige Admin de producto; sin recurso/token creado ni prueba de permisos efectivos. B no cerrado; GO técnico condicionado para D, NO-GO operativo hasta verificar permisos/recuperación aplicable y autorización específica. Handoff Codex exclusivamente preparatorio; no cambios externos, código, workflows, gastos, DNS ni publicación. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados.

[DOM-E27 a DOM-E30](references/web-009/README.md) y [handoff B/D](references/web-009/WEB-009-D-CODEX-HANDOFF.md). Fuentes oficiales de precio, límites y roles consultadas 15/12/2026; no acceso directo a la cuenta ni comprobación de token. No ejecutar D/C/F por este checkpoint. La URL fracxa-preview.fracxa.workers.dev es solo un destino propuesto, no validado ni creado.

## 23. CP-WEB-051 — validación local de Wrangler y modalidad de ensayo

CP-WEB-051 / DEC-WEB-023: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Codex reportó GO técnico local con Wrangler 4.173.1 y Node 22.23.5, clon aislado de 28361af, build/check, HTTP e integridad de 14 recursos, noindex, 404, Chrome y recuperación local PASS. Artefacto sintético anterior: 15 archivos (incluido _headers), 4,079,809 bytes; TAR 4,096,000 bytes, SHA-256 reportado dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03. Solo loopback: WhatsApp real, Forms ficticio, aviso sintético; no apto para Internet. El responsable aprueba preview pública de ensayo con ambos CTA inactivos, preservando apariencia, identificación de ensayo/noindex y sin captación; autoriza adecuación local y nuevo paquete, no creación de Worker/token ni despliegue remoto. Nuevo hash/manifiesto, custodia privada recuperable fuera de /tmp, revisión visual y permisos efectivos pendientes. No se encontró credencial disponible para comprobar acceso. Creación neutra y token individual requieren autorización posterior y comprobación efectiva antes de desplegar; B no cerrado. D GO técnico local, NO-GO remoto; C/F y publicación NO-GO. Sin cambios de infraestructura, código canónico, workflows, DNS, costos ni canales comerciales. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados.

[DOM-E31 a DOM-E34](references/web-009/README.md), [informe local](references/web-009/WEB-009-D-LOCAL-VALIDATION.md), [handoff definitivo](references/web-009/WEB-009-D-FIXTURE-CODEX.md). Paquete anterior no publicable; nueva identidad y prueba focalizada pendientes. Separar autorización de creación/permiso y despliegue. No ejecutar D/C/F por este checkpoint.

## 24. CP-WEB-052 — artefacto de ensayo validado y aceptado

CP-WEB-052: A DONE para controles acordados; B IN_PROGRESS. Codex reporta fixture definitivo sin captación conforme DEC-WEB-023, compilado desde cfa062b en copia aislada con Node 22.23.5 y Wrangler 4.173.1; 6 grupos de pruebas PASS: compilación, ausencia de destinos Forms/WhatsApp incluso variantes codificadas, botones nativos inactivos y cero solicitudes externas/ventanas en pruebas 390/820/1440, navegación y aviso sintético identificado, HTTP/integridad/noindex/noarchive/404, recuperación local. TAR fracxa-CP051-fixture.tar de 4,096,000 bytes; 15 entradas (14 públicas y _headers), 4,079,131 bytes; SHA-256 reportado 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052. El responsable confirmó aceptación visual y aprobó guardar el kit en carpeta privada del servidor personal, fuera de Git público; ruta concreta, copia y verificación de hash persistente aún pendientes. No recompilar ni modificar el artefacto aceptado. Permisos efectivos, creación neutra y rollback remoto NOT_RUN. D GO técnico para solicitar creación futura del Worker neutro fracxa-preview; NO-GO operativo remoto hasta custodia y autorización específica de creación, comprobación de permisos y autorización de despliegue. C/F y publicación no autorizadas; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. Sin cambios de infraestructura ni código.

[DOM-E35 a DOM-E38](references/web-009/README.md), [informe](references/web-009/WEB-009-D-FIXTURE-VALIDATION.md) y [custodia](references/web-009/WEB-009-D-CUSTODY-CODEX.md). La aceptación visual es local, no remota ni productiva. No asumir ruta privada ni declarar respaldo realizado. No crear recursos por inferencia.

## 25. CP-WEB-053 — destino privado de custodia técnica

CP-WEB-053: el responsable autoriza reutilizar el repositorio privado corporativo existente xava-corporate-memory para custodia del kit técnico sanitizado CP-WEB-052, en subárbol separado technical-archive/WEB-009/CP-WEB-052. Sustituye la propuesta de carpeta privada del servidor como destino remoto; conservar copia local persistente controlada. Visibilidad privada y acceso autorizado corroborados, excepción acotada de binarios y destino documental preparados en repositorio privado; carga y recuperación remota pendientes. No ampliar colaboradores o permisos: las carpetas no son fronteras de acceso en GitHub. No copiar datos jurídicos/personales, originales, secretos ni artefactos privados al repo público; no habilitar CI/Pages o sincronización. Fixture aceptado CP-WEB-052 intacto; B IN_PROGRESS, D remoto NO-GO. No autoriza Worker, token, despliegue, DNS ni cambio de infraestructura. CP-WEB-042 y DEC-WEB-022/023 preservados.

[DOM-E39/E40](references/web-009/README.md), [handoff vigente](references/web-009/WEB-009-D-CUSTODY-CODEX.md). La ficha de destino no acredita carga, hash ni recuperación. Se conserva el histórico CP-WEB-052.

## 26. CP-WEB-054 — custodia remota verificada

CP-WEB-054: custodia remota del fixture aceptado CP-WEB-052 PASS según informe Codex compartido por responsable; PR privado #2 integrado en main (fae8b11f7203ba54df9c372eed167d6329ec939f). Agente documental contrastó visibilidad private, commit, PR y cuatro cambios exclusivamente en subárbol técnico autorizado (TAR, manifiesto, kit comprimido y README); no descargó binarios ni reprodujo pruebas. Codex reporta TAR de 4,096,000 bytes idéntico al original, SHA-256 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052, extracción limpia 15/15 entradas conformes al manifiesto remoto y 20/20 archivos del kit coincidentes con originales; solo normalización de metadatos del contenedor exterior. Privacidad antes/después y revisión de contenido sin secretos/datos personales según informe, sin acceso jurídico ni ampliación de permisos. Original conservado en /tmp; segunda copia local persistente pendiente de ruta autorizada, no confundir con custodia remota ya acreditada. No repetir compilación, custodia remota ni auditorías satisfactorias. A DONE para controles acordados; B IN_PROGRESS por permisos efectivos y recuperación aplicable. D GO técnico para solicitar autorización específica de creación neutra, NO-GO operativo remoto. Responsable prefiere ejecución técnica por Codex, no manual por defecto; acceso autorizado requerido, no inferir autorización de creación, token, despliegue, DNS o gasto. C/F y publicación NO-GO; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados.

[DOM-E41/E42](references/web-009/README.md). La autorización de custodia no implica creación de Worker ni despliegue. El informe de sesión indica 28% de cuota de cinco horas restante al momento de la captura; valor transitorio, consultar estado actualizado antes de ejecutar. Mantener una única intervención técnica acotada por gate, preferentemente Codex.

## 27. CP-WEB-055 — Worker neutro creado

CP-WEB-055: creación neutra de fracxa-preview autorizada expresamente y PASS reportado por Codex en cuenta FRACXA. URL HTTPS https://fracxa-preview.fracxa.workers.dev/ devuelve 200, texto de ensayo y noindex; versión inicial de retorno registrada, tráfico 100%, USD 0 adicionales según Codex. B IN_PROGRESS: credencial temporal de creación revocada y Worker accesible después (evidencia del responsable); comprobar acceso Editor limitado y controles de recuperación aplicables; D IN_PROGRESS — Worker neutro creado, despliegue del fixture NO-GO hasta autorización separada. No se ha desplegado el paquete aceptado ni autorizado DNS, dominio o producción. Cuota de cinco horas inferior al 10% según último aviso: parar ejecución técnica y retomar con cuota suficiente. Custodia remota CP-WEB-054 conservada; no repetir pruebas ni recompilar. Copia local persistente sigue pendiente. Pages CP-WEB-042, WEB-019 y gates C/E/F/G preservados.

Fuente: informe de Codex aportado por el responsable, 15/12/2026 (hora local). Dos intentos previos NOT_RUN por falta de autenticación y herencia de variables; sesión reanudada tras resolver acceso. Token temporal de cuenta FRACXA con permiso Workers Admin, creado por responsable para el acto autorizado; creación acredita acceso de escritura para ese acto, no Editor individual. No guardar valores de credenciales, identificadores de cuenta ni material de autenticación. Revocación administrativa solicitada inicialmente; confirmada después por responsable y capturas (DOM-E45). Cerrar sesión con credenciales temporales antes de revocar. Versión inicial 4e74d489-d3b8-48db-88b5-abed44b2ce38 (identificador de despliegue no secreto, según informe); API reporta 100% del tráfico. No se ha ejercitado rollback, ni se ha verificado acceso Editor o fixture remoto. Cuota antes de crear: 20% de cinco horas, 68% semanal; aviso posterior inferior a 10% de cinco horas, sin medición exacta posterior. Agente documental no accedió a Cloudflare ni reprodujo HTTP/API/rollback, no puede verificar costo de forma independiente. No se reportaron cambios DNS, producción ni despliegue del fixture. Revocación confirmada; reanudar únicamente con cuota suficiente, autorización específica de credencial limitada y comprobación de alcance; siguiente despliegue requiere autorización propia. No iniciar nuevos estudios ni repetir pruebas PASS sin causa.

[DOM-E43/E44](references/web-009/README.md).

**Cierre administrativo CP-WEB-055 (15/12/2026, hora local):** el responsable confirma eliminación del token temporal y prueba posterior del Worker; capturas muestran Account API tokens vacío en FRACXA y página «Entorno de ensayo» accesible. Revocación PASS por evidencia de interfaz y declaración del responsable; no se ensayó uso de la credencial revocada ni se repitieron pruebas API/HTTP por el agente documental. No archivar capturas originales ni identificadores de cuenta. Editor individual aún pendiente de autorización y comprobación; fixture remoto NO-GO. No se modifica infraestructura ni se requiere nuevo checkpoint o versión. Retomar con cuota suficiente.

## 28. CP-WEB-056 — Ensayo remoto y recuperación

CP-WEB-056: acceso Individual Workers Editor limitado a fracxa-preview, lectura y escritura efectivas PASS según Codex; ensayo remoto sin captación desplegado, retorno a versión neutra y restauración exacta PASS. Preview https://fracxa-preview.fracxa.workers.dev/ activa; D DONE para el ensayo sin captación; aceptación visual confirmada por responsable (DOM-E49). B IN_PROGRESS: controles técnicos del ensayo acreditados; copia local persistente aún pendiente de ruta autorizada, conservar custodia remota CP-WEB-054; credencial Editor temporal eliminada según confirmación del responsable (DOM-E50). No repetir build, despliegue ni rollback sin motivo. C/E/F/G PROPOSED; candidato productivo distinto, WEB-008 DONE o excepción expresa y controles aplicables antes de migración intermedia; DNS/hostname/producción no autorizados. Pages CP-WEB-042 y WEB-019 preservados. Costo adicional previsto USD 0 bajo Workers Free, no facturación auditada.

Evidencia aportada por responsable el 16/12/2026: token FRACXA-Codex-Preview-Editor configurado Individual Workers Editor exclusivamente para fracxa-preview, inicio 16/12, expiración 17/12; sin DNS/facturación. Codex confirma variables presentes, consulta directa HTTP 200 y versión neutra 4e74d489-d3b8-48db-88b5-abed44b2ce38 activa al 100% antes del despliegue. Informe posterior a instrucción de despliegue/retorno/restauración: TAR original de 4,096,000 bytes, SHA-256 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052, sin recompilar. Escritura acreditada por despliegue y cambios de versión. Versión de ensayo e6c00e52-532d-484b-af2e-7ef97a641a7e restaurada por ID, 100% tráfico final según API. 14 recursos públicos coinciden byte a byte antes/después, HTTPS y noindex; ruta desconocida, JS ausente y /_headers 404. QA remoto 390/820/1440 px: sin desbordamiento, navegación por fragmentos, aviso sintético directo, controles inertes con teclado/ratón; Forms/WhatsApp sin destino, cero solicitudes HTTP externas y ventanas nuevas según Chrome. Retorno neutro 100% tráfico y HTTPS 200 con texto Entorno de ensayo; restauración exacta comprobada. Primer cotejo urllib HTTP 403; Chrome y curl exitosos, causa no determinada, no ocultar incidencia ni generalizar a todos los clientes. Cuota antes: 82% cinco horas/64% semanal en validación de acceso; al cierre 63%/61% a 16:40 UTC. No se adjuntaron capturas remotas al agente documental, ni se reprodujeron pruebas API/HTTP/browser/hash/rollback; resultados atribuidos a Codex. Sin evidencia de costo efectivo independiente; USD 0 previsto. Aceptación humana remota inicialmente pendiente; confirmada posteriormente por responsable (DOM-E49). No guardar token, IDs de cuenta, imágenes originales ni rutas locales sensibles. Revocación Editor inicialmente pendiente, posteriormente confirmada por responsable (DOM-E50); no inferir autorización para candidato productivo, creación de otro Worker o DNS.

[DOM-E46/E47/E48](references/web-009/README.md).

Aceptación visual CP-WEB-056 (16/12/2026, DOM-E49): el responsable abrió la URL remota y confirmó que de momento todo se ve bien y conserva el diseño previamente montado en GitHub Pages. Aceptación del ensayo actual, con evolución futura prevista; no equivale a aprobación del candidato productivo, captación real, DNS o Production v1.0. D DONE para el alcance autorizado del ensayo sin captación. B conservaba cierre Editor y copia local persistente pendientes al aceptar el ensayo; cierre Editor confirmado después por DOM-E50. No repetir QA o despliegue sin cambio relevante. Editor temporal eliminado posteriormente según responsable (DOM-E50); la preview permanece disponible. Próxima decisión: migración intermedia del portal vigente, con WEB-008 o excepción explícita y controles aplicables. Sin nuevo checkpoint ni versión.

**Cierre de acceso Editor CP-WEB-056 (16/12/2026, DOM-E50):** el responsable confirma que eliminó el token temporal FRACXA-Codex-Preview-Editor. Revocación declarada por responsable; sin captura posterior ni verificación API independiente. No se prueba una credencial revocada. D DONE para ensayo sin captación; B conserva pendiente únicamente la copia local persistente dentro de los controles de ensayo documentados, sin cerrar otros gates por inferencia. Custodia remota acreditada CP-WEB-054. No se modifica la preview ni se crea token nuevo. Próximo: decisión expresa sobre migración intermedia, WEB-008 o excepción autorizada y preparación de candidato distinto; DNS y publicación siguen NO-GO. Mismo checkpoint y plan.
