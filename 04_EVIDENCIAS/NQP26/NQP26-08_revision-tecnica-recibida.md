# NutrequinePro · Revisión técnica independiente NQP26-08

**Fecha:** 2026-10-29 · **Referencia:** PR #19, cabeza `6bc6194abdbf6faa7aa1d1bd6f9e7231b0744336` · **Ámbito:** Capa 1 (lectura/proyección/UI sintética, sin activación empresarial)

## Veredicto

**CONFORME EN ALCANCE FUNCIONAL DE CAPA 1, CON AJUSTE PREMERGE P2 RECOMENDADO Y DOS CONTROLES PARCIALES.**

El informe reporta 20/22 controles aprobados; A08-15 y A08-16 son parciales y deben conservar ese estado. La suite de 355 aprobadas, seis `todo`, E2E 33/33 y los logs locales provienen del reporte de Codex, no de una nueva ejecución de este revisor. Se comprobó mediante el conector de GitHub que la CI del commit final `6bc6194` (run `40961917327`) terminó con `success`. El análisis independiente anterior fue estático; tampoco certifica un ensayo del flujo experimental completo en la aplicación empresarial.

## Estado GitHub contrastado

- PR #19: `open`, `draft`, `merged=false`, `head=codex/nqp26-08-aviso-global`, SHA `6bc6194abdbf6faa7aa1d1bd6f9e7231b0744336`.
- PR #18: **ya fusionado** cuando se hizo esta revisión. El informe NQP26-08 describe #18 abierto; era cierto al arrancar la tarea, pero dejó de ser el estado vigente.
- PR #19 **aún tiene como base** `codex/nqp26-07-entrega-ux` y no `main`. Antes de fusionarlo, retarget a `main`, comprobar diff y las comprobaciones CI sobre el par base/head efectivo. No ejecutar merges automáticos.
- Diff inspeccionado: nueve archivos, +628/−0 líneas. Implementa la proyección `pendingStock`, franja `PendingStockBanner`, montaje en `AdminWorkspace`, estilos y suites sintéticas. No altera comandos contables, persistencia, permisos ni el interruptor de composición experimental.

## Contratos verificados por inspección

1. **Conteo de faltantes:** `N = max(0, q−K)` para ventas modernas confirmadas/rectificadas con entrega pendiente y líneas actuales. La proyección no consulta `committed` legacy ni recompone reservas desde saldos físicos.
2. **Unidades y agrupación:** clave incluye ID de producto, tipo, peso real y nominal, política y método de abastecimiento. Los grupos de frascos no incrementan `productionBags`; modalidades ambiguas no se clasifican por un valor heredado ficticio.
3. **Estados:** un pedido totalmente cubierto deja de contribuir al aviso aunque aún no se haya registrado `DELIVERED`. Los pagos no afectan la proyección.
4. **UI preparatoria:** franja única antes de `PageHeading`, detalle plegable, enlaces de lectura al modal de venta; sin servicio HTTP nuevo ni flags para exponer reservas. Los E2E del aviso moderno emplean estado sintético e interceptación de transporte, declarados como tales.
5. **Separación de evidencias:** el modo ordinario solo valida ausencia de mensajes modernos en operaciones legacy. No hay prueba de que el usuario empresarial pueda usar reservas reales, ni debe haberla antes de la aceptación integral.

## Hallazgo nuevo: NQP08-R1 · Complejidad de proyección global (P2, estimación estática)

El selector `app/features/ventas/domain/pending-stock.mjs` ejecuta `for (const row of state.saleItems)` **dentro de** `for (const sale of sales)` y, adicionalmente, busca cada pedido dentro de cada grupo con `group.orders.find`. Su costo de inspección es **O(P×L)**, donde P es el número de pedidos modernos pendientes y L el total histórico de líneas; crece incluso si la mayor parte de las líneas pertenece a ventas antiguas. Al estar montado globalmente, la proyección se repite con los renderizados del workspace.

**Impacto:** posible latencia perceptible al crecer el histórico de la empresa. No se midió un tiempo real: el hallazgo se basa en el código y se propone una prueba reproducible de carga.

**Corrección mínima recomendada antes del merge:** construir una sola vez un índice `Map<sale_id, activeRows>` de líneas vigentes y su cobertura; al recorrer los pedidos ya ordenados, iterar únicamente sobre sus líneas. Para agrupar por pedido dentro de cada grupo, usar un mapa de acumulación sin alterar el orden de prioridad de aparición. Mantener salida, estructura, filtros, compatibilidad y determinismo originales. Añadir benchmark o prueba con volúmenes crecientes (por ejemplo 100/1.000 pedidos y 10.000/100.000 líneas) con una expectativa cuantificable y razonable para la máquina CI, sin fijar umbrales frágiles.

## Observación secundaria: densidad del resumen (P3 UX)

En `PendingStockBanner.tsx` el resumen abierto de la franja incorpora **todos** los grupos que no son fabricables. Con decenas de presentaciones de entrada directa, el encabezado puede crecer demasiado y la región `aria-live` volverse verbosa. Es preferible conservar un encabezado compacto (`X pedidos; Y sacos por producir; Z referencias por abastecer`) y dejar el listado producto/presentación en el `<details>`. No sumar frascos y sacos en una sola cantidad y evitar declararlo «stock físico».

## Restricciones que siguen vigentes

- **A08-15 y A08-16:** parciales hasta la Capa 2; no aumentar su estado por tener SSR o Playwright sintéticos verdes.
- **E07-14:** parcial; selector legacy de ventas aún necesario en modo ordinario.
- **I14–I19:** seis contratos futuros `todo`; no contar como aprobados.
- **NQP26-05:** planificación enlazada, cancelación/rectificación de entregados, valoración y conciliaciones integrales tienen dependencias no cerradas.
- Advertencias de microinsumos y composición global de alertas están reservadas para NQP26-36 y NQP26-38.

## Acciones recomendadas

1. Solicitar a Codex un parche **acotado** a NQP08-R1, con prueba de equivalencia de salida, pruebas de volumen y revisión independiente. Considerar la mejora P3 en el mismo parche solo si no dificulta la revisión de alcance.
2. Repetir `verify`, E2E y CI tras cualquier cambio funcional, conservando los seis `todo`. Reportar números reales, no reutilizar los 355/33 si el código varía.
3. Retarget del PR #19 a `main` porque #18 ya está fusionado; comprobar que el diff incluye solo NQP26-08, que no reaparecen cambios 07 y que CI aplica al SHA y base revisados.
4. No habilitar reservas empresariales, no desplegar ni modificar datos reales. Solo quien tenga autorización humana debe fusionar el PR.
5. NQP26-09 es **independiente de NQP26-08**; puede iniciarse desde `main` comprobado después de cerrar la revisión o en worktree separado, sin arrastrar cambios de PR #19.

**Fuentes de revisión:** archivos aportados `NQP26-08_REPORTE.md`, `NQP26-08_DIAGNOSTICO.md`, `NQP26-08_MATRIZ_ACEPTACION.csv`; PR #19, cambios y contenidos de GitHub; matriz y tarea original 09 del plan maestro local. No se tuvo acceso directo a los logs/capturas originales del PC y no se ejecutaron tests de código aquí.
