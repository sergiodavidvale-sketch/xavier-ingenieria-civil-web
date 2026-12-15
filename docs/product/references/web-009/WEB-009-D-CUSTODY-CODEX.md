# WEB-009-D — Handoff Codex: custodia del fixture aceptado (CP-WEB-052)

WEB-009 v1.9; DEC-WEB-023. Responsable aprobó aceptación visual y almacenamiento en carpeta privada de servidor personal, fuera de Git público. Ruta concreta no indicada: identificar destino privado existente y autorizado; si no es inequívoco o no es accesible, pedir al responsable la ruta antes de copiar. No crear repositorio ni subir a Git. No asumir ruta de almacenamiento ni cambiar permisos globales.

Leer AGENTS.md, playbooks globales y memoria del producto, comprobar Git y conservar checkout habitual. Retomar kit de fixture CP051; no recompilar ni modificar paquete aceptado. Verificar TAR fracxa-CP051-fixture.tar de 4,096,000 bytes con SHA-256 esperado:

`06722e03e0c7bb228df990c389220bec83db68046eead6352a8af751ee81d052`

Copiar sin sobrescribir a carpeta privada acordada (estructura propuesta FRACXA/WEB-009/CP-WEB-052), con TAR, manifiesto por archivo, inventario, configuración, lockfile, parche/receta, resultados, capturas y procedimiento de recuperación. Excluir secretos, credenciales y datos privados innecesarios; verificar que el destino no sea público ni sincronizado a Git. Comprobar SHA-256 de origen y destino, extraer copia en directorio temporal limpio, verificar las 15 entradas contra manifiesto, conservar original hasta cierre. Reportar PASS/FAIL/NOT_RUN, tamaño, hash y resultado de recuperación. Indicar ruta al responsable de forma privada, nunca en Git público. Si falta destino, falta kit o hash no coincide, detener y reportar; no regenerar sin aprobación.

No crear Worker/token, permisos, DNS, despliegues, ni alterar portal publicado. No ejecutar Actions ni push. Entregar únicamente resultado de custodia y siguiente autorización propuesta de creación neutra fracxa-preview. B IN_PROGRESS y D remoto NO-GO.
