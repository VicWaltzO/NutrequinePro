# NQP26-21 — Registro económico histórico de microinsumos

Fecha: 2026-11-05 (America/Bogota). Implementado y verificado; pendiente de revisión técnica posterior de ChatGPT. Sin autorización de integración ni despliegue.

## Base y verificación previa

GitHub y git fetch origin confirmaron main en be084d68b603b9cc42b63198be78a04d99f5a5b0. PR #32 ya fusionado el 2026-11-05, cabeza ec2bc52175a4fbea2d99d300e31f9614c872257e, merge be084d68b603b9cc42b63198be78a04d99f5a5b0. PR #31 también ya fusionado, merge 79f7b97c62ec3f918f919da19abc180846182a01. El estado del adjunto era anterior; se usó el estado remoto vigente. No se fusionó, retargeteó ni modificó ninguno de esos PR.

Worktree independiente: C:/Users/vicve/.codex/worktrees/nqp26-21-historicos/Nutrequine Pro. Rama codex/nqp26-21-historicos desde origin/main. El checkout primario tenía modificaciones de AGENTS, eliminaciones en demo-linkedin y archivos locales; no se editaron ni incluyeron. Las únicas escrituras previstas allí son estos cuatro entregables.

Se leyeron AGENTS raíz/app, revisión técnica NQP26-20, orden adjunta, matriz de 42 controles y ficha oficial 02_TAREAS/NQP26-21.md. Se cotejaron fuentes A/B, R07–09, R29–31, R49–50 y R53 corregida. Sin discrepancia de negocio: R53 exige compras/gastos faltantes anteriores al corte, no reconstrucción de consumos. NQP26-22 y NQP26-23 quedan fuera. Los hashes de las fuentes están en el ZIP.

## Diagnóstico de brecha y contratos

Antes existían catálogo microIngredients, saldo físico microOpenings y los comandos MICRO_SAVE/OPEN/CORRECT, pero no una identidad de comprobante histórico. expenses representaba egresos con fecha, importe entero en céntimos, estado e imputación opcional a lotes. balanceSummary suma una vez los gastos no anulados sin production_cost_id dentro del período; no fue modificado. Registrar un gasto por renglón habría duplicado el total de una factura. Inferir stock de una compra previa habría duplicado la apertura.

Se incorpora un registro aditivo con microPurchases (cabecera) y microPurchaseLines (renglones versionados), sin módulo general de proveedores. Cabecera: tipo documental/manual, proveedor opcional según estado, referencia, fuente, fecha, importe y descuento documentados, contado PEN, estado, versión, autor/fecha y expense_id único. Línea: micro_ingredient_id técnico, gramos enteros, precio/importe en céntimos o null, corte validado y versión vigente. Colina y biocolina siguen siendo identidades separadas; no se vinculan macros.

MICRO_PURCHASE_SAVE guarda borrador o confirma/rectifica. Confirmar exige fecha y corte por cada micro, kg > 0 con hasta 3 decimales, importe total positivo comprobable y revisión expresa de gastos. Se rechaza una fecha conocida posterior al corte incluso en borrador. Importes usan 2 decimales y gramos/céntimos enteros; precio × gramos se redondea por renglón al céntimo con la regla existente roundedProduct. Desglose completo menos descuento debe igualar exactamente total; desglose parcial no puede excederlo. Un total de factura conocido puede conservar precios/desgloses desconocidos como null; un descuento exige desglose completo conciliado. Borradores no generan gasto ni reservan un gasto existente.

Identidad documental normalizada NFKC, mayúsculas y espacios: tipo + emisor + referencia; referencia manual global independiente del proveedor. UNIQUE impide un segundo documento, incluso después de anularlo; expense_id UNIQUE impide doble vínculo. Un request_id idéntico con mismo contrato devuelve replay; alterado se rechaza. Un documento repetido con otro request_id se rechaza sin mutación.

Un gasto existente se selecciona por su ID explícito tras revisar el comprobante, no por heurística. Se exige fecha/importe iguales, estado confirmado, ausencia de imputación a producción/costo/venta/sede/ingrediente y ningún otro vínculo. Se conserva byte por byte. Una coincidencia de fecha/importe impide generar automáticamente otro gasto y exige revisión. Los gastos antiguos carecen de identidad documental estructurada: la revisión administrativa del original es necesaria; el sistema no certifica comprobantes externos no identificados ni resuelve homónimos de proveedores por sí mismo. No se reescriben gastos previos por similitudes de nombre/importe.

Confirmar una factura nueva crea UN gasto con fecha original y sin costo de lote. La cabecera, todas sus líneas, el gasto y auditoría se guardan en un único batch transaccional SQLite con revisión optimista. Una falla FK posterior al gasto/cabecera revierte todo. Dos conexiones competidoras no generan dos hechos económicos.

Correcciones exigen expected_version y motivo; archivan líneas anteriores y dejan snapshots de corrección. Identidad, fecha y gasto confirmados son permanentes. El importe propio puede rectificarse con efecto en su período original. El gasto preexistente vinculado no se reescribe. MICRO_PURCHASE_CANCEL conserva documento y auditoría; anula únicamente el gasto propio. Si era un gasto previo, se conserva. EXPENSE_CANCEL se bloquea mientras haya vínculo documental confirmado. MICRO_CORRECT no puede mover un corte de modo que invalide una línea vigente confirmada; las líneas archivadas no bloquean.

