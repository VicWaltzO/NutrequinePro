# Orden puntual para Codex · NQP26-08 / Revisión premerge

**No comenzar NQP26-09 con esta rama. No fusionar ni desplegar.**

## Objetivo

Corregir en PR #19 el riesgo de rendimiento del selector de aviso global, sin cambiar lógica de reservas, número de pedidos, faltantes, orden de prioridad, interfaz contractual, datos persistidos ni permisos.

## Secuencia estricta

1. Leer `AGENTS.md`, `NQP26-08_REPORTE.md`, matriz A08, implementación y tests; confirmar el SHA remoto actual de PR #19 y el estado de PR #18. Conservar los cambios ajenos y usar el worktree de la rama de NQP26-08.
2. Documentar/medir la iteración actual del selector con datos sintéticos. En particular, cuantificar las inspecciones sobre `saleItems` cuando varían pedidos pendientes y registros históricos.
3. Sustituir la búsqueda anidada por una indexación única por `sale_id` de líneas actuales (costo aproximadamente O(P log P + L + G)), y por una agregación estable por grupo/venta. Respetar orden de prioridad (fecha, `created_at`, ID) y grupos por presentación/peso/modalidad. No cambiar el contrato del output.
4. Añadir pruebas de equivalencia vieja/nueva para distintos tamaños y distribución de líneas: varios artículos por venta, edición con registros inactivos, 25/50 kg, frasco 2,2 kg, pedidos con K=q y pedidos históricos sin cobertura. Los test sintéticos no deben considerarse evidencia empresarial.
5. Evitar retocar `design.json`, rutas empresariales, comandos, estado SQL o el alcance de otras tareas. Si se decide compactar el resumen de direct stock, cubrir 20+ grupos sin ocultar información del detalle ni sumar unidades heterogéneas.
6. Ejecutar `verify` completo, E2E completo y comprobar CI después del push; informar cifras nuevas y los seis `todo`. Solicitar una revisión estática independiente del delta adicional.
7. Al estar PR #18 fusionado, proponer cambiar la base de PR #19 a `main`. Verificar diff y conflictos con el SHA de `main` nuevo. No fusionar PR #19 por cuenta propia.
8. Actualizar reporte, matriz A08-21/22, bitácora y evidencia local. Mantener A08-15/16 PARCIAL y reservas empresariales deshabilitadas.

## Criterio de salida

**Conforme para integración preparatoria** solo cuando no quede degradación de salida ni de regresión, la complejidad esté acotada por índice, CI sea verde en el SHA final, y revisión independiente confirme que no aparecieron defectos P0–P2. La activación empresarial sigue expresamente prohibida.
