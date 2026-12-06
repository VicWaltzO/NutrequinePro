# NQP26-28 — ORDEN DE EJECUCIÓN PARA CODEX

**Prioridad P0 · Producción / consumo de microinsumos · 53 controles pendientes.**

## 0. Fuentes y bases

Leer en el ZIP adjunto `NQP26-27_REVISION_TECNICA_CHATGPT.md`, esta orden, `NQP26-28_MATRIZ.csv`, la ficha oficial `Kit/02_TAREAS/NQP26-28.md` y los extractos R33/R34/R42/R43. Leer AGENTS raíz/app y el código real de NQP26-23, 24, 26 y 27; examinar modelos, API y migraciones 0000–0006.

**Reconsultar GitHub inmediatamente antes de crear rama**. A la última comprobación, PR #37 fusionado; PR **#38 OPEN/DRAFT**, HEAD `5eb39d99a40e1b07191cba181863592383d0bcfc`, dirigido a main. Si sigue abierto, crear worktree independiente desde HEAD del PR #38 y PR **apilado contra su rama cabeza**, no directamente contra main; si se fusionó, partir de origin/main actualizado y crear PR independiente. Si difiere, documentar y ajustar; nunca fusionar ni cambiar ramas ajenas automáticamente.

**Diagnóstico obligatorio ANTES del primer cambio funcional o de esquema**: contrato existente de intenciones, compromisos, libros de valoración, unidad física, aritmética, costos y prohibiciones; riesgos de migración/redondeo, plan de reversión, archivos afectados. La desviación documental NQP27 no debe repetirse.

## 1. Resultado empresarial

Reglas R33/R34/R42/R43 (fuente obligatoria): confirmar el número **realmente preparado**, descontar automáticamente dosis × unidades reales, calcular costo de núcleo desde valoración vigente, sin PDF de dosificación ni pesaje/clic por saquito. **Caso central:** orden planificada para 20, asignada para 20, realmente terminados 12 → consume 12, cierra definitivamente esa preparación, libera compromiso correspondiente a 8; elaborar 8 restantes exige **crear otra orden**, no suborden automágica. La confirmación no crea stock de núcleos como mercancía ni sacos terminados. Una producción macro posterior se registrará por su propio contrato.

## 2. Invariantes técnicos

- Requerir orden NQP26-26 y compromiso exclusivo NQP26-27 activo; verificar formula_id, versión publicada e identidad privada aprobada. **No** adoptar automáticamente fórmulas activas nuevas ni sustituciones NQP26-25. No introducir datos privados en Git.
- Revalidar saldo/compromiso en el mismo punto transaccional; confirmar >0 y <= núcleos planeados, sin consumo parcial de ingredientes ni saldo negativo.
- ISSUE por cada microinsumo **una sola vez**, con valor/costo promedio aplicado en instante de salida y snapshot duradero inmutable; enlazar a preparación y líneas exactas. Un `request_id` con la misma operación se reproduce, distinto actor/payload se rechaza. Entrega de auditoría de actor real y fecha; CSRF/permisos.
- **CRÍTICO – brecha de escala:** compromisos y necesidades son centésimas de gramo (`quantity_hundredths`), mientras que la API actual `valuation.mjs` emplea `quantity_grams` enteros. Nunca usar redondeo silencioso ni truncar 0,01 g. **Antes de codificar ISSUE**, documentar una solución exacta, compatible y testable (migración/adaptación controlada, o un contrato de validación inequívoco si la compatibilidad exige restringir lo confirmable). No cambiar unilateralmente parámetros operativos aprobados. Si hay bloqueo técnico de exactitud, informar PARCIAL y no entregar una implementación que pierde stock/costo.
- **CRÍTICO – cierre vs reversión:** la reserva NQP27 solo se libera por `microAssignmentReversals`. Diseñar liquidación de asignación por consumo, diferenciada de reversión sin consumo, preservando historia append-only. Si se preparan 12 de 20, **liberar la asignación completa y descontar únicamente 12** en el mismo commit. Impedir reversión posterior de un compromiso consumido, doble cierre y doble ISSUE. Mantener saldos libres = físicos posteriores - compromisos todavía vigentes.
- Costo al instante de salida con racionales/céntimos de NQP23; no usar gasto histórico para valorar ni capitalizar flete. Reportar costo real total y unitario de núcleo terminados, sin distribuir todavía costos totales del molino/sacos/merma (NQP31), ni crear gasto nuevo por el consumo.
- Preservar fórmula, compras y costos históricos; sin inventario intermedio vendible de núcleos, sin modificar producción comercial, ventas, cobranzas, gastos o inventario de terminados.
- Esquema persistente aditivo justificado, constraints y transacciones batch/CAS; probar desde migración 0006 con datos sintéticos, reinicio y respaldo/restauración, sin reescribir migraciones previas. Bloquear cambios retrospectivos que violen saldos asignados/consumidos.

## 3. Pruebas y review

