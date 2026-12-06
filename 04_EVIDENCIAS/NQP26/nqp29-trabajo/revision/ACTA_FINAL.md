# Acta final de revisión independiente — NQP26-29

**Fecha:** 2026-11-13 (America/Bogota).
**SHA revisado:** `87fd85db8387ded22c84b9d34ec5b59f62086bb9`.
**Base funcional:** `698eec8ae5e5e433c302eba3b610cc7853bda838`.
**Worktree:** `C:\Users\vicve\.codex\worktrees\nqp26-29-jornada\Nutrequine Pro`.

## Dictamen
**CONFORME DENTRO DEL ALCANCE REVISADO. Sin P0–P2 abiertos identificados.** Las cuatro incidencias P2 iniciales están corregidas en los casos reproducidos. No es una garantía de ausencia absoluta de defectos, validación nutricional, aprobación humana ni autorización de integración/despliegue.

Se comprobaron HEAD y árbol limpio antes y después de la última prueba independiente. No se editó implementación desde esta revisión. Se conservan las actas y fallos anteriores como antecedentes; el bloqueo por ciclos fue seguido por una autorización expresa de continuidad comunicada por el autor. No se borran ni se reclasifican como exitosas las ejecuciones que fallaron.

## Alcance técnico inspeccionado
Planificación mediante una cabecera y líneas independientes de producto; identidades del catálogo y macro/microfórmulas; snapshots y estimaciones separadas; vínculos cuantitativos a confirmaciones reales; referencias de grupos/variantes NQP25; conservación de ISSUE y costos inmutables NQP28; límites globales y por línea, transacciones/CAS, idempotencia, roles y esquema SQL. Se revisaron la separación de consultas en journey-view, la congelación del payload de reintento y los cambios de filtros/acción primaria.

Las tres tablas añadidas se cotejaron por nombre. Las adaptaciones de conteos y fixture histórica conservan las aserciones de esquema, integridad y estado posterior. El traslado de CSS al entry permite importar los componentes en SSR sin perder estilos del cliente. No se identificaron incorporaciones de cierre de molino, costo final, cobros NQP30/31/32 ni movimientos comerciales por el solo hecho de planificar/vincular.

## Doce casos independientes únicos
**12/12 aprobados.** Las reejecuciones no se suman como casos nuevos:

1. Entrada de línea null rechazada con DomainError.
2. Peso comercial previsto proporcional: 0.01 núcleo conserva 10 000 g.
3. Preparación compartida con reparto exacto del costo racional y conservación de libros/ISSUE históricos.
4. Enlaces incrementales 4+6 al mismo producto/preparación, con rechazo de excesos.
5. SQL adversarial: fecha inválida/imposible, timezone incompatible, peso falso y estimaciones negativas rechazados con rollback íntegro.
6. Planificación sin efectos en inventario, ventas, gastos ni otros libros; valores de cierre/merma/costo final pendientes.
7. Concurrencia real con dos conexiones SQLite: un ganador al competir por la misma preparación confirmada y ningún consumo nuevo.
8. E2E propio en Chrome móvil: se pierde la respuesta exitosa del vínculo final, se recarga hasta eliminar la opción disponible y se reintenta con payload y request_id idénticos; queda un solo vínculo.
9. SSR de Insumos, Fórmulas y Jornadas, con CSS cargado desde el entry.
10. Esquema exacto de 50 tablas y exactamente tres altas respecto de 0008.
11. Filtros PENDING/PARTIAL/READY y búsqueda por nombre de producto.
12. Acción principal por pestaña y opciones de estado de jornada separadas del legado.

Los casos 1–7 y 9–12 se reejecutaron sobre el SHA final: `candidate-final.log`, 11/11. El caso 8 se reejecutó después del build final y sin builds paralelos: `retry-e2e-final.log`, 1/1. En esa ejecución el diálogo cerró correctamente, no hubo errores JavaScript ni desbordamiento horizontal de 390 px, y los ISSUE históricos quedaron intactos. Se inspeccionó y conservó `link-retry-mobile-final.png`.

Huella del JavaScript cliente de la distribución final examinada (`index-Dk08UkKl.js`, SHA-256): `765791671e20d903aafd3306b4d7133913cb22cb04ef2c9b41cdaef979fdc056`.

## Evidencia global examinada
- Suite focal reanudada: 139/139 aprobados, cero fallos y cero TODO.
- Verify completo final: 625 casos, 619 aprobados, cero fallos y seis TODO históricos. Tres comprobaciones TypeScript, lint, formato, build y auditoría de distribución completados. Log conservado como `verify-final.log`.
- E2E completo final: **51/51 aprobados**, cero fallos, omisiones, cancelaciones o TODO. Se examinó el resumen final del log, conservado íntegro como `e2e-final.log`. HEAD seguía en el SHA revisado y el worktree estaba limpio al cotejar el resultado.

## Comprobación final de GitHub

Se cotejaron ci-final.json, ci-jobs-push.json y ci-jobs-pull_request.json y se consultaron en vivo los endpoints públicos de GitHub para las dos ejecuciones y el PR:

- CI push: [run 43538024992](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43538024992), completed/success, head_sha `87fd85db8387ded22c84b9d34ec5b59f62086bb9`.
- CI pull_request: [run 43538073906](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43538073906), completed/success, el mismo head_sha exacto.
- En ambas evidencias de jobs, verify y test:e2e figuran success, al igual que todos los pasos del job.
- [PR #41](https://github.com/VicWaltzO/NutrequinePro/pull/41): open, draft=true, merged=false y HEAD coincidente con el SHA revisado.

El conector GitHub falló por transporte durante esta comprobación; se verificaron los metadatos mediante la API pública de GitHub, sin modificar el servicio. **No quedan controles CI pendientes en este dictamen.**

## Revisión humana posterior

La validación técnica examinada y la revisión independiente están conformes dentro del alcance descrito. La revisión técnica posterior y la aprobación humana de NQP29 siguen siendo hitos distintos. El PR continúa en borrador; esta acta no autoriza integración ni despliegue.

No se ejecutaron desde esta revisión push, publicación de PR, merge, despliegue, cambios sobre datos empresariales ni reservas comerciales. Las evidencias son sintéticas y están fuera del código de la aplicación.
