# NQP26-22 — Compras operativas multirrenglón

**Estado:** implementada y validada para revisión técnica posterior de ChatGPT y aprobación expresa del usuario. **No integrada ni desplegada.** Fecha de cierre: 2026-11-08, America/Bogota.

PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/35. Commit final: `bc6182dd886f2bddf5f306e5c89224f8b652f90c`. Rama: `codex/nqp26-22-compras`, sincronizada con origin. Matriz: **50/50 APROBADO** dentro del alcance de implementación; esto no sustituye la aprobación de integración.

## Base y diagnóstico previo

GitHub confirmó PR #33/#34 fusionados. Base actualizada al iniciar: `6e17ade3df3f115ff2f4942fb26e57668868ecd0`; CI de main 42516918139 completed/success. Worktree independiente en `C:\Users\vicve\.codex\worktrees\nqp26-22-compras\Nutrequine Pro`. Se conservaron intactos los cambios ajenos del checkout original. No se apiló sobre ramas antiguas.

Se leyeron orden, matriz, ficha oficial, AGENTS raíz/app, fuentes A/B R29–R31, R49–R50 y R53 y contratos 20/21/23. El diagnóstico escrito antes de modificar esquema y el plan previo de reversión se preservan en `references/diagnostico-previo.md` dentro de evidencias. La observación de gobernanza del paquete sobre merges anteriores queda asentada en bitácora; no autoriza nuevos merges.

Brecha: NQP20 conserva aperturas, NQP21 comprobantes económicos y gasto único, NQP23 motor puro exacto sin persistencia operativa. Faltaban libro productivo, recepción multirrenglón atómica, identidad documental cruzada y guardas de apertura/gasto tras recepción.

## Implementación y efectos

| Eje | Fecha | Efecto físico y económico |
|---|---|---|
| Apertura NQP20 | Corte individual | Snapshot físico/costo probado, conservado como historia |
| Compra histórica NQP21 | Anterior o igual al corte | Hecho económico documental; sin recepción ni promedio |
| Compra operativa NQP22 | Posterior a cada corte y compatible con último evento | Recepción por artículo, libro exacto, un gasto por factura y auditoría |

Migración 0003 aditiva con cuatro tablas: `micro_receipts`, `micro_receipt_lines`, `micro_ledgers`, `micro_valuation_events`. FK cabecera/gasto, renglón/micro, evento/renglón/libro y libro/apertura; unicidad de documento, gasto, request, ficha/apertura y pares libro/revisión/request. Cuatro triggers INSERT/UPDATE impiden repetir documento o gasto entre histórico y operativo. Drizzle y snapshot coinciden: db:generate posterior no produjo cambios. Migraciones0000–0002 y motor `valuation.mjs` intactos.

`MICRO_RECEIPT_SAVE` usa el clon de dominio y el batch único de application-store/writePlan con guard CAS de revisión. Documento, renglones, libros/eventos, gasto y auditoría confirman juntos; fallo tardío de FK revierte todo. request_id global en operaciones micro; replay canónico verifica actor y payload, incluso si A creó borrador y B confirmó. No se usa audit para almacenar el libro. Cada auditoría conserva actor/fecha/request/comprobante/payload y los eventos se vinculan duraderamente a sus renglones.

CASH/PEN al contado, proveedor/referencia/fecha/fuente explícitos, de 1 a 100 artículos distintos por factura, kg hasta0.001 conservados en gramos y dinero en céntimos. Precio e importe bruto deben conciliar con el redondeo monetario existente. Los descuentos se documentan por artículo y su suma debe coincidir con el descuento de factura; los netos deben sumar el total pagado. Se rechaza reparto ambiguo y descuento excesivo. Cero monetario documentado se acepta; costo desconocido null de apertura positiva bloquea recepción.

El flete se registra por el flujo de Gastos LOGISTICS independiente, sin capitalizar ni prorratear. Un gasto candidato con fecha e importe coincidentes impide crear otro hasta revisar su procedencia; no se vincula por heurística a una recepción. Las compras confirmadas son inmutables; no hay correcciones/anulación operativa NQP35. Los borradores completos no generan gasto, libro ni recepción y se confirman con expected_version.

MICRO_CORRECT rechaza aperturas con movimientos aceptados; EXPENSE_CANCEL y el vínculo histórico protegen el gasto de recepción. Stock actual y costo medio se consultan desde el libro exacto; la apertura sigue como snapshot. No se alteran macros, fórmulas, producciones, costos cerrados, ventas, cobros ni movimientos de terminados. No hay consumo automático NQP28, crédito, reservas ni recetas comerciales nuevas.

## Validación real