- Unitarias: 20→12→cierre, 8 libres, cero consumo al planificar/asignar, dosis muy pequeñas, 0,01 g, 0,5 g y 1 g, núcleos con 2 decimales, límites de saldo/costo, cálculo racional, escenario precio antes/después del ISSUE; 17 renglones sintéticos.
- Concurrencia: dos órdenes, dos conexiones/procesos; mismo ID perdido; replay y payload alterado; cancelación/reversión previa; policy ausente; segunda confirmación; fallo último renglón; rollback de auditoría/libro/compromiso.
- Seguridad HTTP 401/403/422 y CSRF; permisos ADMIN/OPERATOR/VIEWER; GET read-only; snapshot de tablas previas.
- UI sobria y accesible: confirmar una sola vez, mostrar cantidades planificadas/reales/costo, foco/teclado, claro/oscuro, escritorio 1440/móvil emulado 390; no imponer 17 campos manuales ni exportar PDF de dosificación.
- Ejecutar `npm.cmd run verify`, build final, `npm.cmd run test:e2e`, revisión independiente con pruebas propias y correcciones P0–P2. Cotejar CI pull_request y push con HEAD SHA final. No usar tests previos como certificación de tarea nueva.

## 4. Alcance excluido y secuencia

NO: sustituciones de NQP26-25; orden de jornada de 3 productos NQP26-29; cierre y merma molino NQP26-30; prorrateo de servicio/sacos NQP26-31; correcciones NQP26-34; reservas comerciales I14–I19; negocio real, despliegue o merge.

Flujo inalterable: implementar → pruebas → revisión independiente → correcciones → revisión técnica de ChatGPT → **aprobación expresa del usuario** → integración autorizada.

## 5. Cuatro archivos obligatorios

Carpeta única oficial: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

1. `03_REPORTES\NQP26-28_REPORTE.md` — diagnóstico previo, cambio, resultados, hallazgos y dictamen de autor (no aprobación de ChatGPT).
2. `03_REPORTES\NQP26-28_MATRIZ.csv` — 53/53 controles con resultados reales, no aprobar los pendientes por anticipado.
3. `04_EVIDENCIAS\NQP26-28_EVIDENCIAS.zip` — fuente/diff, actas independientes, logs, pruebas sintéticas, capturas, CI y manifiesto SHA256.
4. `05_BITACORA\NQP26-28_ORDEN_CODEX.md` — orden, decisiones/commits/fechas y desviaciones documentadas.

Nada de carpetas de entrega alternativas fuera de esa estructura. PR en **borrador**, sin merge, despliegue ni datos empresariales reales.

## 6. PROMPT DE EJECUCIÓN PARA CODEX

Implementa NQP26-28 tras leer esta orden, su matriz y ficha oficial. Primero verifica PR #38 y main, y registra diagnóstico ANTES del código. Permite confirmar núcleos realmente terminados con dosis × cantidad y eventos ISSUE únicos y costos exactos; 20 planificados, 12 reales → consume 12, cierra orden y libera reserva de los 8 no preparados. Resuelve formalmente la incompatibilidad 0,01 g vs libro en gramos enteros: NO redondear ni truncar silenciosamente. Distingue liquidación por consumo de reversión NQP27 y protege contra doble consumo/reversión. Mantén fórmula histórica, autorización privada, atómica SQLite/CAS, permisos, replay, auditoría, backup/restore sintético. No añadir PDFs, 17 clics, stock comercial, sustituciones25, jornada29, ventas ni reservas I14–I19. Ejecuta 53 controles, verify, E2E y review independiente, y ambas CI del SHA final. Entrega cuatro archivos NQP26-28_ en rutas oficiales y PR draft. No fusionar/desplegar/datos reales. La revisión técnica y aprobación humanas son posteriores.


---
# Bitácora de ejecución NQP26-28

Cierre de registro: 2026-11-10T10:33:43-05:00. Orden original conservada arriba; no se reemplaza por instrucciones de otras fuentes.

1. ZIP/fuentes/AGENTS cotejados; PR38 OPEN/DRAFT y main733fe15 comprobados. Worktree independiente sobre5eb39d99; rama codex/nqp26-28-confirmacion. Plan inicial apilado contra codex/nqp26-27-asignacion-manual. La reconsulta antes del push comprobó fusión externa de38 a las09:54:17 y se rebasó la rama propia sobre main8fd535e7, sin cambios de árbol; PR final independiente hacia main.
2. Diagnóstico ANTES de código: commit fd952a789dcd940d70f833bcdc9acda1b6e0ba6c,2026-11-10 08:53:14 -05:00; contrato exacto centesimal, liquidación, riesgos y reversión documentados.
3. Extensión compatible valuation v2, confirmación atómica, liquidación append-only, snapshots de costo, permisos/replay y UI de un cierre por lote.
4. Revisión independiente y correcciones: R28-01..06, dosP1/cuatroP2;11 pruebas propias aprobadas y E2E final de doble fallo de red.
5. Verify final607/601PASS/6TODO/0FAIL; E2E49/49 después build final; hashes de restauración exactos. Los fallos intermedios se conservan en logs y reporte.
6. Commit final b7a4c7b6bf7730c15f0f45c9bd0b04ac2405d6dd; GitHub sincronizado y PR https://github.com/VicWaltzO/NutrequinePro/pull/39 borrador. Dos CI completed/success sobre ese mismo SHA; evidencia de checks/jobs.
7. Matriz53/53 técnica, cuatro archivos oficiales y manifiesto SHA256 verificados. No merge, despliegue, bases reales ni reservas comerciales.

Desviaciones: fusión externa de38 durante ejecución y rebase propio antes de publicar; fallback git worktree por rechazo del proveedor; gh ausente; token del conector transitoriamente revocado y recuperado; ajustes de arneses tras migración; logs iniciales del revisor ausentes y declarados; permisos administrados durante ejecución. Diagnóstico previo sí cumplido en esta tarea.

Pendiente: revisión técnica posterior de ChatGPT y aprobación expresa del usuario; este registro no las concede.
