# WEB-009-D — Handoff Codex: custodia del fixture aceptado (v1.1)

CP-WEB-053 | WEB-009 v1.10 | DEC-WEB-023. El responsable autorizó reutilizar el repositorio privado existente `sergiodavidvale-sketch/xava-corporate-memory`, rama canónica main, subárbol `technical-archive/WEB-009/CP-WEB-052/`. Esta instrucción sustituye la propuesta de carpeta del servidor como destino remoto de CP-WEB-052; no crear otro repo. La ficha de destino y política técnica ya están preparadas, carga pendiente.

## Operación autorizada

1. Leer reglas globales y del repo web; verificar estado Git. Recuperar kit existente sin recompilar ni alterar el TAR. Leer únicamente reglas operativas necesarias del repo privado (AGENTS.md, SECURITY.md, technical-archive/README.md y ficha CP052), respetar su protocolo. No leer/copiar expedientes personales ni conceder permisos adicionales; usar la cuenta autorizada existente y acceso por ruta si viable. Si no se confirma visibilidad private, acceso autorizado o alcance, detener.
2. Confirmar TAR `fracxa-CP051-fixture.tar`, 4,096,000 bytes y SHA-256 `06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052`; comprobar manifiesto de 15 entradas. Revisar kit completo por datos sensibles, secretos, credenciales, información comercial privada, metadatos y capturas. Si el TAR contiene información no autorizada, detener sin modificarlo. Excluir únicamente anexos sensibles no indispensables, informar, no alterar hash del TAR.
3. Conservar copia local persistente controlada fuera de /tmp y Git público; no eliminar original. Si destino local no acordado o disponible, reportarlo sin inventar ruta. Cargar el kit sanitizado en rama de trabajo del repo privado, bajo el subárbol autorizado, con TAR, manifiesto, inventario, configuración, lockfile, parche/receta, pruebas, capturas sanitizadas y recuperación. No sobrescribir ficha ni archivos ajenos; actualizar ficha con evidencias. No copiar expediente jurídico. Revisar diff, crear PR y proceder con integración documental/técnica autorizada únicamente si alcance exacto y privacidad verificados; no habilitar CI/Pages ni cambiar permisos. Si flujo seguro no disponible, detener y reportar.
4. Recuperar el TAR y manifiesto desde el commit remoto integrado, no desde copia local; verificar mismo tamaño y SHA-256, extraer en directorio limpio y cotejar 15 entradas. Verificar privacidad posterior, reportar PASS/FAIL/NOT_RUN, commit, integridad y recuperación. No publicar rutas privadas ni secretos en Git público.

## Parada

No crear Worker/token, modificar permisos, DNS, desplegar, alterar portal, ejecutar Actions o modificar el repositorio web. Push/PR autorizado exclusivamente para kit sanitizado en repo privado. No sincronizar repositorios. B IN_PROGRESS; D remoto NO-GO. Entregar informe breve de custodia y detenerse antes de infraestructura. No declarar respaldo completo si falta recuperación remota.

## Cierre remoto CP-WEB-054 (2026-12-15)

Custodia remota PASS reportado y PR #2 contrastado; este handoff queda histórico para la carga. No volver a ejecutar salvo necesidad de recuperación. Copia local persistente sigue pendiente de ruta autorizada; conservar original. No autoriza infraestructura. [Evidencias](README.md#cp-web-054--custodia-remota-2026-12-15).