## Integridad y alcance preservado

Migración 0002_cheerful_trish_tilby.sql: solo dos tablas vacías, tres FK y dos índices UNIQUE. Drizzle y state-schema reflejan las relaciones. No se cambian las migraciones 0000/0001 ni sus snapshots. La migración se ensayó sobre una instalación sintética 0001 con comparación por tabla, respaldo anterior, actualización y restauración anterior/posterior. integrity_check y foreign_key_check pasan mediante los procedimientos existentes. No se aplicó a ninguna base empresarial.

El comando documental nunca llama inventoryMovements ni modifica microOpenings, stock(), costo de apertura, promedios, ingredients, fórmulas, producciones, productionIngredients, productionCosts, ventas, pagos o snapshots. No refresca financial_status de ventas por una operación MICRO_. Los ensayos comparan todas las tablas ajenas a la operación y el stock terminado.

Caso obligatorio verificado: apertura 5 kg al 30/10, compra documental 25 kg del 10/10 → permanece 5 kg; cero movimientos nuevos; ningún consumo/merma de 20 kg inferido. El gasto nuevo modifica el resultado de octubre por su importe exacto; noviembre permanece idéntico. Vincular un gasto anterior genera cero gastos y cero delta financiero. Dos ingredientes del mismo comprobante generan una cabecera y un único gasto.

Sin compras operativas futuras, recepción física multirrenglón, promedio móvil/ponderado, cuentas por pagar, flete capitalizado, consumos automáticos, sustituciones o reservas. No se editan históricos productivos. Se usan exclusivamente fixtures sintéticos.

## Seguridad e interfaz

ADMIN escribe; OPERATOR/VIEWER consultan. Validación server-side de campos, tipos estrictos, decimales, fechas, identidad, cortes y versiones. CSRF y autenticación existentes preservados; pruebas HTTP reales 401/403/422 sin escritura rechazada. Auditoría conserva actor, rol, request_id, payload y correcciones.

Inventario → Microinsumos contiene «Compras históricas documentales»: formulario, borradores, lista, búsqueda, confirmación económica explícita, selector de gasto previo, revisión de duplicados, rectificación y anulación. Los selectores nominales están ordenados A–Z. Se muestran fuente, autor, versión, cantidades documentales, corte y gasto vinculado; el texto indica que no se recibe stock. Se conservó el diseño existente y se verificaron claro/oscuro, escritorio 1440×1000 y móvil emulado 390×844, foco de Tab y devolución al cancelar, etiquetas y mensajes. Detector mecánico impeccable: sin hallazgos. No se afirma móvil físico ni auditoría WCAG integral.

## Validación ejecutada y hallazgos

- npm ci: dependencias instaladas en worktree, Node 24.18.0.
- Primera verify: 514 pruebas, 505 PASS, 3 FAIL y 6 TODO; fallaron expectativas antiguas de conteo de tablas/selectores. Actualizadas explícitamente para las dos tablas/tres selectores, manteniendo la cobertura histórica. Fixture de migración futura pasa de 0002 a 0003.
- Segunda verify: 514 pruebas, 508 PASS, 0 FAIL, 6 TODO; tres TypeScript PASS; lint detectó no-control-regex. Sustituido por comparación equivalente de code points. El revisor independiente cotejó equivalencia en los 1.114.112 code points Unicode.
- verify final: EXIT 0; 514 pruebas / 508 PASS / 0 FAIL / 6 TODO I14–I19; TypeScript general/Node/cliente, lint, formato, build completo y auditoría de distribución PASS.
- Build final producido por verify, seguido de npm run test:e2e completo: 44/44 PASS, cero fallos/omisiones/TODO. E2E dirigido nuevo también PASS; capturas sintéticas en el ZIP.
- Revisión independiente de otro agente con 13 pruebas propias de dominio/SQLite/HTTP: 13/13 PASS. Hallazgos corregidos: desglose parcial mayor al total (P1), borrador postcorte (P1), corte bloqueado por líneas archivadas (P2), orden nominal y estado sin coincidencias (P2). Sin P0–P2 abiertos; acta y hashes vinculados al SHA final dentro del ZIP. No equivale a revisión humana en GitHub.
- git diff --check, revisión del diff/staged, exclusión de credenciales/datos y cotejo de origen/push: PASS. La distribución no incluye evidencias, bases ni configuración privada.

## Entrega y CI final

Commit: d4f305254dfa02a8cdcd5981f15aa6fc5799bd76. Rama sincronizada sin force push. PR borrador: https://github.com/VicWaltzO/NutrequinePro/pull/33, base main, no fusionado.

CI push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/42051444538 — job 127328292210 completed/success.
CI pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/42051510321 — job 127328519616 completed/success.
Ambas cotejadas contra head_sha d4f305254dfa02a8cdcd5981f15aa6fc5799bd76: verify y test:e2e exitosos, 514 pruebas/508 PASS/6 TODO y E2E 44/44. Metadatos/jobs/logs remotos en el ZIP.

Cuatro archivos oficiales: este reporte, matriz 42 controles, ZIP de evidencia con manifiesto SHA-256 y copia de orden/bitácora. 41 APROBADO y A21-34 CONFORME_EMULADO. Pendiente únicamente la revisión técnica posterior solicitada de ChatGPT. Sin merge, deploy ni activación de reservas.
