# NQP26-33 — Promedio ponderado con operación abierta

Estado: IMPLEMENTADA Y VALIDADA. PR EN BORRADOR; pendiente de revisión técnica posterior y aprobación expresa de integración.

Base: 2fa14d5b9ac657a5ba29e99261e365f856434ea8.
Commit: 37fcd2e7e0f80b0771d35e34cb4effea918c5758
PR: https://github.com/VicWaltzO/NutrequinePro/pull/45
CI: ['https://github.com/VicWaltzO/NutrequinePro/actions/runs/43622602624', 'https://github.com/VicWaltzO/NutrequinePro/actions/runs/43622636733']

## Autorización

El usuario acepta la fusión de PR44 como autorización/control humano. Además se localizó la fuente primaria «merge a main» en chat 01a1dada-393b-7ea1-93ea-fb11617f1b73, turno 01a1dadc-07bc-7782-8e97-56bfc2463af4, mensaje 01a1dadc-0886-73b2-b85c-1e200465e66a, 14/11/2026 11:20:15 Colombia, previo al merge de 11:20:37.
Después de diagnóstico y alternativas, solicitó flexibilidad y aprobó expresamente con «Sí» permitir entradas/entregas sin costo reconocido, costo/margen pendientes y liquidación posterior explícita conservando originales y cierres anteriores. Esa autorización sustituye la propuesta inicial de bloquear entregas. El paquete no se interpreta como permiso de integración.

## Implementación

Inventario > Valoración: inicio explícito desde saldo físico actual pendiente; reconocimiento documental por entrada; liquidación de salidas y retornos pendientes; ajustes prospectivos del saldo. ADMIN autoriza valoración; OPERATOR mantiene operaciones físicas; VIEWER consulta. Cada hecho usa secuencia, referencia, motivo, actor, solicitud y revisión; replay estricto y CAS en transacción SQLite.
Promedio por producto/unidad/política/peso nominal; real VARIABLE no impide saco24kg ni ingreso3/74kg. BAG25, BASE50 y CascoPlus+2.2kg separados. Valor desconocido no equivale a cero ni muestra promedio parcial definitivo. Venta entregada congela costo si conocido; retorno proporcional al original; rectificaciones/anulaciones compensan sin borrar. Liquidar añade evento sin editar la venta original. Salidas pendientes conservan su snapshot inicial null.
NQP31 sigue INFORMATIONAL_VARIABLE; final_cost_cents=null. Conciliación posterior cambia vista informativa, no ventas. Sin reconocimiento automático, stock paralelo, gastos/pagos/asientos nuevos ni modificación del balance vigente.
Ejemplo probado: 10 unidades a S/100 y 20 a S/160 => promedio S/140; salida5 => S/700 y saldo25/S/3500.

## Validación real

- npm.cmd run verify: 691 pruebas; 685 PASS; 0 FAIL; 6 TODO históricos I14–I19. Tipos raíz/Node/cliente, lint, formato, build y auditoría de distribución aprobados.
- npm.cmd run test:e2e tras build: 55/55 PASS, 0 FAIL, 0 omitidas. Chrome local; CI Chromium.
- 18 pruebas nuevas de dominio/SQLite/HTTP; una SSR por roles y un E2E nuevo. Dos lotes/costos, nueva conciliación, devolución parcial/total, rectificación, legacy, 40/39/38/0, null/cero, fracciones/residuo exacto, importes grandes, BASE/frasco y peso variable.
- SQLite sintética en disco: dos conexiones/dos procesos, un ganador, replay actor/payload, rollback tardío de SQL/auditoría, respaldo/restauración, hash de manifiesto, integrity_check y foreign_key_check. HTTP 401/403/422/409, permisos, sesión, CSRF y GET sin escritura.
- Revisor nuevo sin contexto con pruebas propias. P1/P2 de pesos variables corregidos; también verificó venta legacy→retorno→reconocimiento y vínculos nuevos de venta/rectificación. Sin P0–P2 abiertos observados; dos lotes de corrección.
- E2E con pérdida de respuesta/replay, reconocimiento, entrega abierta, liquidación, retorno y ajuste, teclado y 1440/390 claro/oscuro. Capturas inspeccionadas; detector Impeccable sin hallazgos mecánicos.
- Ambas CI aprobadas sobre el SHA final indicado, con verify y E2E.

## Límites

Valoración operativa separada: no sustituye contabilidad formal ni balance estimado. Céntimos racionales exactos; half-up solo al mostrar, por lo que importes individuales redondeados pueden diferir de la suma exacta mostrada. No se emiten asientos.
No hay calendario de cierres contables: ADMIN declara que los pendientes liquidados pertenecen a períodos abiertos. Ventas entregadas/canceladas anteriores al inicio quedan excluidas permanentemente de costo/margen reconstruido. Presentaciones sin correspondencia permanecen pendientes, sin costo inventado. Referencias documentales son declaraciones auditadas, sin autenticación externa de comprobantes. No auditoría de hardware ni datos empresariales reales.

## Entrega y preservación

Cambios solo bajo app/ de esta tarea, en worktree aislado y rama codex/nqp26-33-promedio. Checkout original y cambios previos preservados. Sin modificar fórmulas, consumos, cierres históricos, costos anteriores o migraciones 0000–0010; sin reservas ni NQP34/35.
Cuatro archivos oficiales: reporte, matriz53, evidenciasZIP y orden/bitácora. Diagnóstico previo se conserva como antecedente local, no como quinto entregable oficial. ZIP con fuentes, diff, logs, autorización, revisión, capturas sintéticas, CI y SHA256SUMS verificado.
Commit publicado y PR borrador. Sin merge ni despliegue. La integración requiere revisión técnica posterior y aprobación expresa.
