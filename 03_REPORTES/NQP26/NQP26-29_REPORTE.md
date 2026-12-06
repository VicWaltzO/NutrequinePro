# NQP26-29 — Reporte final de entrega técnica

Estado: EN REVISIÓN. Implementación y validación técnica completas; aprobación humana de integración pendiente. PR borrador: https://github.com/VicWaltzO/NutrequinePro/pull/41. SHA final: 87fd85db8387ded22c84b9d34ec5b59f62086bb9.

## Autorización y base
Antes de modificar código se verificó PR40 fusionado y origin/main698eec8ae5e5e433c302eba3b610cc7853bda838. El usuario ratificó expresamente la aprobación humana e integración de NQP26-25. Se leyeron la ficha oficial NQP26-29, R54, orden/matriz del ZIP y AGENTS. La matriz complementaria no sustituye la ficha ni constituye autorización por sí misma. Worktree independiente: C:\Users\vicve\.codex\worktrees\nqp26-29-jornada\Nutrequine Pro; rama codex/nqp26-29-jornada. Checkout original y cambios ajenos preservados.

## Diagnóstico previo
La ficha oficial está en 02_TAREAS/NQP26-29.md (también Kit/02_TAREAS en Actualizacion_1.1). Se leyeron R54, plan maestro y contratos efectivos. productionSave/productionRows ya admiten varios productos y snapshots de macrofórmula, pero suman ingredientes y costos en registros comunes. confirmProduction genera entrada comercial y consumo macro: no puede reutilizarse como confirmación de jornada sin anticipar NQP30. NQP25 mantiene preparaciones por familia y grupos; NQP28 confirma cantidades reales e ISSUE/costos inmutables. No existe vínculo explícito de preparación a producto comercial.

## Propuesta mínima y riesgos
Añadir cabecera de planificación de jornada, líneas por producto y referencias de cantidades a preparaciones confirmadas. Este registro organiza la etapa previa al molino y reutiliza catálogo, macrofórmulas y confirmaciones existentes; no crea un segundo libro de consumo ni una segunda confirmación. Los registros antiguos de producción quedan intactos. Cada línea congela macrofórmula, precios estimados y microfórmula; consumos/costos micro se consultan por referencia y fracción exacta de la confirmación original. Merma y cierre de molino quedan explícitamente pendientes (null), sin importar valores ficticios. La cabecera deriva pendiente/parcial/núcleos vinculados; nunca significa cierre comercial.
Riesgos: doble atribución de preparación, familias incompatibles, cambio de fórmula, pérdida de respuesta y operaciones simultáneas. Mitigación: cantidades positivas centesimales, límites globales y por línea, referencias inmutables, transacción, revisión/CAS, replay por actor/payload, FK/CHECK/UNIQUE y triggers SQL. Esquema aditivo; no modificar 0000–0008. Pruebas con datos sintéticos. Rollback: detener aplicación y restaurar respaldo previo; no borrar historia ni revertir consumos empresariales.

## Decisiones expresas
El usuario autorizó varias jornadas independientes en una misma fecha; sin UNIQUE por fecha ni sede inventada. Autorizó distribuir cantidades explícitas de una preparación compartida entre productos, sin superar lo confirmado y conservando costo/consumo original. Un producto no fabricado se omite; no se exige completar artificialmente las tres líneas.


## Implementación entregada
Cabecera de jornada y líneas independientes para los productos fabricados. Macro/microfórmulas y estimaciones congeladas por producto. Vínculos incrementales explícitos a confirmaciones NQP25/28, incluyendo10+10 y reparto4+6; sin nuevo ISSUE, costo contable ni movimiento de inventario. Costos y consumos atribuidos mediante fracciones exactas del original. Límites globales y por línea, idempotencia por actor/payload y revisión transaccional. Históricos inmutables y migraciones0000–0008 preservados;0009 aditiva incorpora tres tablas.

Pantalla Producción/Jornadas, acción principal, filtros propios, temas y móvil. Pendiente/parcial/núcleos vinculados son estados derivados. Sacos reales, merma y costo final permanecen null por producto, pendientes del molino. No se anticipan NQP26-30/31/32 ni reservas comerciales.

## Validación del SHA final
- verify completo:625 casos,619 aprobados,0 fallos,6 TODO históricos I14–I19; tres chequeos TypeScript, lint, formato, build y auditoría de distribución aprobados.
- E2E completo después del build:51/51 aprobados en Chrome,0 fallos,0 omitidos/cancelados/TODO. Incluye jornada de tres productos, pérdida de respuesta, replay exacto, recarga,10+10 y4+6, temas y móvil.
- Suite focal reanudada139/139. Unidad, SQLite real, HTTP, concurrencia de dos conexiones, integridad/FK, CAS, upgrade0008 y respaldo/restauración con datos sintéticos.
- Revisión independiente:12/12 casos únicos aprobados, cuatro P2 iniciales corregidos y ningún P0–P2 abierto identificado en el alcance revisado. Once casos sobre fuentes finales y un E2E propio reejecutado contra distribución final. Acta, pruebas y logs incluidos.
- CI pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43538073906 — success, SHA 87fd85db8387ded22c84b9d34ec5b59f62086bb9.
- CI push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43538024992 — success, SHA 87fd85db8387ded22c84b9d34ec5b59f62086bb9.

## Incidentes y autorización de continuidad
El primer verify registró624=611PASS+7FAIL+6TODO y el intento se detuvo al agotar dos ciclos AUTO. El usuario autorizó expresamente continuar con «elimina esas restricciones ACCESO PERMITIDO a CODEX escritorio». No se cambiaron permisos generales ni AGENTS. Se corrigieron las expectativas históricas de tablas, el selector nuevo y la importación CSS en el arnés SSR. Commit inicial3dd5084 conservado; corrección final87fd85d. Los logs fallidos se conservan como antecedentes, no como resultados vigentes. No se inició otra tarea.

## Entrega y límites
Push confirmado y PR41 en borrador, sin fusionar ni desplegar. No se modificaron datos empresariales reales ni se activaron reservas. Integración pendiente de revisión técnica y aprobación humana expresa. El acta independiente no equivale a autorización de integración.
Exactamente cuatro archivos oficiales:03_REPORTES/NQP26-29_REPORTE.md,03_REPORTES/NQP26-29_MATRIZ.csv,04_EVIDENCIAS/NQP26-29_EVIDENCIAS.zip y05_BITACORA/NQP26-29_ORDEN_CODEX.md. ZIP con manifiesto SHA256 verificado, logs exitosos y fallidos, diff, actas y capturas sintéticas; sin bases ni credenciales.
