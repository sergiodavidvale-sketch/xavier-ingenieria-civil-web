# Registro de contenido, medios y autorización editorial

**Estado:** plantilla y proceso propuestos — no hay aquí material real recibido o aprobado para publicar.

## Política

La identidad y los textos se revisan antes de su incorporación. No atribuir renders conceptuales, fotografías de terceros ni experiencia individual a obras de la empresa sin verificar alcance, autoría y permiso. Diferenciar render, visualización, fotografía de obra y video. Evitar domicilios privados, datos personales de terceros, credenciales, expedientes y metadatos sensibles. El Git público solo contendrá materiales aprobados para publicación y derivados web; el material bruto/no autorizado se mantendrá en almacenamiento privado controlado. El archivo de medios privado no es el repo jurídico por defecto.

## Flujo de ingesta

Recepción en ubicación privada → inventario y clasificación → verificación de origen/derechos/contexto → autorización → selección y edición de derivados → optimización (formatos/resolución/peso, subtítulos si aplica, alt) → preview → aprobación editorial → publicación → revisión/retiro.

No subir videos pesados o material original automáticamente a Git; decidir almacenamiento/entrega/CDN en fase P2/P4 según volumen, costos y derechos. No usar enlaces privados como URL pública.

## Registro público-safe (no incluir nombres de clientes no autorizados)

| ID | Tipo | Estado | Ubicación/uso previsto | Fuente pública / evidencia de aprobación | Derivado / alt / fecha |
|---|---|---|---|---|---|
| AST-DEMO-001 | Topografía conceptual | DEMO_ONLY | Hero / fallback | README V4-B | src/assets/xava-hero-topography-demo.webp |
| AST-DEMO-002 | Render conceptual | DEMO_ONLY | Hero/storytelling | README V4-B | src/assets/xava-render-demo.webp |
| AST-DEMO-003 | Estructura conceptual | DEMO_ONLY | Hero | README V4-B | src/assets/xava-hero-structure-demo.webp |
| AST-DEMO-004 | Infraestructura conceptual | DEMO_ONLY | Hero | README V4-B | src/assets/xava-hero-infrastructure-demo.webp |

Para material real, crear AST-NNN con tipo, procedencia, propiedad/licencia y autorización (referencia no sensible), descripción verificada, proyecto relacionado, estado RECEIVED_PRIVATE/VERIFIED/APPROVED/PUBLISHED/WITHDRAWN, formato, versión optimizada, alt/caption y fecha de publicación. Registrar permisos reales en custodia privada; no publicar contratos o consentimientos.

## Ficha de proyecto / caso

PRJ-NNN; nombre autorizado; servicio; necesidad; alcance ejecutado por la empresa vs terceros; solución; ejecución; resultado verificable; ubicación publicable; fecha/período; medios asociados; evidencia de aprobación; fecha de revisión. Si aún no hay casos corporativos verificables, usar capacidades verificadas y etiquetar cualquier material conceptual; no inventar trayectoria.

## Datos corporativos

Marca, descriptor, logo, colores, textos, datos de contacto comerciales, cobertura y razón social publicable tienen estado por campo (PROPOSED/VERIFIED/APPROVED/PUBLISHED). No importar perfiles de accionistas ni datos del expediente notarial. Consultar estado corporativo privado solo cuando el dato sea necesario y trasladar únicamente lo autorizado para publicación.

| Campo | Valor | Estado | Nota |
|---|---|---|---|
| Marca corporativa y producto digital | FRACXA | APPROVED | Decisión del usuario 2026-12-09; corresponde nominalmente con FRACXA, S.A. de C.V. sin acreditar su estado jurídico |
| Identidad visible de V4-B | XAVA Ingeniería Civil | DEMO_BASELINE | Histórica; se conserva sin cambios de frontend hasta una fase aprobada |
| Propuesta anterior | FRAXA | SUPERSEDED | Sustituida por FRACXA el 2026-12-09 |

## WEB-004 · Preview v0.2 · 2026-12-09

Ocho derivados WebP en [src/assets/fracxa](../../src/assets/fracxa/). Origen: seis composiciones generadas con la herramienta nativa imagegen. Estado DEMO_ONLY. La selección editorial está autorizada para revisión demostrativa pública por CP-WEB-009, no para portafolio real; las personas, edificios y calles representados son ficticios.

| Recurso | Archivo | Consigna de generación y usos |
|---|---|---|
| H01 | topografia.webp | Topógrafo con EPP y estación total, parcela industrial del norte de México y cerros al fondo. Primera escena y fallback del hero. |
| H02 / S01 | planeacion.webp | Mesa de proyecto iluminada por una ventana, manos contrastando planos y maqueta de un edificio comercial de tres plantas. Hero y tarjeta Proyectos. |
| H03 / S03 / D01 | nave.webp | Pórticos de acero de una nave de una planta, cimentaciones y losa a escala industrial moderada. Hero, Construcción y escenario industrial. |
| H04 / D03 | calle.webp | Calle de barrio, guarnición, drenaje y compactación de pavimento entre viviendas. Hero y escenario urbano. |
| S02 / D02 | supervision.webp | Supervisión con nivel de burbuja sobre dintel de concreto en remodelación residencial. Servicio y escenario de adecuación. |
| N01–03 | plano.webp, modelo.webp, ejecucion.webp | Tríptico del mismo edificio comercial de tres niveles: dibujo axonométrico sobre papel, modelo terminado y estructura con mampostería parcial. Recorte por panel para conservar cámara, volumen y acceso en esquina. |

Dirección compartida: fotografía editorial horizontal, luz natural diurna, saturación moderada, materiales de acero, concreto y suelo, contexto constructivo mexicano plausible, sujetos centrados para recorte responsive, sin texto ni marcas. Las etapas conceptuales ilustran geometría, sin valor de plano ejecutivo.
