# Revisión independiente inicial — Jornada de producción

Fecha: 2026-11-13. Revisor: agente independiente, sin editar implementación ni ejecutar commit, push, merge o datos reales.
Base: 698eec8ae5e5e433c302eba3b610cc7853bda838. Revisión sobre cambios locales del worktree nqp26-29-jornada; todavía sin SHA final.

## Dictamen inicial
Tres hallazgos P2 abiertos; ningún P0/P1 identificado en el alcance inspeccionado. Un cuarto P2 (líneas null producen TypeError) fue comunicado y ya estaba corregido al ejecutar la prueba independiente: ahora produce DomainError.

1. **P2 — Peso previsto truncado a sacos completos**. `app/features/produccion/domain/journeys.mjs:77` copia `snapshot.commercial_weight_kg`, que procede de `productionYield` y excluye sobrante de saco. Una línea de 0.01 núcleo para un producto de1000kg/núcleo queda con `planned_weight_grams=0`, aunque la cantidad teórica de encargo son10000g. Guardar el peso comercial teórico proporcional en esta fase y dejar rendimiento/merma para NQP30.
2. **P2 — Una vinculación parcial impide completar con la misma preparación**. `journeys.mjs:120` y el índice `journey_line_preparation_unique` impiden un segundo enlace al mismo par línea/preparación. Caso: plan10 y preparación confirmada10; se vinculan4 y luego los6 restantes, pero el segundo comando se rechaza y no hay edición/reversión disponible. Permitir incrementos auditados e inmutables con límites de suma y request_id, o una alternativa explícita segura que conserve historial.
3. **P2 — Persistencia permite cabecera/estimaciones históricas inválidas**. `app/drizzle/0009_production_journeys.sql` valida identidades y composición de fórmula, pero no fecha/timezone de cabecera ni los campos calculados de `macro_estimate`. Se reprodujo persistiendo un outcome nuevo con `date='not-a-date'`, `macro_estimate[0].grams=-999` y `estimated_cents=-123456`; la transacción fue aceptada y luego los registros son inmutables. El riesgo se limita al puerto de persistencia/escritura SQL interna, no se demostró un payload HTTP público capaz de fabricarlo. Añadir validación independiente de integridad de nuevos registros y protecciones SQL pertinentes.

## Pruebas propias
Archivo externo `independent.test.mjs`, log `initial.log`. Siete pruebas de investigación ejecutadas:7/7 reproducen el resultado esperado por el revisor. Este conteo NO equivale a siete criterios funcionales aprobados: tres pruebas comprueban los defectos anteriores.
- Validación de línea null (corregida): DomainError.
- Peso previsto decimal (defecto reproducido).
- Preparación compartida4+6: conservación exacta de costos racionales y de ISSUE/libros históricos; cabecera parcial cuando otra línea carece de núcleos.
- Bloqueo de completar vínculo4+6 al mismo producto (defecto reproducido).
- SQL/persistencia de fecha y estimación negativas (defecto reproducido).
- Planificación sin cambios en tablas de inventario, ventas, gastos y otros libros; cierre/merma/costo finalnull.
- Concurrencia real con dos conexiones SQLite, dos runCommand compitiendo por la misma preparación confirmada10: un éxito, un rechazo, un único vínculo y ningún cambio en ISSUE/libros.

Se inspeccionaron dominio, esquema/migración0009, integración de comandos/persistencia, tipos e interfaz. No se ejecutó E2E visual del navegador en esta revisión inicial. No se verificó CI ni SHA final. Se requiere reevaluación después de las correcciones.
