# FRACXA — Product Roadmap

**WhatsApp — [CP-WEB-071, plan v3.4](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#37-operación-live-acotada-confirmada--cp-web-071-2026-12-19) (19/12/2026):** WEB-019 IN_PROGRESS / GO acotado autorizado: LIVE configurado en ambos entornos, 40 intentos globales por día UTC; un registro comercial de control, folio recibido, correo localizado y handoff anticipado PASS. WEB-020 REVIEW (E2E LIVE de control PASS); WEB-021 BLOCKED para apertura general/aceptación G3, WEB-021-NATIVE DONE. Aviso abre según responsable; privacidad/retención, dedup/replay real, facturación 20/12 y continuidad S25+ pendientes. WA-INC-004/005 OPEN; no ampliar tope, publicación ni servicios. CP-WEB-071 prevalece; no repetir controles PASS. Estados previos son históricos salvo controles pendientes.

**Estado operativo vigente:** [WEB-009 v1.29 · CP-WEB-080](product/WEB-009-DOMAIN-HOSTING.md#cp-web-080--aceptación-formal-y-cierre-de-web-009-2026-12-20). [www.fracxa.com](https://www.fracxa.com/) se publica en Cloudflare Pages (`fracxa-www`, DNS Only). La raíz conserva el proxy y el 301. Mantener `fracxa-production` como respaldo manual. Acceso móvil confirmado en Telcel 5G y AT&T. Aceptación formal WEB-009 acreditada CP-WEB-080 (infraestructura); gates generales de producto/comerciales pendientes. DNSSEC y canales comerciales sin cambios.

**[CP-WEB-080](product/WEB-009-DOMAIN-HOSTING.md#cp-web-080--aceptación-formal-y-cierre-de-web-009-2026-12-20) (20/12/2026):** WEB-009 DONE y aceptado, aviso v1.2, publicación/verificador SUCCESS, mantenimiento aceptado. Correo, datos comerciales definitivos y segundo responsable diferidos; P3/WEB-008, WEB-012/013/016/017/019/021 y Production v1.0 no cerrados. Retomar funciones por su tarea; no repetir migración.

**Línea transversal de canales digitales — CP-WEB-066 (18/12/2026):** [WEB-041 — Ecosistema digital v1.4](product/WEB-041-DIGITAL-ECOSYSTEM.md#10-configuración-y-vinculación-de-instagram--cp-web-066-2026-12-18); A/B DONE, C IN_PROGRESS (página principal, dominio e Instagram profesional vinculados; 2FA app ON; QA/privacidad y WhatsApp pendientes), D–E PROPOSED. Sustituir correo personal provisional por corporativo cuando habilitado, revisar permisos/recuperación; preparar D como borradores sin publicar. No nuevo CRM, bot o backend. WEB-009/019/020/021 conservan gates.

## Purpose

Este documento define la ruta de evolución de la demo actual hacia un sitio corporativo funcional y, posteriormente, hacia una plataforma ligera de captación y gestión comercial.

La intención es separar claramente cuatro etapas: **demo**, **sitio corporativo productivo**, **captación comercial** y **gestión interna**. No deben mezclarse en una misma iteración sin una decisión explícita.

## Programa de ejecución propuesto — 2026-12-09

Las fases P0–P7 son los gates operativos; los 23 puntos detallados de abajo se conservan como catálogo de alcance. [Backlog](product/BACKLOG.md) y [workflow](product/WORKFLOW.md) establecen el orden de ejecución. **Privacidad y seguridad son precondiciones, no una revisión posterior a captar datos.**

| Gate | Fase | Entregable y condición de cierre |
|---|---|---|
| P0 | Baseline | Auditoría V4-B, correcciones acordadas, aceptación y congelación Demo v1.0 con referencia verificable |
| P1 | Identidad | Brief, marca/razón social, sistema visual y criterios aprobados |
| P2 | Contenido | Inventario de medios, permisos, arquitectura de información, fichas de servicios/proyectos y flujo editorial aprobado |
| P3 | Sitio corporativo | Preview responsive con contenido verificado, datos comerciales aprobados y plan de dominio/correo; sin captar datos reales aún |
| P4 | Diseño comercial y técnico | Requisitos, modelo de datos, selección de arquitectura, costos y gate previo de privacidad/seguridad |
| P5 | Captación | Formulario, persistencia, folio, confirmación, aviso interno y panel privado verificados en staging con datos sintéticos |
| P6 | Gestión comercial | Prospectos, clientes, oportunidades, estados, actividades y cotizaciones básicas; permisos y pruebas de uso |
| P7 | Production v1.0 | Dominio/correo operativos, SEO, rendimiento, accesibilidad, seguridad, privacidad, backups, QA end-to-end, aprobación y rollback; lanzamiento y operación |

La marca final **FRACXA** fue aprobada el 2026-12-09; su sistema visual queda aprobado en CP-WEB-009; el stack futuro todavía no está seleccionado. Se podrá decidir un lanzamiento corporativo intermedio sin captación, con gate propio, pero Production v1.0 objetivo incluye el flujo comercial acordado. El usuario aprueba cada cambio de fase. Portal de obra/clientes, ERP y funciones avanzadas quedan fuera del alcance inicial.

## Current state

- Versión publicada: **FRACXA CP-WEB-037** (37f40d8; Actions 49132551427 SUCCESS; aceptación visual del responsable), WEB-021-NATIVE DONE y aviso v1.1. P0/P1 cerrados; XAVA Demo v1.0 recuperable. P4/P5 generales no cerrados.
- Deployment actual: <https://sergiodavidvale-sketch.github.io/xavier-ingenieria-civil-web/>.
- Rama canónica de deployment: `agent/initial-mvp`.
- Stack actual: React + TypeScript + Vite + CSS + GitHub Actions + GitHub Pages.
- Frontend estático con captación externa Google Forms/Apps Script/Sheets/Gmail (E2E LIVE de control PASS histórico) y enlace WhatsApp Business para atención humana. No incluye backend/CRM propio ni chatbot automatizado.

---

# Phase 1 — Close the demo

## 1. Final visual acceptance audit

Revisar V4-B en desktop, tablet y móvil, con énfasis en:

- identidad XAVA;
- hero secuencial;
- servicios y capacidades;
- proyectos destacados;
- visualización y planeación técnica;
- navegación;
- proceso;
- contacto;
- footer;
- consistencia y rendimiento visual.

Resultado esperado:

- **Approved:** congelar V4-B como **Demo v1.0**; o
- **Minor fixes:** ejecutar únicamente una lista corta de correcciones finales.

No iniciar un rediseño general después de esta auditoría.

## 2. Freeze Demo v1.0

Cuando la demo sea aprobada:

- registrar la aprobación en documentación;
- crear tag/release si el Global Playbook lo contempla;
- dejar la demo como baseline estable;
- abrir las siguientes mejoras como una nueva fase de producto.

---

# Phase 2 — Final identity and real content

## 3. Complete the corporate identity system

El nombre definitivo **FRACXA** ya está aprobado. Cerrar en WEB-003/004:

- descriptor y propuesta de valor;
- logotipo/isotipo definitivo;
- paleta y tipografías;
- aplicaciones de marca.

El nombre definitivo aprobado es **FRACXA**, en correspondencia nominal con **FRACXA, S.A. de C.V.** La dirección creativa seleccionada consta en el brief WEB-003. La validación de vectores y aplicaciones corresponde a WEB-004. No renombrar repositorio, rutas o infraestructura técnica heredada sin una decisión de implementación separada.

## 4. Replace demo assets with owned material

Sustituir progresivamente:

- escenas conceptuales del hero por video/fotografía propia;
- render conceptual por renders propios;
- proyectos demo por proyectos reales verificados;
- topografía demo por material autorizado;
- fotografías conceptuales por material de obra real.

Todo proyecto publicado deberá contar con datos verificados y autorización de publicación cuando corresponda.

---

# Phase 3 — Commercial content and real case studies

## 5. Build verified case studies

Estructura recomendada por caso:

**Necesidad → Solución → Ejecución → Resultado**

Campos sugeridos:

- tipo de proyecto;
- ubicación si puede publicarse;
- alcance;
- servicios realizados;
- fotografías/renders;
- resultado verificable;
- autorización de publicación.

## 6. Validate final service offer

Cerrar redacción definitiva de:

- Proyectos;
- Supervisión;
- Construcción;
- Levantamientos topográficos;
- Renderizados y previsualización;
- Presupuestos y cuantificación;
- Planeación y documentación técnica.

No publicar capacidades que todavía no formen parte de la oferta real.

---

# Phase 4 — Corporate data

## 7. Add validated company information

Incorporar cuando esté confirmado:

- razón social cuando corresponda;
- nombre comercial;
- correo;
- teléfono;
- ubicación;
- cobertura geográfica;
- redes sociales;
- horario si aplica.

Evitar publicar información fiscal o personal que no sea necesaria para la operación comercial del sitio.

---

# Phase 5 — Domain and corporate email

## 8. Register production domain

Seleccionar y registrar un dominio únicamente cuando la marca esté confirmada.

Ejemplos a evaluar por disponibilidad:

- `fracxa.com`
- `fracxaingenieria.com`

## 9. Configure corporate email

Ejemplos:

- `contacto@...`
- `proyectos@...`
- `cotizaciones@...`

El dominio y correo corporativo deberán estar listos antes de activar los correos automáticos de solicitudes.

---

# Phase 6 — Lead capture

## 10. Real request/contact form

Convertir el contacto provisional en un canal operativo.

Campos preliminares a validar antes del desarrollo:

- nombre;
- empresa;
- teléfono;
- correo;
- ubicación del proyecto;
- tipo de proyecto;
- servicio requerido;
- descripción;
- presupuesto aproximado, solo si comercialmente conviene;
- adjuntos, únicamente si existe un caso de uso y almacenamiento seguro definido.

## 11. Request ID

Cada solicitud aceptada debe generar un folio único, por ejemplo:

`FRACXA-REQ-000124`

El folio debe vincular la solicitud con su fecha, prospecto y estado de seguimiento.

---

# Phase 7 — Requests and customers database

## 12. Requests / leads database

Registrar de forma estructurada las solicitudes recibidas.

Estados iniciales sugeridos:

**Nuevo → Contactado → Visita → Cotización → Negociación → Ganado / Perdido**

El modelo definitivo deberá definirse antes de crear la base de datos.

## 13. Customers database

Cuando un prospecto se convierta en cliente, permitir relacionar:

- persona/empresa;
- solicitudes;
- cotizaciones;
- proyectos;
- historial comercial básico.

## 14. Preliminary architecture

Arquitectura objetivo de referencia:

**React/Vite frontend → secure API/server function → PostgreSQL database → protected admin interface**

La implementación concreta se decidirá en una fase de arquitectura. No introducir backend o base de datos dentro de la demo actual.

---

# Phase 8 — Automated communications

## 15. Automatic receipt confirmation

Cuando un visitante envíe correctamente una solicitud, el sistema deberá ejecutar de manera transaccional:

1. validar los datos;
2. registrar la solicitud;
3. generar el folio;
4. enviar confirmación automática al solicitante;
5. enviar notificación interna a FRACXA.

El correo al solicitante debe incluir como mínimo:

- confirmación de recepción;
- folio;
- fecha;
- servicio solicitado o resumen breve;
- siguiente paso esperado;
- datos corporativos de contacto.

## 16. Internal notification

La notificación interna debe incluir los datos necesarios para iniciar el seguimiento y, cuando exista un panel administrativo, un enlace al registro correspondiente.

## 17. Future status notifications

Evaluar después, no en la primera versión:

- solicitud en revisión;
- visita programada;
- cotización enviada;
- proyecto adjudicado.

No automatizar estados comerciales sin definir primero responsables y proceso interno.

---

# Phase 9 — Privacy and security gate

**Este gate transversal se ejecuta en P4 antes de habilitar la captación real (incluida cualquier prueba con datos reales), aunque su detalle esté numerado aquí después de las funciones comerciales.** Revalidar antes del lanzamiento.

## 18. Privacy

Definir y publicar los elementos legales y operativos aplicables al tratamiento de datos personales, incluyendo aviso de privacidad y finalidades del tratamiento.

## 19. Security

Nunca exponer en el frontend:

- credenciales de base de datos;
- API keys privadas;
- claves de proveedores de correo;
- secretos de autenticación.

El acceso administrativo deberá requerir autenticación y autorización.

Definir además:

- control de acceso;
- retención/eliminación de datos;
- backups;
- protección contra abuso/spam del formulario;
- logging técnico sin exponer información sensible.

---

# Phase 10 — Production readiness

## 20. SEO and discoverability

Completar:

- title y meta description definitivos;
- Open Graph;
- favicon;
- sitemap;
- robots;
- canonical;
- datos estructurados cuando apliquen.

## 21. Analytics

Antes de instalar analítica, definir qué decisiones debe soportar.

Métricas iniciales posibles:

- visitas;
- origen de tráfico;
- clics a contacto;
- formularios iniciados/enviados;
- solicitudes válidas;
- conversión a contacto comercial.

## 22. Final QA

Validar:

- desktop/tablet/mobile;
- accesibilidad;
- performance;
- formularios y estados de error;
- generación de folios;
- escritura en base de datos;
- correo automático;
- seguridad;
- SEO;
- enlaces;
- comportamiento ante fallas externas.

## 23. Production v1.0

Cuando contenido, dominio, privacidad, captación, automatizaciones y QA estén aprobados, publicar:

**Marca comercial aprobada — Production v1.0**

El hosting definitivo podrá mantenerse o cambiar según los requerimientos del backend seleccionado.

---

# Product evolution levels

## Level 1 — Corporate website

Presentación de marca, servicios, capacidades y proyectos.

## Level 2 — Commercial lead capture

Formulario, folios, base de solicitudes y correos automáticos.

## Level 3 — Lightweight CRM

Prospectos, clientes, estados, cotizaciones y seguimiento comercial básico.

## Level 4 — Project/client platform

Posible evolución futura:

- expedientes;
- documentos;
- avances;
- seguimiento de obra;
- portal de clientes;
- dashboards.

**Level 4 no forma parte del alcance inmediato.**

---

# Recommended sequence

**V4-B acceptance audit**

→ **Demo v1.0**

→ **Final identity**

→ **Real assets and verified case studies**

→ **Corporate data**

→ **Domain and corporate email**

→ **Requirements + architecture + privacy/security gate**

→ **Functional form (staging, synthetic data)**

→ **Requests database + folios**

→ **Automatic confirmation + internal notification**

→ **Customers / lightweight CRM**

→ **Privacy + security revalidation**

→ **SEO + analytics + final QA**

→ **Production v1.0**

## Immediate next step

El usuario aprobó v0.2 y autorizó compartir una demo pública estática (CP-WEB-009), sin activar captación ni confundirla con Production v1.0. P2: recopilar material y diseñar en paralelo la capa de contenido: fichas tipadas de servicios/proyectos, referencias a medios, textos editables, estados borrador/revisión/aprobado/publicado, validación y preview. Comenzar con solución simple y datos sintéticos; evaluar CMS/panel privado solo si la necesidad de edición sin código lo justifica. Los gates P4–P7 y las dependencias de publicación de material real se conservan.

## Excepción de secuencia — piloto comercial privado (DEC-WEB-008)

Usuario autoriza anticipar WEB-010 para preparar captación con Google Forms/Sheets/Apps Script/Gmail personal, sin contratar dominio ni servicios de pago. La [prueba privada del núcleo](product/WEB-010-LEAD-CAPTURE-MVP.md) quedó PASS (CP-WEB-010). El formulario sigue sin conexión pública y P2/P3 continúan pendientes. Próximo: requisitos y prueba integral sintética con activador restringido; completar privacidad, permisos y antiabuso antes de cualquier captación real. El correo corporativo sigue previsto para producción; no bloquear el piloto por su ausencia. No modificar gates ni declarar cerrado P4/P5.

**Actualización CP-WEB-011 / DEC-WEB-009:** E2E TEST validado y formulario aprobado. Siguiente: incremento único de automatización, aviso, destinatarios e integración visual con el mismo Google Form; revisión de seguridad y autorización antes de activar. No crear infraestructura adicional. P2/P3 siguen en paralelo.

**Actualización CP-WEB-014:** Preview v0.3 desplegada, enlace comprobado y E2E LIVE de control PASS. Cierre técnico del camino exitoso, no Production v1.0; WEB-010/013 en REVIEW y WEB-012 IN_PROGRESS. Resolver condiciones de proveedores y controles pendientes antes de apertura comercial. No alterar P2/P3 ni introducir CRM/nuevos canales sin aprobación.

## Subproyecto WhatsApp — DEC-WEB-011 / CP-WEB-015 (2026-12-11)

Objetivo Preview v0.4: canal complementario con recepción propia de reglas, transferencia humana y registro en la base actual. [Plan maestro](product/WEB-019-WHATSAPP-CAPTURE-MVP.md). WEB-019 G1 viabilidad YCloud/Coexistence → WEB-020 G2 chatbot e integración comercial → WEB-021 G3 frontend y publicación autorizada. No comprometer infraestructura hasta validar G1; no cerrar WEB-012/013 ni P4/P5 por este piloto, no modificar P2/P3. No Production v1.0.

**CP-WEB-020 — vía paralela de exploración:** WEB-019-SB permite preparar prueba aislada de recepción firmada en Kapso Sandbox y Cloudflare existente, sin vincular número FRACXA ni asumir proveedor definitivo. Receptor/despliegue pendiente de aprobación específica y controles; no modifica el gate G1 de WEB-019, que permanece bloqueado por 131031. WEB-020/021 continúan BLOCKED; sin cambios P2/P3, P4/P5 ni Preview v0.3. [Handoff de cierre](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#18-cierre-de-jornada--cp-web-020-2026-12-11).

**CP-WEB-021:** WEB-019-SB IN_PROGRESS, receptor Kapso/Cloudflare operativo para texto real. [Evidencia y alcance mínimo](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#19-receptor-operativo-y-alcance-mínimo--cp-web-021-2026-12-12). Cerrar prueba con dos selecciones reales y revisión de entrega/logs; no construir infraestructura extra. WEB-019/020/021 BLOCKED, sin cambios P2/P3/P4/P5 ni Preview v0.3. No selección definitiva ni migración de proveedor.

**CP-WEB-022 / DEC-WEB-014 — selección histórica:** [Plan v1.7](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#20-cierre-de-transporte-y-adopción-de-kapso--cp-web-022-2026-12-12). WEB-019-SB DONE (transporte Sandbox PASS); WEB-019 READY para preparar G1 empresarial con Kapso, sin autorización de vinculación; WEB-020/021 BLOCKED por sus gates. YCloud descartado y WA-INC-001 cerrado administrativamente, sin resolución técnica. Kapso + Cloudflare seleccionado; Forms referencia funcional, Sheets/Gmail reutilizados. G1 independiente de YCloud. Gates WEB-012/013 y P2/P3/P4/P5 sin cierre adicional; Preview v0.3 intacta, v0.4 no publicada.

**CP-WEB-023 histórico — transición empresarial:** WEB-019 BLOCKED por WA-INC-002 (Meta 3441091, facturación de socio anterior); G1 empresarial no aprobado. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED y WA-INC-001 (131031) cerrado sin resolución técnica; WEB-020/021 BLOCKED por gates. Solicitud de liberación enviada y reporte a Kapso confirmado por aviso; respuesta/ejecución pendientes. Preparar diseño documental Forms como trabajo paralelo propuesto, no implementación. Sin cambios a gates P2/P3/P4/P5, WEB-012/013, Preview v0.3. [Plan vigente v1.8](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#21-transición-empresarial-y-bloqueo-de-facturación--cp-web-023-2026-12-12).

**CP-WEB-024 histórico:** WEB-019 BLOCKED por WA-INC-003 (Meta 3441112, emparejamiento/finalización Coexistence); G1 no aprobado. WA-INC-002 (3441091) MITIGATED en el último intento, revocación de crédito anterior no acreditada. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Portafolio y activo WhatsApp bajo acceso total del usuario, número Conectado en Meta; Kapso 0/1 números propios. Correo soporte Kapso SENT, recuperación pendiente. Diseño documental Forms paralelo propuesto; sin código ni recursos nuevos, no cambios de gates ni publicación. [Plan v1.9](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#22-control-de-activos-meta-y-vinculación-parcial-kapso--cp-web-024-2026-12-12).

**CP-WEB-025 histórico:** WEB-019 IN_PROGRESS — incorporación Coexistence PASS a nivel de configuración, G1 no aprobado (mensajería, eco, seguridad, continuidad y facturación pendientes). WA-INC-003 (3441112) RESOLVED operativamente para la incorporación, sin causa raíz confirmada; WA-INC-002 (3441091) MITIGATED, liberación anterior sin confirmar. WEB-019-SB DONE/PASS; WEB-019-YC CLOSED y WA-INC-001 (131031) archivado sin resolución técnica; WEB-020/021 BLOCKED por gates. Meta activo y Kapso 1/1, app conectada según usuario, Sandbox intacto. Payment issue/Issues visibles, facturación sin resolver. Próximo: prueba entrante iniciada por contacto controlado y respuesta Inbox, luego API/webhook, echo y demás G1 previa autorización. No rebind, pagos, nuevos recursos ni publicación. [Plan v2.0](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#23-incorporación-empresarial-confirmada--cp-web-025-2026-12-12).

**CP-WEB-026 histórico (sustituido por CP-WEB-027):** WEB-019 BLOCKED por WA-INC-004 (fallo de envío empresarial Business Account locked en Kapso; código numérico por confirmar); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. WA-INC-003 RESOLVED operativo para incorporación, WA-INC-002 MITIGATED sin revocación anterior acreditada, WA-INC-001 (131031 YCloud) archivado sin resolución causal; WEB-019-SB DONE/PASS, WEB-019-YC CLOSED; WEB-020/021 BLOCKED por gates. Soporte Kapso SENT; Health limitado por nombre/facturación y Support Home sin cuenta visible, causa pendiente. Mantener Forms, evaluar MVP manual como alternativa propuesta y decidir inversión tras diagnóstico; sin implementación, nuevos recursos ni publicación. [Plan v2.1](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#24-validación-parcial-y-bloqueo-de-envío--cp-web-026-2026-12-12).

**CP-WEB-027 / DEC-WEB-015 histórico (alcance precisado por CP-WEB-028):** WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por registro Kapso); G1 NO-GO temporal. Incorporación y recepción Inbox PASS; entrega saliente FAIL. Solicitud interna de escalamiento abierta; caso Meta Direct Support aún no presentado según última respuesta. Causa y remedio pendientes. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. DEC-WEB-015: intentar recuperar API Kapso como integración preferente con futuro CRM independiente; contingencia WhatsApp Business nativo y registro manual, condicionada a prueba y autorización. Forms/Sheets/Gmail intactos. No construir CRM ni publicar todavía. Evolución futura a CRM independiente de canales, sin ampliación de MVP ni aprobación de desarrollo. Si recuperación falla, validar y aprobar contingencia nativa; Forms independiente. Gates y publicación sin cambio. [Plan maestro v2.2](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#25-escalamiento-y-estrategia-de-integración-comercial--cp-web-027-2026-12-12).

**CP-WEB-028 / DEC-WEB-015 vigente:** **APPROVED — alcance documental del Plan A:** WhatsApp Business nativo mínimo + Kapso API como principal plataforma de integración y automatización. El usuario prioriza API y descarta sobredimensionar la app. La aplicación es canal de atención humana y continuidad incluso cuando la API funcione; no es un segundo CRM ni motor conversacional paralelo. Complementa DEC-WEB-015 sin autorizar configuración, pruebas, pagos, publicación o desarrollo de CRM. Nativo mínimo: verificar ida/vuelta manual, perfil (nombre/logotipo/descripción aprobados, solo completar faltantes), bienvenida básica sin conflicto con bot, segundo dispositivo Xavier según DEC-WEB-012 después de primeras pruebas API y antes de G1 definitivo, CTA web en WEB-021/G3; ausencia opcional, catálogo fuera del MVP, biblioteca de respuestas rápidas y etiquetas diferidas. Captura estructurada, bot de reglas, integración de mensajes, clientes/oportunidades y futura base/CRM corresponden a Kapso + integración propia, sujetas a gates y validación; no construir CRM ahora. WEB-019 BLOCKED / WA-INC-004 OPEN (131031 confirmado por Kapso); G1 NO-GO temporal. Según última evidencia CP-WEB-027, solicitud interna abierta, caso Meta Direct Support no presentado, causa/remedio pendientes; no se consultó correo nuevamente en este checkpoint. WEB-019-SB DONE/PASS, WEB-019-YC CLOSED, WEB-020/021 BLOCKED. Forms/Sheets/Gmail y Preview v0.3 intactos. [Plan maestro v2.3](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#26-alcance-mínimo-del-plan-a--cp-web-028-2026-12-12).

**CP-WEB-030:** Plan A / DEC-WEB-015 vigente. Usuario confirma actualización del mensaje prellenado, apertura de enlace oficial desde WhatsApp Web y recepción/respuesta manual PASS reportado; bienvenida automática, eco Kapso y segundo dispositivo NOT_RUN. WEB-019 sigue BLOCKED / WA-INC-004 OPEN (131031); G1 NO-GO temporal, WEB-020/021 BLOCKED. No nueva consulta de soporte en este checkpoint. Propuesta de CTA nativo independiente en sección Contacto, no aprobado para implementación/publicación; preservar Forms, Sandbox y Preview v0.3. DEC-WEB-016 PROPOSED: separar CTA nativo de automatización, sin cierre de gates ni publicación. [Plan maestro v2.5](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#28-validación-nativa-y-propuesta-de-cta-independiente--cp-web-030-2026-12-12).

**CP-WEB-036 — cierre nativo histórico, alcance comercial vigente:** WEB-021-NATIVE DONE — CTA nativo y aviso integral v1.1 autorizados, publicados y verificados por Codex (CP-WEB-034/035; PR #27/#28). Publicación de ese checkpoint 381dd0a, Actions 49053271089 SUCCESS; sustituida cromáticamente por CP-WEB-037. Forms sigue principal, WhatsApp secundario con atención humana, bienvenida nativa y enlace oficial. Plan A/DEC-WEB-015 vigente; DEC-WEB-016 APPROVED para CTA nativo exclusivamente. WEB-019 BLOCKED / WA-INC-004 OPEN (131031), G1 NO-GO temporal; WEB-020 y WEB-021 automatizado BLOCKED. WEB-019-SB DONE/PASS y WEB-019-YC CLOSED. No declarar Preview v0.4 automatizada ni Production v1.0; WEB-012/013 generales siguen abiertos. [Plan maestro v2.6](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#29-cierre-del-cta-nativo-y-handoff--cp-web-036-2026-12-12).

**CP-WEB-037 — identidad visual vigente:** CP-WEB-037 publicado y aceptado visualmente por el responsable el 2026-12-13. WEB-037 DONE; commit desplegado `37f40d8`, [Actions 49132551427](https://github.com/sergiodavidvale-sketch/xavier-ingenieria-civil-web/actions/runs/49132551427) SUCCESS. Identidad FRACXA conservada, con paleta original de XAVA; Forms principal, WhatsApp nativo secundario y aviso v1.1 sin cambio funcional. No se cierran otros gates. [Checkpoint](product/CHECKPOINTS.md#cp-web-037--paleta-xava-en-fracxa).

**CP-WEB-038 — bloqueo técnico y financiero:** CP-WEB-038 — WEB-019 BLOCKED / WA-INC-004 OPEN (131031 reproducido con WABA AVAILABLE); G1 NO-GO. WA-INC-005 OPEN: método de pago añadido en prueba autorizada, Meta rechazó retirarlo; saldo visible 0 MXN, cargos/autorizaciones pendientes no descartados. BUSINESS LIMITED / 141010 según correo Kapso; causalidad del 131031 no demostrada. Solicitudes técnica y financiera separadas, autorización de escalamiento enviada; no hay casos Meta acreditados. Prioridad: retirada segura del método de pago, preservar activos y no repetir pruebas ni cambios financieros. Portal CP-WEB-037 (`37f40d8`), Forms y canal nativo conservados; WEB-020/021 automatizado BLOCKED. [Plan maestro v2.7](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#30-auditoría-y-reclamación-financiera--cp-web-038-2026-12-13).

**CP-WEB-039 — pausa y revisión financiera:** CP-WEB-039 — pausa operativa acordada; WEB-019 BLOCKED, G1 NO-GO, WA-INC-004/005 OPEN. Asistente automatizado de Meta reporta restricción de antigüedad de administrador desde 2026-12-12, fin estimado 2026-12-19; diagnóstico no corroborado, no garantiza retirada. Revisión manual el 2026-12-20 (Monterrey), previa consulta de soporte, saldo/autorizaciones y estado de restricción. Prioridad WA-INC-005; mantener casos solicitados a Kapso, sin referencias Meta acreditadas al corte. Sin nuevas pruebas de envío, verificación empresarial, cambios de permisos, pagos, reemplazo de método, eliminación de activos ni desconexión. Portal y captación nativa autorizada intactos. [Plan maestro v2.8](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#31-pausa-operativa-y-revisión-financiera--cp-web-039-2026-12-13).

**WEB-040 — DONE (CP-WEB-042).** Encabezado aprobado, publicado en Pages y comprobado en móvil, tablet y escritorio. [Especificación WEB-040](product/WEB-040-LOGOTIPO-TURQUESA.md).

**CP-WEB-041 — estado comercial vigente:** CP-WEB-041 — Kapso confirma por correo del 14/12/2026, 12:34:03 Monterrey, que Meta Direct Support recibió un caso combinado para WA-INC-004 (131031) y WA-INC-005 (retirada del último método de pago). Referencia única custodiada en Gmail privado; no hay casos separados. Pendiente respuesta de Meta, causa de bloqueo, restricción de siete días, cargos/autorizaciones y procedimiento de retirada. WEB-019 BLOCKED, G1 NO-GO; ambas incidencias OPEN; WA-INC-005 prioritaria. Pausa y revisión manual 20/12 vigentes salvo solución segura anterior. Sin nuevas pruebas ni cambios de activos/pagos. Recepción y envío nativo operativos según Kapso; envío Inbox no revalidado. [Plan maestro v2.9](product/WEB-019-WHATSAPP-CAPTURE-MVP.md#32-caso-combinado-ante-meta--cp-web-041-2026-12-14).

**CP-WEB-043 — dominio corporativo (histórico; actualizado en CP-WEB-044):** WEB-009 IN_PROGRESS (solo planificación documental), CP-WEB-043 / DEC-WEB-021. Dominio fracxa.com adquirido en Spaceship el 2026-12-15 según confirmación del responsable y visto bueno de su hermano; USD 3.80 cotizados con ICANN, renovación anunciada USD 10.68 más posibles cuotas/impuestos. Compra final, titularidad efectiva y fecha de vencimiento pendientes de evidencia privada. Cloudflare es candidato, no proveedor definitivo aprobado. Próxima acción WEB-009-A: corroborar registro y gobernanza por lectura; B: evaluar alternativas y aprobar arquitectura antes de configurar. DNS, hosting y activación NO-GO; sin nuevo gasto ni cambio de publicación. WEB-008, WEB-012/013, WEB-016/017 y gates originales conservados; correo corporativo diferido de la intervención inmediata, cierre WEB-009 condicionado a resolución o aplazamiento formal. WEB-019 sigue BLOCKED; no se modifica su alcance. [Plan maestro WEB-009 v1.0](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-044 — dominio corporativo (histórico; actualizado en CP-WEB-045):** WEB-009-A IN_PROGRESS: compra de fracxa.com acreditada por recibo Spaceship del 15/12/2026, USD 3.80 por un año; vencimiento 15/12/2027, auto-renovación ON por USD 10.88 según panel (tarifa futura no garantizada), privacidad WHOIS privada, registrante individual y contactos configurados; 0 productos conectados. Nameservers launch1.spaceship.net / launch2.spaceship.net, propagación ONLINE según panel, 0 registros DNS personalizados visibles. Pendientes: verificación del contacto, bloqueo de transferencia, DNSSEC/DS y verificación DNS independiente, seguridad/recuperación, responsables y custodia privada del recibo. B–G PROPOSED; configuración, DNS y activación NO-GO. Cloudflare candidato, no seleccionado; primero completar A, evaluar B y aprobar arquitectura, preparar preview independiente antes del cambio efectivo de DNS. Sin cambio de código, servicio, gastos ni alcance comercial; CP-WEB-042 preservado, WEB-019 BLOCKED sin cambios de estado en este checkpoint. [Plan maestro WEB-009 v1.1](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-045 — dominio corporativo (histórico; actualizado en CP-WEB-046):** WEB-009-A IN_PROGRESS (CP-WEB-045): DNSSEC activo en Spaceship; NS y DS contrastados mediante consultas dig de solo lectura desde equipo del responsable a 1.1.1.1 y 8.8.8.8, NOERROR y AD en las tres respuestas. DS coincidente con panel; TTL observados 86400 y 21600 s, no TTL autoritativo confirmado. Fortalecimiento de seguridad realizado por el responsable: 2FA activo según panel, custodia privada de material de recuperación confirmada por declaración, sin inspeccionar ni publicar credenciales. Controles administrativos y revisión de recuperación pendientes antes de cambios críticos. B–G PROPOSED; se puede preparar evaluación B exclusivamente documental sin cerrar A. C/D/F y cualquier cambio de DNS, permisos, proveedor o publicación NO-GO hasta sus gates. Cloudflare sigue candidato. Sin cambios de código, DNS, hosting, alcance comercial ni gastos reportados; último despliegue acreditado CP-WEB-042 preservado. WEB-019 fuera del alcance. [Plan maestro WEB-009 v1.2](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-046 — dominio corporativo (histórico; actualizado en CP-WEB-047):** CP-WEB-046 / DEC-WEB-022: arquitectura objetivo aprobada por responsable el 15/12/2026: Spaceship registrador, Cloudflare DNS Free y Workers Static Assets Free, GitHub Actions como compilador y Codex como ejecutor de implementación/publicación controlada; www.fracxa.com canónico propuesto y apex redirigido tras validación. Workers Builds diferido. Herramientas interactivas en navegador como requisito futuro, sin autorizar desarrollo ni tarifas reales. B: selección documental aprobada; preflight de cuenta, permisos, condiciones, artefacto y recuperación pendiente. A IN_PROGRESS; C–G PROPOSED y NO-GO hasta gates. Sin cambios externos, frontend, DNS, gastos o publicación. Mantener último despliegue CP-WEB-042 y alcance comercial existente; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.3](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-047 — dominio corporativo (histórico; actualizado en CP-WEB-048):** CP-WEB-047: preflight técnico de Codex favorable condicionado para D (preview aislada), NO-GO operativo hasta autorización específica y cierre de controles A/B; publicación y DNS NO-GO. Snapshot remoto 824b027, npm run check PASS reportado con datos sintéticos, 14 archivos/4,079,623 bytes, mayor 1,402,089 bytes; guardas negativas PASS reportado. Código, lockfile y workflow corroborados por revisión remota; build/hash no reproducidos por agente. Arquitectura DEC-WEB-022 sin cambio; B sigue IN_PROGRESS por cuenta, plan, permisos y segregación pendientes. D–G y C no ejecutados. Herramientas interactivas solo capacidad general futura. Sin nuevos servicios, costos, DNS, código ni publicación; CP-WEB-042 preservado, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.4](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-048 — dominio corporativo (histórico; actualizado en CP-WEB-049):** CP-WEB-048: cuenta Cloudflare FRACXA diferenciada de la cuenta del laboratorio, bajo mismo perfil de usuario; Workers Free y Observability Free activos, USD 0 base, sin suscripción de pago ni método de pago visible en Billing. Perfil verificado, administrador autorizado activo y 2FA TOTP observado; custodia redundante de recuperación declarada por responsable, no auditada. Account home muestra pantalla inicial sin recursos visibles; inventario de dominios y Workers por listas específicas aún no corroborado. B: preflight técnico favorable CP-WEB-047 y controles de cuenta principales acreditados por capturas; confirmar inventario específico, alcance efectivo de permisos de despliegue y condiciones antes de D. A IN_PROGRESS con pendientes de Spaceship. D GO técnico condicionado, NO-GO operativo hasta gates A/B y autorización expresa. C/F y publicación NO-GO. Sin cambios DNS, código, publicación ni nuevos cargos reportados; cuenta separada preparada por responsable, sin creación de recursos por agente. DEC-WEB-022 vigente; laboratorio y sandbox previo sin intervención; WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.5](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-049 — dominio corporativo (histórico; actualizado en CP-WEB-050):** CP-WEB-049: WEB-009-A DONE para los controles administrativos acordados. Consulta ICANN/RDAP aportada por responsable: fracxa.com, clientTransferProhibited, NS de Spaceship concordantes, registro 15/12/2026 y vencimiento 15/12/2027, privacidad pública corroborada. Soporte humano de Spaceship confirmó el 15/12/2026 que la información de contacto ya está verificada y no requiere acción adicional. Responsable confirmó custodia privada del recibo original, responsabilidad administrativa/renovación/accesos y acceso privado al material de recuperación. No se auditó almacén, no se ensayó recuperación completa ni se designó segundo responsable; continuidad y recuperación operativa deberán revisarse antes de cambios críticos y en G. B IN_PROGRESS: cuenta FRACXA Free segregada y preflight técnico favorable condicionado; inventario específico Domains y Workers & Pages, permisos efectivos y condiciones pendientes. D GO técnico condicionado, NO-GO operativo hasta cierre B, comprobación de gates y autorización expresa; C/F y publicación NO-GO. Sin cambios de infraestructura, DNS, código, costos, permisos ni canales comerciales; CP-WEB-042 y DEC-WEB-022 preservados, WEB-019 fuera de alcance. [Plan maestro WEB-009 v1.6](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-050 — dominio corporativo (histórico; actualizado en CP-WEB-051):** CP-WEB-050: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Capturas del responsable en cuenta FRACXA: Domains sin zonas visibles, Workers & Pages (Show all) sin proyectos, subdominio fracxa.workers.dev asignado, consumo diario mostrado 0/100000 solicitudes y 0/200000 eventos de observabilidad; Cloudflare Access requiere configuración Zero Trust, no activada. Plan Free y facturación CP-WEB-048 preservados. Documentación oficial consultada 15/12/2026: assets estáticos sin cargo ni límite de solicitudes, 20000 archivos/versión, 25 MiB por archivo; 100000 invocaciones dinámicas/día Free, no límite de visitas estáticas. Objetivo USD 0 adicionales, condicionado al alcance estático y condiciones efectivas. Propuesta: responsable crea Worker aislado fracxa-preview tras autorización específica; token Editor de Worker individual existente para Codex si disponible, sin permisos globales, DNS o facturación. Creación exige Admin de producto; sin recurso/token creado ni prueba de permisos efectivos. B no cerrado; GO técnico condicionado para D, NO-GO operativo hasta verificar permisos/recuperación aplicable y autorización específica. Handoff Codex exclusivamente preparatorio; no cambios externos, código, workflows, gastos, DNS ni publicación. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.7](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-051 — dominio corporativo (histórico; actualizado en CP-WEB-052):** CP-WEB-051 / DEC-WEB-023: A DONE para controles acordados CP-WEB-049; B IN_PROGRESS. Codex reportó GO técnico local con Wrangler 4.173.1 y Node 22.23.5, clon aislado de 28361af, build/check, HTTP e integridad de 14 recursos, noindex, 404, Chrome y recuperación local PASS. Artefacto sintético anterior: 15 archivos (incluido _headers), 4,079,809 bytes; TAR 4,096,000 bytes, SHA-256 reportado dd2bf98839548d431fa01ae3be8c9e181cb9f3961a2783d16e6e001f33f6dd03. Solo loopback: WhatsApp real, Forms ficticio, aviso sintético; no apto para Internet. El responsable aprueba preview pública de ensayo con ambos CTA inactivos, preservando apariencia, identificación de ensayo/noindex y sin captación; autoriza adecuación local y nuevo paquete, no creación de Worker/token ni despliegue remoto. Nuevo hash/manifiesto, custodia privada recuperable fuera de /tmp, revisión visual y permisos efectivos pendientes. No se encontró credencial disponible para comprobar acceso. Creación neutra y token individual requieren autorización posterior y comprobación efectiva antes de desplegar; B no cerrado. D GO técnico local, NO-GO remoto; C/F y publicación NO-GO. Sin cambios de infraestructura, código canónico, workflows, DNS, costos ni canales comerciales. CP-WEB-042, DEC-WEB-022 y WEB-019 preservados. [Plan maestro WEB-009 v1.8](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-052 — dominio corporativo (histórico; actualizado en CP-WEB-053):** CP-WEB-052: A DONE para controles acordados; B IN_PROGRESS. Codex reporta fixture definitivo sin captación conforme DEC-WEB-023, compilado desde cfa062b en copia aislada con Node 22.23.5 y Wrangler 4.173.1; 6 grupos de pruebas PASS: compilación, ausencia de destinos Forms/WhatsApp incluso variantes codificadas, botones nativos inactivos y cero solicitudes externas/ventanas en pruebas 390/820/1440, navegación y aviso sintético identificado, HTTP/integridad/noindex/noarchive/404, recuperación local. TAR fracxa-CP051-fixture.tar de 4,096,000 bytes; 15 entradas (14 públicas y _headers), 4,079,131 bytes; SHA-256 reportado 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052. El responsable confirmó aceptación visual y aprobó guardar el kit en carpeta privada del servidor personal, fuera de Git público; ruta concreta, copia y verificación de hash persistente aún pendientes. No recompilar ni modificar el artefacto aceptado. Permisos efectivos, creación neutra y rollback remoto NOT_RUN. D GO técnico para solicitar creación futura del Worker neutro fracxa-preview; NO-GO operativo remoto hasta custodia y autorización específica de creación, comprobación de permisos y autorización de despliegue. C/F y publicación no autorizadas; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. Sin cambios de infraestructura ni código. [Plan maestro WEB-009 v1.9](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-053 — dominio corporativo (histórico; actualizado en CP-WEB-054):** CP-WEB-053: el responsable autoriza reutilizar el repositorio privado corporativo existente xava-corporate-memory para custodia del kit técnico sanitizado CP-WEB-052, en subárbol separado technical-archive/WEB-009/CP-WEB-052. Sustituye la propuesta de carpeta privada del servidor como destino remoto; conservar copia local persistente controlada. Visibilidad privada y acceso autorizado corroborados, excepción acotada de binarios y destino documental preparados en repositorio privado; carga y recuperación remota pendientes. No ampliar colaboradores o permisos: las carpetas no son fronteras de acceso en GitHub. No copiar datos jurídicos/personales, originales, secretos ni artefactos privados al repo público; no habilitar CI/Pages o sincronización. Fixture aceptado CP-WEB-052 intacto; B IN_PROGRESS, D remoto NO-GO. No autoriza Worker, token, despliegue, DNS ni cambio de infraestructura. CP-WEB-042 y DEC-WEB-022/023 preservados. [Plan maestro WEB-009 v1.10](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-054 — dominio corporativo (histórico; actualizado en CP-WEB-055):** CP-WEB-054: custodia remota del fixture aceptado CP-WEB-052 PASS según informe Codex compartido por responsable; PR privado #2 integrado en main (fae8b11f7203ba54df9c372eed167d6329ec939f). Agente documental contrastó visibilidad private, commit, PR y cuatro cambios exclusivamente en subárbol técnico autorizado (TAR, manifiesto, kit comprimido y README); no descargó binarios ni reprodujo pruebas. Codex reporta TAR de 4,096,000 bytes idéntico al original, SHA-256 06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052, extracción limpia 15/15 entradas conformes al manifiesto remoto y 20/20 archivos del kit coincidentes con originales; solo normalización de metadatos del contenedor exterior. Privacidad antes/después y revisión de contenido sin secretos/datos personales según informe, sin acceso jurídico ni ampliación de permisos. Original conservado en /tmp; segunda copia local persistente pendiente de ruta autorizada, no confundir con custodia remota ya acreditada. No repetir compilación, custodia remota ni auditorías satisfactorias. A DONE para controles acordados; B IN_PROGRESS por permisos efectivos y recuperación aplicable. D GO técnico para solicitar autorización específica de creación neutra, NO-GO operativo remoto. Responsable prefiere ejecución técnica por Codex, no manual por defecto; acceso autorizado requerido, no inferir autorización de creación, token, despliegue, DNS o gasto. C/F y publicación NO-GO; CP-WEB-042, DEC-WEB-022/023 y WEB-019 preservados. [Plan maestro WEB-009 v1.11](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-055 — dominio corporativo (histórico; actualizado en CP-WEB-056):** CP-WEB-055: creación neutra de fracxa-preview autorizada expresamente y PASS reportado por Codex en cuenta FRACXA. URL HTTPS https://fracxa-preview.fracxa.workers.dev/ devuelve 200, texto de ensayo y noindex; versión inicial de retorno registrada, tráfico 100%, USD 0 adicionales según Codex. B IN_PROGRESS: credencial temporal de creación revocada y Worker accesible después (evidencia del responsable); comprobar acceso Editor limitado y controles de recuperación aplicables; D IN_PROGRESS — Worker neutro creado, despliegue del fixture NO-GO hasta autorización separada. No se ha desplegado el paquete aceptado ni autorizado DNS, dominio o producción. Cuota de cinco horas inferior al 10% según último aviso: parar ejecución técnica y retomar con cuota suficiente. Custodia remota CP-WEB-054 conservada; no repetir pruebas ni recompilar. Copia local persistente sigue pendiente. Pages CP-WEB-042, WEB-019 y gates C/E/F/G preservados. [Plan maestro WEB-009 v1.12](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-056 — dominio corporativo (histórico; actualizado en CP-WEB-057):** CP-WEB-056: acceso Individual Workers Editor limitado a fracxa-preview, lectura y escritura efectivas PASS según Codex; ensayo remoto sin captación desplegado, retorno a versión neutra y restauración exacta PASS. Preview https://fracxa-preview.fracxa.workers.dev/ activa; D DONE para el ensayo sin captación; aceptación visual confirmada por responsable (DOM-E49). B IN_PROGRESS: controles técnicos del ensayo acreditados; copia local persistente aún pendiente de ruta autorizada, conservar custodia remota CP-WEB-054; credencial Editor temporal eliminada según confirmación del responsable (DOM-E50). No repetir build, despliegue ni rollback sin motivo. C/F/G PROPOSED; E READY para candidato local bajo DEC-WEB-024, excepción WEB-008 limitada a migración intermedia autorizada; DNS/hostname/publicación efectiva pendientes de autorización específica. Pages CP-WEB-042 y WEB-019 preservados. Costo adicional previsto USD 0 bajo Workers Free, no facturación auditada. [Plan maestro WEB-009 v1.14](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-057 — preflight inicial (histórico; ver seguimiento):** CP-WEB-057: E REVIEW — candidato productivo CP-WEB-042 reconstruido y QA técnico PASS según Codex, 14/14 archivos idénticos al contenido servido por Pages; aceptación local y custodia persistente pendientes. C IN_PROGRESS — preflight público PASS, TTL autoritativo padre DS 86400 s y NS 172800 s; inventario de panel, función de A del ápice, retirada DS manteniendo firma y alta DS externo pendientes. NO-GO cambios DS/NS, creación de recursos y publicación hasta controles/autorizaciones específicas. B IN_PROGRESS copia local fixture pendiente; D DONE ensayo aceptado; F/G PROPOSED. DEC-WEB-024 vigente, sin nuevas funcionalidades. No repetir build ni consultas acreditadas salvo revalidación necesaria antes de cambio; preservar Pages, preview y WEB-019. [Plan maestro WEB-009 v1.15](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-057 — intento productivo (histórico; ver cierre técnico):** CP-WEB-057 — seguimiento 16/12/2026: candidato local aceptado por responsable; zona fracxa.com incorporada a Cloudflare Free, NS asignados josephine.ns.cloudflare.com y kai.ns.cloudflare.com, delegación original sin cambio reportado. Worker separado fracxa-production creado, Editor individual temporal creado. Primer despliegue FAIL de integridad remota en assets/calle-BqSKWme6.webp; retorno seguro PASS a versión inicial Hello World, 100% tráfico según Codex. E BLOCKED para activación hasta diagnóstico y nueva validación autorizada; candidato local aceptado no invalidado por sí mismo. C IN_PROGRESS zona preparada, transición DS/NS NO-GO; F/G PROPOSED; B IN_PROGRESS custodia persistente no confirmada. D DONE. No recompilar, cambiar proveedor, DNS o preview; no reactivar versión fallida sin autorización específica. DEC-WEB-024 vigente. [Plan maestro WEB-009 v1.16](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-057 — cierre técnico histórico (ver CP-WEB-058):** CP-WEB-057 — cierre técnico 16/12/2026: custodia persistente PASS, candidato 14/14, fixture 15/15 y kit de recuperación con hash original según Codex. E BLOCKED para activación: causa de diferencia remota indeterminada; comparación local/TAR/Pages idéntica, evidencia HTTP de fallo no conservada. Worker productivo permanece Hello World versión inicial 73ca33d6-29b6-450f-90c1-308c65a47e7a al 100%; versión fallida 9024b707-2204-4681-b446-8b8d85d2f33a existe, URLs específicas deshabilitadas. D DONE, C IN_PROGRESS zona Free preparada, DS/NS NO-GO, F/G PROPOSED. B custodia acreditada, conservar IN_PROGRESS hasta cerrar controles aplicables sin inferir otros gates. Cuota 20% cinco horas/54% semanal al cierre; suspender ejecución técnica, revocar Editor temporal (pendiente de confirmación). Próximo: con cuota suficiente y autorización específica, prueba acotada de la versión existente, guardar cuerpo/cabeceras de imagen y retornar a estado seguro; no recompilar, no redesplegar sin causa, no cambiar DNS ni preview. DEC-WEB-024 vigente. [Plan maestro WEB-009 v1.16](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-058 — validación productiva (histórico; ver transición):** CP-WEB-058 — 16/12/2026: candidato productivo PASS técnico remoto, versión existente 9024b707-2204-4681-b446-8b8d85d2f33a activa 100% en https://fracxa-production.fracxa.workers.dev/ según informe Codex. 14/14 archivos idénticos al TAR, 404, QA responsive, privacidad v1.1, CTA y noindex limitado al hostname técnico PASS; causa histórica de diferencia WebP indeterminada/no reproducida, bloqueo de integridad levantado. E REVIEW — aceptación visual remota confirmada; QA final tras vincular dominio pendiente; B REVIEW — controles técnicos y custodia PASS, cierre de acceso temporal y revisión de condiciones aplicables pendientes; D DONE; C IN_PROGRESS zona Free preparada, GO preparación, NO-GO retirada DS/cambio NS; F/G PROPOSED. Versión inicial de retorno disponible, no se repite ciclo de recuperación. Cuota 92% cinco horas/52% semanal a 21:32 UTC; costo adicional previsto USD 0. DEC-WEB-024 vigente; preservar Pages, preview y WEB-019. No iniciar corte sin autorización específica y resolver continuidad de firma/NS anterior, revalidar TTL .com. [Plan maestro WEB-009 v1.17](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-058 — espera DS (histórico; ver CP-WEB-059):** CP-WEB-058 — transición iniciada, DOM-E64: responsable ejecutó desactivación DNSSEC en Spaceship después de conocer riesgo residual; captura muestra Deshabilitado y NS Spaceship. Consultas directas a a.gtld-servers.net y b.gtld-servers.net 16/12/2026 21:53:34 UTC (15:53:34 Monterrey) NOERROR, aa, ANSWER 0 para DS, SOA .com TTL 900. Retirada DS PASS en ambos puntos observados; no implica ausencia en todos los resolvers. C IN_PROGRESS espera TTL DS anterior 86400 s; no cambiar NS antes del 17/12/2026 21:53:34 UTC (15:53:34 Monterrey), referencia operativa redondeada 15:54 local, previa revalidación y autorización específica. Mantener DNSSEC deshabilitado y NS actuales; no publicar nuevo DS. B REVIEW, D DONE, E REVIEW QA remoto y aceptación PASS, QA final dominio pendiente; F/G PROPOSED. DEC-WEB-024 vigente, candidato técnico activo según último informe; preservar Pages/preview/WEB-019. Cierre Editor productivo confirmado por responsable (DOM-E65). [Plan maestro v1.17](product/WEB-009-DOMAIN-HOSTING.md).

**CP-WEB-059 — estado al cierre (histórico; ver CP-WEB-060):** precontrol PASS DOM-E66/67; responsable cambió NS en Spaceship y confirmó guardado DOM-E68. DOM-E69: padre .com a/b confirma josephine.ns.cloudflare.com y kai.ns.cloudflare.com, TTL 172800 s, DS ausente, NOERROR, a las 22:17:21 UTC (16:17:21 Monterrey). DOM-E70: Cloudflare Free sigue Pending, verificación solicitada y en curso; no implica propagación global ni zona Active. WEB-009 A DONE; B REVIEW controles/custodia PASS, condiciones aplicables pendientes; C IN_PROGRESS delegación PASS, activación y DNSSEC pendientes; D DONE; E REVIEW QA remoto/aceptación CP-WEB-058 PASS, QA dominio pendiente; F/G PROPOSED. Mantener NS nuevos, sin DS nuevo hasta al menos 19/12/2026 22:17:21 UTC (16:17:21 Monterrey; referencia operativa 16:18), previa revalidación y autorización específica. Próximo: comprobar Overview Active, entonces autorización específica para asociar www al Worker existente y configurar redirección apex/HTTPS/QA, sin esperar TTL NS para web intermedia bajo DEC-WEB-024. No repetir cambio NS, rebuild, deploy ni pruebas acreditadas; preservar Pages/preview/WEB-019. DEC-WEB-025 vigente. Publicación no confirmada. [Plan maestro v1.18 y reanudación](product/WEB-009-DOMAIN-HOSTING.md#cp-web-059--delegación-confirmada-y-activación-pendiente-2026-12-17).

**CP-WEB-060 — estado al cierre (histórico; ver CP-WEB-061):** Cloudflare Free Active; www.fracxa.com asociado a fracxa-production existente; acceso público observado y transporte/redirecciones PASS a 23:11:50–51 UTC (17:11:50–51 Monterrey). Apex A 192.0.2.0 Proxied Auto, www Worker Proxied Auto, sin A de parking visibles; regla FRACXA - Root to WWW 301 preserva ruta/query, Always Use HTTPS ON, certificados activos. A DONE; B REVIEW (condiciones aplicables pendientes), C IN_PROGRESS (delegación/Active PASS, DNSSEC pendiente), D DONE, E REVIEW (QA final funcional/externo/indexación pendiente), F IN_PROGRESS (asociación y transporte PASS, aceptación formal y gates restantes pendientes), G PROPOSED. Publicación intermedia operativa, no Production v1.0 ni WEB-009 DONE. Próximo: QA acotado al hostname y aceptación explícita; DNSSEC solo después del 19/12/2026 22:17:21 UTC (16:17:21 Monterrey; referencia 16:18), revalidación y autorización específica. Mantener NS, Worker, Pages/preview y WEB-019; no rebuild, redeploy ni repetir PASS sin causa. DEC-WEB-024/025 vigentes. [Plan maestro v1.19 y reanudación](product/WEB-009-DOMAIN-HOSTING.md#cp-web-060--publicación-intermedia-y-validación-https-2026-12-17).

**CP-WEB-061 — estado al cierre (17/12/2026; histórico):** URL https://www.fracxa.com/ registrada en Meta y dominio raíz fracxa.com Verificado mediante TXT DNS (DOM-E80–84). Cloudflare: apex A 192.0.2.0 Proxied Auto, www Worker fracxa-production Proxied Auto, TXT apex `facebook-domain-verification=[valor omitido]`, DNS only, Auto; conservar los tres. Verificación jurídica diferida: responsable confirma acta constitutiva en trámite; Meta exige documento oficial, no se envió. No implica verificación empresarial, resolución WhatsApp/Kapso ni ampliación comercial. CP-WEB-060 conserva PASS transporte; A DONE, B REVIEW, C IN_PROGRESS (DNSSEC pendiente), D DONE, E REVIEW, F IN_PROGRESS, G PROPOSED. Próximo: QA final acotado y aceptación formal; DNSSEC no antes de 19/12/2026 22:17:21 UTC (16:17:21 Monterrey; operativo 16:18), previa revalidación y autorización específica. No repetir TXT/Meta, NS, build ni deploy sin causa. [Plan maestro v1.20 y reanudación](product/WEB-009-DOMAIN-HOSTING.md#cp-web-061--verificación-del-dominio-corporativo-ante-meta-2026-12-17).