| Verificación | Resultado |
|---|---|
| npm run verify local | EXIT0; 544 pruebas, 538 PASS, seis TODO históricos, cero fallos; tres TypeScript, lint, formato, build y distribución PASS |
| Suite independiente final | 6/6 PASS, incluido caso SQL agregado durante validación y reejecutado después |
| E2E completo final después del build | EXIT0; 45 pruebas / 45 PASS / cero fail y skip |
| Dominio e integración | Multirrenglón2/17/25/100, descuentos, cero/null, límites, fechas cruzadas, snapshots y tablas protegidas |
| HTTP real | 401/403/422, CSRF, ADMIN/OPERATOR/VIEWER y cero escrituras rechazadas |
| SQLite | Dos conexiones y dos procesos leyendo misma revisión: único ganador, sin doble gasto/stock/libro perdido |
| Migración y recuperación | Desde0002, rollback FK tardío, backup/restore exactos, integrity_check=ok y foreign_key_check vacío |
| Distribución | 2090 archivos, 69 paquetes runtime, cero privados y cero paquetes retirados |
| UI | Operativas/históricas separadas, A–Z, foco inicial/retorno y Tab, borrador/confirmación/recarga, consulta de ambos roles, 1440/390 claro/oscuro |

La corrida local verify cargó 544 casos antes de incorporarse el sexto test SQL del revisor; después se ejecutaron los seis propios completos. Las CI sobre el SHA final verifican el conjunto final completo. No se retiraron tests ni los seis TODO I14–I19. El E2E ampliado verifica mensajes de corte/descuento/cantidad0/costo desconocido/duplicado y compara todo el estado después de cada rechazo.

Oráculo exigido: 5 kg a S/2 + 5 kg a S/4 = 10.000 g, valor 3.000 céntimos, promedio 300 céntimos/kg (S/3). Segundo micro con libro independiente y un único gasto de factura. Flete sintético posterior no altera ningún libro. Medición de dominio en sesión local con carga de pruebas: 100 compras / 375 ms; tramo 100→500 / 10.728 ms, 500 gastos y 500 eventos por micro exactos. Es una medición sintética acotada; no acredita volumen máximo ni autorización de operación real. El motor conserva su límite de 10.000 eventos y su coste creciente de replay.

## Revisión independiente y hallazgos

Dos P2 cerrados y revalidados: índices SQL compuestos ausentes inicialmente de Drizzle/snapshot; y replay de B tras confirmar borrador creado por A, que comparaba erróneamente el creador de documento con el actor de la operación. Suite propia con seis casos, SQL directo, carry tras ISSUE sintético en memoria, FK/UNIQUE/triggers y robo de request entre actores/comandos. Acta de cotejo final incluida. **Sin P0–P2 abiertos.**

Revisión visual separada: disposición ship limitada a 12 capturas, sin hallazgos materiales P0–P2. P3 opcional: altura de «Retirar renglón» en escritorio, sin cambio por no ser bloqueante. No se atribuye certificación WCAG ni recorrido exhaustivo de teclado/contraste a imágenes. Los escenarios funcionales se respaldan en E2E/HTTP/dominio. La documentación visual preexistente PRODUCT/sidecar mantiene discrepancias de alcance registradas por documenter, sin reparación ajena a esta tarea.

## CI del commit final

SHA exacto: `bc6182dd886f2bddf5f306e5c89224f8b652f90c`.

| Evento | Run | Job | Resultado |
|---|---|---|---|
| pull_request | [42524012584](https://github.com/VicWaltzO/NutrequinePro/actions/runs/42524012584) | 128863435343 | completed/success; 539 PASS + 6 TODO; E2E 45/45 |
| push | [42523946606](https://github.com/VicWaltzO/NutrequinePro/actions/runs/42523946606) | 128863236646 | completed/success; 539 PASS + 6 TODO; E2E 45/45 |

Ambas CI incluyen verify y test:e2e. Estado remoto final PR en borrador, sin merge. Logs y resúmenes se incluyen en ci/. La aprobación humana y la revisión técnica posterior de ChatGPT siguen pendientes.

## Respaldo, reversión y entregables

Plan previo: inspeccionar catálogo vigente, backup externo, migración aditiva en copia sintética, cotejo de tablas previas, integridad/FK y restauración. Evidencia exportada de before/old versión 3 y synthetic/after/restored versión 4. Reversión del esquema por restaurar respaldo anterior con versión anterior, nunca borrar movimientos ni recalcular compras confirmadas.

Exactamente cuatro archivos oficiales: 03_REPORTES/NQP26-22_REPORTE.md; 03_REPORTES/NQP26-22_MATRIZ.csv; 04_EVIDENCIAS/NQP26-22_EVIDENCIAS.zip; 05_BITACORA/NQP26-22_ORDEN_CODEX.md. ZIP con logs finales e intentos corregidos, fuentes acotadas/contratos, migración, snapshots sintéticos sin bases ni credenciales, capturas, actas, diff, blobs y manifiesto SHA256 de cada entrada excepto el propio manifiesto. Capturas y evidencias locales no están en el commit.

**Pendiente:** revisión técnica de ChatGPT y aprobación expresa del usuario antes de integrar. No fusionar, desplegar ni operar con datos empresariales reales a partir de esta entrega.
