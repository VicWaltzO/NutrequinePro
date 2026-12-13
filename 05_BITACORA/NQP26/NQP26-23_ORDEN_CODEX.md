# NQP26-23 — ORDEN DE EJECUCIÓN PARA CODEX

**Objetivo:** implementar el motor seguro de costo promedio ponderado móvil por microinsumo. **Prioridad P0.**

## Razón del orden de trabajo

La planificación original impone explícitamente:

- NQP26-23 depende de **NQP26-20 y NQP26-21**.
- NQP26-22 depende de **NQP26-21 y NQP26-23**.

Por tanto, la secuencia correcta es 20→21→**23**→22, aun cuando la numeración no sea secuencial. **No implementar compras futuras de NQP26-22 antes de definir este contrato de valoración.**

## 0. Comprobación de GitHub y base

1. Reconsultar en vivo estado de `origin/main`, PR #33 (`d4f305254dfa02a8cdcd5981f15aa6fc5799bd76` observado OPEN/DRAFT en revisión) y sus dependencias.
2. Si #33 está abierto, crear worktree aislado desde su HEAD para disponer de `microPurchases`/`microOpenings`/migración 0002, **PR apilado hacia la rama de #33**. Si #33 está integrado, partir de `main` actualizado. No modificar ni fusionar otros PR.
3. Leer AGENTS raíz/app, ficha maestra `Kit/02_TAREAS/NQP26-23.md` (buscar `02_TAREAS/NQP26-23.md` si se reubicó), revisión NQP26-21 y fuentes A/B R08-R09. Preparar análisis de arquitectura.
4. Revisar `microOpenings`, `microPurchases`, `microPurchaseLines`, dominio monetario, `state-schema`, SQLite, `execute-command`, permisos y auditoría. En particular, NQP26-21 **no representa entrada física**.

## 1. Alcance preciso

Implementar un motor reutilizable de **costo promedio ponderado móvil por microinsumo** sobre cantidades en gramos enteros. Su contrato deberá funcionar con NQP26-22 (recepciones futuras) y NQP26-28 (consumo por núcleos), sin adelantar estas tareas.

### Reglas innegociables

- Saldo de apertura NQP26-20 es la base; compras históricas **anteriores o iguales** al corte de NQP26-21 no son entradas y NO alteran el costo de apertura ni el stock.
- En el futuro, cada recepción real posterior al corte incorporará cantidad positiva y costo de esa recepción. El nuevo promedio proviene de **valor total previo + valor adquirido**, dividido por **cantidad anterior + cantidad recibida**, no promedio simple de precios.
- Con cada salida futura se captura el costo vigente aplicado y se conserva como snapshot permanente para la transacción, sin reajustar costos cerrados por compras posteriores.
- Prohibir stock negativo, valor negativo, eventos duplicados, conversión kg↔g defectuosa, desbordamientos, pérdida silenciosa de fracciones y redondeo progresivo perjudicial. Diseñar alta precisión interna (entero/decimal/racional) y una política explícita para céntimos al registrar hechos económicos.
- **Costo inicial desconocido `null` ≠ S/0.00.** No inferirlo de precio de catálogo, fórmula, etiqueta, compra histórica o tasa ficticia. Definir y documentar qué operaciones bloquear/habilitar si falta valoración fiable; no inventar costos empresariales.
- Transporte/flete siempre gasto logístico aparte, no prorratear en microinsumos.
- Corrección de saldo inicial posterior a movimientos no puede recalcular destructivamente consumos ya cerrados. Exigir política auditable y pruebas, o documentar restricción segura.
- Identidad técnica y operativa de microinsumos independiente de `ingredients` de macroinsumos y del inventario terminado. Colina/biocolina independientes; no ID 14.

### Alcance limitado, pero comprobable

Es válido implementar un **motor de valoración puro con persistencia/eventos sintéticos** y contratos que consumirán NQP26-22 y NQP26-28. No activar recepción física/compras futuras reales, gasto de compra multirrenglón, producción micro automática ni sustituciones en esta tarea.

No modificar historial/productos/ventas o caches financieros; mantener seis TODO I14–I19 sin habilitar reservas.

## 2. Ejemplos mínimos de prueba

1. Apertura: 5 kg a S/2.00/kg = S/10.00. Entrada futura sintética: 5 kg a S/4.00/kg = S/20.00. Saldo 10 kg, valor S/30.00, promedio S/3.00/kg.
2. Salida sintética 2 kg tras el ejemplo: costo aplicado S/6.00, queda 8 kg y valor S/24.00 (sin modificar compras previas).
3. Recepción adicional 2 kg a S/5/kg debe cambiar el promedio **solo hacia delante**; no reescribir costo de salida anterior.
4. Apertura 0.05 kg, recepción 0.10 kg y salida 0.001 kg: comprobar redondeo, valor y residuos con precisión y consistencia.
5. Apertura `null` en precio frente a apertura S/0.00: diferenciación explícita; no valorizar con dato inexistente.
6. Compra histórica NQP26-21 de 25 kg cuando apertura 5 kg: NINGÚN movimiento de entrada, ningún cambio al promedio ni al stock.
7. Aislar escrituras concurrentes, reintentos, eventos inválidos y saldos insuficientes. Verificar snapshots y restauración.

## 3. Pruebas, revisión y documentación

Completar los **42 controles de NQP26-23_MATRIZ.csv** (ninguno preaprobado). Ejecutar las pruebas completas, typecheck, lint, formato, build y E2E; comparar contra baseline 508 PASS, 6 TODO, E2E44/44 de NQP26-21, sin exigir cifras idénticas si se añaden pruebas. Mantener logs de fallos previos.

Solicitar revisión independiente **distinta del implementador**, con pruebas propias para redondeo, doble conteo, alteración histórica y concurrencia. Corregir todos los P0–P2 antes de cerrar, y cotejar CI push + PR sobre SHA final exacto.

**Ruta oficial Windows:**
`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

Solamente **cuatro archivos**, todos con prefijo NQP26-23_:

- `03_REPORTES/NQP26-23_REPORTE.md`
- `03_REPORTES/NQP26-23_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-23_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-23_ORDEN_CODEX.md`

No crear carpetas de entrega paralelas ni versionar datos empresariales privados. En GitHub, PR en borrador, sin fusión, deploy ni datos reales. No habilitar reservas. Esta orden **no autoriza** la integración del PR #33.

## 4. PROMPT PARA CODEX (versión breve)

Ejecuta NQP26-23 con este ZIP, tras verificar el estado actual del PR #33 y origin/main. La planificación oficial exige NQP26-23 antes de NQP26-22. Implementa el motor de promedio ponderado móvil independiente por microinsumo, en gramos y con valoración monetaria de precisión justificada; conserva null≠cero, snapshots de costos por salida, idempotencia, concurrencia, no negativos, separación de fletes y los históricos intactos. NO conviertas compras históricas NQP26-21 en entrada física, no implementes las compras futuras de NQP26-22 ni el consumo automático de NQP26-28. Cubre los 42 controles de aceptación, pruebas locales/E2E/SQLite, revisión independiente y CI exacta. Entrega solo los cuatro archivos oficiales NQP26-23_ y PR draft; no fusionar, desplegar, usar datos reales ni activar reservas.
