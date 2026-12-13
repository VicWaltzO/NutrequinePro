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
