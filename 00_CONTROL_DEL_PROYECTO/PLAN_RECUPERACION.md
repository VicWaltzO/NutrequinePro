# Plan de recuperación

La fuente histórica íntegra de ORG-01 queda en `07_ARCHIVO_HISTORICO/NQP26-ORG-01_RESPALDO_TEMPORAL/`, excluida de Git. La matriz de migración y el manifiesto registran origen, destino, SHA-256 y estado sin exponer valores privados. Para recuperar un documento, comprobar el hash inventariado y copiar desde el archivo preservado; no sobrescribir variantes.

Para recuperar código, usar commits locales conocidos (`df35545` línea base técnica y commit documental posterior). Para bases empresariales activas, seguir su procedimiento privado de backup/restore; este plan no abre, copia ni restaura esas bases. No limpiar ni eliminar respaldos, ramas o worktrees existentes.
