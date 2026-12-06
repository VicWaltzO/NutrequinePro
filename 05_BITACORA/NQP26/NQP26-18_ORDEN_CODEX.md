# NQP26-18 — Orden de ejecución Codex

## Resultado solicitado

Reducir el texto repetido de la columna «Descuento S/» dentro de **Producción → Insumos consolidados**. Mantener el checkbox visible, comprensible y accesible, sin texto lateral «Aplicar descuento». La **entrada numérica condicional del importe** continúa visible cuando el checkbox está activo.

## Estado de referencia y validación obligatoria

- PR #29 (`https://github.com/VicWaltzO/NutrequinePro/pull/29`) observado OPEN/DRAFT, head `e4ec9a26f8620339f54fb8fd482e60b9f7122372`, base `87008eb8736a74211f5efefd0d798981460a9264` al revisar NQP26-17. Reconsultar en GitHub antes de actuar. Si #29 ya está fusionado, partir del `origin/main` actualizado; si continúa sin fusionar, crear rama derivada del head #29 y PR apilado que conserve genealogía; no fusionar #29 por cuenta propia.
- Leer las instrucciones `AGENTS.md` raíz y `app/AGENTS.md`, ficha oficial `02_TAREAS/NQP26-18.md` y backlog UX de la tarea. Si el alcance oficial diverge, documentar discrepancia y limitarse a lo autorizado.
- Crear worktree aislado y diagnóstico previo. No modificar el checkout original.

## Componentes reales inspeccionados previamente

- `app/features/produccion/components/ProductionIngredients.tsx`: en `<td>` de Descuento S/ hay `<label className="production-cell-check">`, checkbox `aria-label={"Aplicar descuento a " + ing.name}`, `<span>Aplicar descuento</span>` y campo `<input type="number">` condicional para `a.discount_amount`. **Cambiar solo el texto visible repetido**. Respetar `discount_enabled`, `discount_amount`, `discountError`, `update(ing.id, ...)`.
- `app/client/production-entry.css`: reglas `.production-cell-check`; comprobar alineación y tamaños tras quitar el span; editar CSS solo si la inspección demuestra necesidad.
- `app/features/produccion/hooks/production-ingredient-input.ts`: resuelve descuentos en centavos, importe efectivo 0 si checkbox desactivado y costo teórico neto. **No tocar la aritmética ni la serialización**.
- `app/features/produccion/components/ReconcileForm.tsx`: descuento numérico en conciliación; fuera de alcance. Columna «Pagado» en ProductionIngredients conserva su texto Pagado/Pendiente: **no confundirla con la duplicación que se desea eliminar**.

## Procedimiento de implementación y pruebas

1. Diagnóstico con evidencias antes/después, inspección de contexto de checkbox en lote nuevo, borrador guardado, lote reabierto y estado sin insumos. Elegir diff mínimo: quitar `<span>Aplicar descuento</span>`; conservar etiqueta semántica o reemplazar por estructura igualmente accesible; `aria-label` se mantiene explícito. No eliminar campo numérico condicional, validaciones ni mensajes.
2. Probar unitariamente cálculo y serialización con descuento desactivado, activo válido, importe vacío/cero y excesivo; no sobrescribir montos históricos ni defaults.
3. Probar vía Chrome uso real de checkbox/entrada numérica, Tab/Espacio, foco, error `aria-describedby`, teclado, persistencia al guardar y reabrir. Datos estrictamente sintéticos. Mantener invariantes de producción, reserva, clientes y costos.
4. Capturar 1440×1000 y 390×844, claro/oscuro; preservar desplazamiento horizontal de tabla, dimensiones y ausencia de duplicación visual. Diferenciar dispositivo móvil emulado de validación física.
5. Revisión independiente de código + pruebas, corrección de P0–P2. No actualizar goldens masivamente; solo deltas justificados y revisados. Ejecutar `npm.cmd run verify` completo y después `npm.cmd run test:e2e` secuencialmente. Conservar seis TODO I14–I19 sin habilitarlos.
6. Crear commit descriptivo, push seguro y PR en borrador. Confirmar head SHA en CI PR y push, reportar fallos/intentados y no fusionar ni desplegar.

## Cuatro entregables prefijados (sin proliferar archivos)

Raíz única: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

1. `03_REPORTES/NQP26-18_REPORTE.md`: diagnóstico, diff, pruebas, dictamen independiente y límites.
2. `03_REPORTES/NQP26-18_MATRIZ.csv`: llenar los A18-01…A18-27 de la matriz de este kit, con evidencias verificables; conservar los controles históricos R17 sin reetiquetarlos.
3. `05_BITACORA/NQP26-18_ORDEN_CODEX.md`: esta orden, decisiones, commit/PR/CI y trazabilidad.
4. `04_EVIDENCIAS/NQP26-18_EVIDENCIAS.zip`: logs de intentos, resultados, revisión independiente, capturas sintéticas, patch, manifiesto SHA-256, sin duplicar binarios inútiles.

No sobrescribir sin cotejar SHA256, no copiar datos empresariales reales, ni incorporar bases/credenciales/recursos privados en Git o ZIP.

## PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-18 según esta orden y matriz: después de verificar el estado actual del PR #29 y crear un worktree en la base correcta, **quita solo el texto visual «Aplicar descuento» junto al checkbox de la columna «Descuento S/»** de `ProductionIngredients.tsx`. Mantén el checkbox, su `aria-label` por insumo, el campo monetario condicional, el manejo de errores, las actualizaciones por ID y todo el cálculo/servidor/costos/conciliación intactos. Prueba escenarios sintéticos, foco/teclado, desktop/móvil emulado, reabrir lote y no regresión; ejecuta verify y E2E completos, revisión independiente y CI final del SHA. Entrega cuatro archivos prefijados `NQP26-18_` en la ruta oficial. PR draft sin fusionar/desplegar ni habilitar reservas.


# Registro de ejecución

# NQP26-18 — Resultado

Implementación completada en PR borrador https://github.com/VicWaltzO/NutrequinePro/pull/30. SHA final `8d6462109832061fcd338f396645748d7aefff20`. No se fusionó ni desplegó ni se habilitaron reservas.

## Diagnóstico y base

Consulta previa mediante GitHub conectado: PR #29 OPEN/DRAFT, merged=false, head `e4ec9a26f8620339f54fb8fd482e60b9f7122372`. Tras git fetch origin, origin/main `87008eb8736a74211f5efefd0d798981460a9264`. Rama apilada codex/nqp26-18-descuento contra codex/nqp26-17-papelera-clientes, sin fusionar #29. Worktree independiente: C:/Users/vicve/.codex/worktrees/nqp26-18-descuento/Nutrequine Pro. Checkout original y modificaciones ajenas conservados; estado registrado en ZIP.

Leídos AGENTS raíz/app, ficha 02_TAREAS/NQP26-18.md, UX-05 fuente A y reglas fuente B. La ficha denomina el área Núcleos y depende de NQP26-28; la orden concreta autoriza ahora únicamente Producción/Insumos consolidados. «Solo casilla» se interpreta según solicitud explícita: ocultar solo texto lateral; el importe condicional continúa. La base real usa SortableTable y empate [nombre,id], no el Table del checkout original. Se preserva esa implementación.

## Cambio y conservación

Único cambio de runtime: eliminar `<span>Aplicar descuento</span>` de app/features/produccion/components/ProductionIngredients.tsx. Se conservan label, checkbox, aria-label por insumo, actualización por ing.id, discount_enabled, discount_amount y campo number condicional con min/max/step, valor, aria-invalid, aria-describedby y mensaje. Sin cambios en CSS, ReconcileForm, Pagado/Pendiente, aritmética, payload, backend, importes, snapshots ni historial.

Dos archivos de prueba: 25 líneas E2E adicionales y solo hash modal:production en tests/fixtures/ui-corporate.json. La referencia usa la normalización NQP12 ya existente. Los otros 65 escenarios SSR y el resto del JSON permanecen idénticos. No se regeneraron goldens masivamente. Resumen público seguro centralizado en cuerpo del PR y mensaje de commit; no se añade un quinto documento local.

## Verificaciones reales

- npm ci y build previo: exit 0. Producción E2E antes: 1/1 PASS y capturas sintéticas.
- Primer verify: exit 1, 503 tests, 496 PASS, un fallo SSR esperado de modal:production, seis TODO. La prueba había cargado la referencia anterior. Se conserva log íntegro.
- Primer cálculo de golden sin normalización NQP12: rechazó deltas, no escribió. Segundo intento usó la normalización del test y actualizó exclusivamente modal:production, tras comparación independiente.
- npm run verify final: exit 0; 503 tests, 497 PASS, seis TODO I14–I19, cero fallos. Incluye tres TypeScript, lint, formato, build y auditoría de distribución.
- npm run test:e2e final, secuencial después del build final, Chrome: exit 0, 41/41 PASS, cero fail/skip/cancel/TODO.
- Teclado Tab/Shift+Tab/Espacio y foco nativo; cero inicial, importe vacío con error relacionado, importe válido/excesivo, activar/desactivar, modos auto/manual y céntimos. Guardado y reapertura tras reiniciar servidor mantienen descuento activo 0.05 e inactivo efectivo cero. Apertura histórica sin escrituras, precios maestros/históricos intactos.
- Revisión independiente por otro agente: 45/45 comprobaciones propias de nueve límites y serialización, 10/10 pruebas de producción, cuatro renders SSR completos antes/después exactos salvo span y comparación de 66 escenarios. Dictamen sin P0–P2; referencia selectiva revisada.
- Capturas antes/después 1440×1000 y 390×844 claro/oscuro; también 768/320. Revisión visual: casillas alineadas, campo activo conservado y columna Pagado legible al desplazar. Tabla mantiene desplazamiento horizontal local; sin desborde de modal. CSS conserva 18px checkbox y label mínimo 42px/44px móvil. Móvil emulado, sin afirmar prueba física ni WCAG integral.
- git diff --check y revisión de staged diff/archivos sensibles antes de commit/push. Solo tres archivos app de esta tarea enviados. Bases, credenciales, capturas y evidencias fuera de Git. Fixtures sintéticos externos a código privado; ninguna base/configuración se incluye en ZIP.

## CI y publicación

Commit `8d6462109832061fcd338f396645748d7aefff20` sincronizado con origin/codex/nqp26-18-descuento. PR https://github.com/VicWaltzO/NutrequinePro/pull/30, borrador y base apilada. CI push y PR sobre el mismo head exacto:
- pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/41389666334 · success · head 8d6462109832061fcd338f396645748d7aefff20
- push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/41389652877 · success · head 8d6462109832061fcd338f396645748d7aefff20

## Entrega y límites

Cuatro archivos NQP26-18_ bajo 03_REPORTES, 04_EVIDENCIAS y 05_BITACORA. Matriz conserva controles históricos R17 sin reetiquetar; no representa una nueva auditoría NQP26-17. ZIP incluye intentos, logs, patch, scripts/dictamen independientes, capturas sintéticas y manifiesto SHA256; excluye bases y credenciales. Las evidencias verifican esta rama apilada, no su integración futura en main. Los seis TODO permanecen sin activar. No hubo merge, despliegue ni activación de reservas.
