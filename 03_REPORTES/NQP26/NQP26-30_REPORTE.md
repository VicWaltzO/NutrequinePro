# NQP26-30 — Cierre físico del molino

Estado: EN REVISIÓN TÉCNICA POSTERIOR; SIN AUTORIZACIÓN DE INTEGRACIÓN.
Fecha: 2026-11-14T00:41:25.383598-05:00.
Base df7d9faa7b9e9f80e2b3a7d69f5ae5949a32a19e. SHA final 52d1982f7a06819ae00741a9eda1bf55c89ad429.
PR borrador: https://github.com/VicWaltzO/NutrequinePro/pull/42.

## Implementado
Cada línea-producto representa un lote completo y se cierra independientemente una sola vez, con todos sus núcleos vinculados y declaración del molino de lote terminado. ADMIN/OPERATOR registran los sacos completos reales de25kg. No hay recepción parcial del mismo lote.

Con40 previstos,39 reales producen25kg de merma equivalente estimada y38 reales producen50kg. No es pesaje del sobrante ni pérdida monetaria adicional. Un plan inferior25kg puede cerrarse con0 sin entrada PRODUCT. El molino es fábrica y almacén, sin traslado ficticio. Se mantienen1–3productos separados, identidades y presentaciones.

La microfórmula prevista y las efectivamente confirmadas siguen diferenciadas; una divergencia exige conformidad explícita. No se repiten ISSUE micro ni sus costos. Consumo macro una vez según cantidades congeladas del contrato legacy. Históricos y snapshots preservados. Costo definitivo null, sin gastos nuevos ni prorrateos31/32/33.

Migración0010 aditiva sin modificar0000–0009. Evento de cierre inmutable por línea con FK/UNIQUE/CHECK/triggers, CAS y replay por actor/payload. Stock continúa derivado de inventoryMovements, sin producción legacy paralela. Entrada comercial, macro, cierre y auditoría atómicos. Integridad previa al batch cubre también importaciones lógicas iniciales.

## Probado
-  Suite focal18/18PASS, incluidas9pruebas propias del revisor independiente.
-  Rendimientos40/39/38;0sacos/10kg estimados; fracciones, fechas, valores inválidos, permisos, lotes incompletos y regresiones históricas.
-  SQLite sintético: replay/colisiones, un ganador entre dos conexiones y dos procesos, rollback por auditoría y última sentencia; metadata/FK/triggers e inmutabilidad.
-  Upgrade0009→0010, hashes históricos, respaldo/restauración sintéticos íntegros.
-  HTTP401/403/422/409 y CSRF; OPERATOR/VIEWER; GET no escribe.
-  Verify final: {'tests': '643', 'pass': '637', 'fail': '0', 'todo': '6', 'skipped': '0'}. Tipos raíz/servidor/cliente, lint, formato, build y distribución: ver log completo.
-  E2E final completo tras build: {'tests': '52', 'pass': '52', 'fail': '0', 'todo': '0', 'skipped': '0'}. Flujo específico39/38/40, pérdida de respuesta/replay, recarga, ausencia de reingreso, escritorio/móvil emulado. Capturas inspeccionadas.
-  Review independiente final9/9PASS, P1 inicial corregido, sin P0–P2 abiertos confirmados en ámbito focal. No sustituye revisión posterior de ChatGPT.
-  CI push + pull_request SHA exacto: {"pull_request": {"id": 43561572361, "event": "pull_request", "sha": "52d1982f7a06819ae00741a9eda1bf55c89ad429", "branch": "codex/nqp26-30-cierre-molino", "status": "completed", "conclusion": "success", "url": "https://github.com/VicWaltzO/NutrequinePro/actions/runs/43561572361", "jobs": [{"id": 132346213059, "name": "verify", "status": "completed", "conclusion": "success", "run_id": 43561572361, "logs_url": null, "steps": [{"name": "Set up job", "status": "completed", "conclusion": "success", "number": 1}, {"name": "Run actions/checkout@v4", "status": "completed", "conclusion": "success", "number": 2}, {"name": "Run actions/setup-node@v4", "status": "completed", "conclusion": "success", "number": 3}, {"name": "Run npm ci", "status": "completed", "conclusion": "success", "number": 4}, {"name": "Run npm run verify", "status": "completed", "conclusion": "success", "number": 5}, {"name": "Run npx playwright install --with-deps chromium", "status": "completed", "conclusion": "success", "number": 6}, {"name": "Run npm run test:e2e", "status": "completed", "conclusion": "success", "number": 7}, {"name": "Post Run actions/setup-node@v4", "status": "completed", "conclusion": "success", "number": 13}, {"name": "Post Run actions/checkout@v4", "status": "completed", "conclusion": "success", "number": 14}, {"name": "Complete job", "status": "completed", "conclusion": "success", "number": 15}]}]}, "push": {"id": 43561544886, "event": "push", "sha": "52d1982f7a06819ae00741a9eda1bf55c89ad429", "branch": "codex/nqp26-30-cierre-molino", "status": "completed", "conclusion": "success", "url": "https://github.com/VicWaltzO/NutrequinePro/actions/runs/43561544886", "jobs": [{"id": 132346124840, "name": "verify", "status": "completed", "conclusion": "success", "run_id": 43561544886, "logs_url": null, "steps": [{"name": "Set up job", "status": "completed", "conclusion": "success", "number": 1}, {"name": "Run actions/checkout@v4", "status": "completed", "conclusion": "success", "number": 2}, {"name": "Run actions/setup-node@v4", "status": "completed", "conclusion": "success", "number": 3}, {"name": "Run npm ci", "status": "completed", "conclusion": "success", "number": 4}, {"name": "Run npm run verify", "status": "completed", "conclusion": "success", "number": 5}, {"name": "Run npx playwright install --with-deps chromium", "status": "completed", "conclusion": "success", "number": 6}, {"name": "Run npm run test:e2e", "status": "completed", "conclusion": "success", "number": 7}, {"name": "Post Run actions/setup-node@v4", "status": "completed", "conclusion": "success", "number": 13}, {"name": "Post Run actions/checkout@v4", "status": "completed", "conclusion": "success", "number": 14}, {"name": "Complete job", "status": "completed", "conclusion": "success", "number": 15}]}]}}.

## Correcciones y autorización puntual
Ciclo1 corrigió P1 de importación lógica inicial sin macro/auditoría mediante assertMillIntegrity y preparación de auditorías sintéticas ejecutadas fuera del store.
Ciclo2 corrigió aserciones para verificar incremento sobre3sacos preexistentes; E2E filtra entradas del cierre. Una prueba independiente histórica persiste la evolución real por etapas. Resumen READY/CLOSED y etiqueta del origen ajustados. Se detectó P2 A30-28 al inspeccionar capturas: la merma cero mostraba0g. Se detuvo el push. El usuario autorizó expresamente «Sí, autorizo ese tercer ciclo limitado». Ciclo3 cambió únicamente el formato visual a kg en dos componentes y las comprobaciones E2E25/50/0kg; se repitieron verify/E2E completos. Esta excepción no se extiende a tareas futuras.
Verify inicial643=632PASS/5FAIL/6TODO: cuatro aserciones de saldo y una preparación de fixture histórico. E2E inicial42≠39 por3sacos previos. Se conservan logs fallidos; expectativas corregidas tras comprobar stock previo, sin ocultar defectos ni activar6TODO I14–I19.

## Pendiente y no comprobado
Revisión técnica posterior de ChatGPT y aprobación humana de integración. Sin merge, despliegue, bases reales ni reservas comerciales. partialReservations continúa deshabilitado; prioridad por fecha de entrega conserva su contrato protegido existente. No se declara implementado I14–I19 ni31/32/33. Costo final pendiente.
Móvil emulado no certifica dispositivos físicos ni WCAG. Rollback probado con respaldo integral sintético; no downgrade destructivo después de cierres, usar versión compatible o restauración integral autorizada. Importación lógica de snapshots con fórmulas desactivadas mantiene restricciones preexistentes29; backup/restauración binaria probado aparte.

## Diagnóstico y autorización previos (transcripción histórica)
# NQP26-30 — Diagnóstico previo

Estado: EN EJECUCIÓN. Diagnóstico registrado antes del primer cambio de código.
Base: df7d9faa7b9e9f80e2b3a7d69f5ae5949a32a19e, origin/main actualizado mediante fetch.
Worktree: C:\Users\vicve\.codex\worktrees\nqp26-30-cierre-molino\Nutrequine Pro.
Rama: codex/nqp26-30-cierre-molino. Checkout original con cambios ajenos preservado.

## Autorización comprobada
PR41 fusionado, SHA revisado87fd85db8387ded22c84b9d34ec5b59f62086bb9.
Evidencia primaria: chat «Revisar PR 41 de NutrequinePro», id01a1d837-3765-7a00-a8c7-487f0136d6d0; turno01a1d839-5bb6-7783-9b35-366e5c1fd615; mensaje del usuario01a1d839-5c6e-7732-a64b-c1bbf92a249d: «merge a main». El turno registra verificación y merge con expected_head_sha exacto. GitHub sin comentarios ni reviews formales; esto no invalida la instrucción humana del chat. La revisión técnica adjunta no se trató como autorización.

## Fuentes y comportamiento existente
Leídos orden técnica, 56 controles, revisión29, ficha oficial30 y fuentes A/B, R13–R18/R35–R36. journeys.mjs solo crea planes y vínculos de núcleos, no stock. journey-view.mjs deriva cobertura y fracciones exactas de ISSUE y costos históricos. Migración0009 hace inmutables cabecera, líneas y vínculos; exige actual_bags/waste_grams/final_cost_cents nulos al crear. No se modificarán migraciones0000–0009.
El circuito legacy en operations.mjs confirma sacos teóricos y genera CONSUMPTION_OUT macro. Además crea costos NUCLEUS/PACKAGING; no se reutilizará esa operación para evitar duplicación y costos inventados. El cierre legacy exige cobros reconciliados, ajeno al cierre físico solicitado.
Inventario usa inventoryMovements como fuente de saldo. execute-command mantiene reservas parciales aisladas por opción explícita; coverage/delivery-date contiene prioridad por entrega. No se habilitará esa opción. Persistencia usa CAS de revisión, batch SQLite transaccional, rollback y replay canónico en application-store.

## Decisiones empresariales expresas de esta tarea
Usuario autoriza: «Cada producto terminado por separado»; divergencia micro: «Sí, con conformidad explícita al cerrar»; fracciones inferiores a saco: «Sí, permitir cero sacos y merma estimada».
Cada línea es un lote completo, un cierre independiente e irreversible. Propuesta mínima: exigir totalidad de núcleos vinculados y declaración explícita de lote terminado. Micro prevista y efectiva permanecen diferenciadas; costo exacto se consulta desde ISSUE, sin reconsumo. Cero sacos no crea movimiento PRODUCT.

## Diseño mínimo y riesgos
Evento aditivo de cierre por línea con UNIQUE, FK jornada/línea/producto, actor/fecha y request_id; cantidad entera y merma equivalente = masa prevista menos sacos reales por peso comercial. Producto elegible BAG25kg; excluir CascoPlus+. Un movimiento PRODUCT por cierre positivo y un consumo macro por ingrediente congelado, auditados en una transacción, sin transferencias ficticias. No se sumará stock por producción legacy ni se crearán producciones paralelas.
Cambios previstos: dominio/vista de jornada, schema y migración posterior0009, state-schema/types, replay/permisos, modal/formulario y pruebas unitarias/SQLite/HTTP/E2E. Riesgos: duplicación, referencias poscierre, errores de presentación, costos/ventas históricos y conteos de tablas. Se probarán invariantes, 40/39/38, fallo tardío, concurrencia conexiones/procesos, upgrade y restauración sintéticos.
Rollback: antes de migrar, backup externo sintético y hashes. No downgrade destructivo; una vez existan cierres se requiere aplicación compatible o restauración integral de respaldo autorizado. Ningún ensayo usará bases reales.

## Validación pendiente
No se han ejecutado pruebas de implementación ni verify/E2E/CI/review. Cero ciclos de corrección utilizados. No PR ni commit todavía. Sin despliegue, merge, datos reales ni reservas habilitadas.


## Entrega
Cuatro archivos oficiales NQP26-30_ en03_REPORTES/04_EVIDENCIAS/05_BITACORA. ZIP con manifiesto SHA256 verificado de todas sus entradas salvo el propio manifiesto. Evidencias, capturas y datos locales excluidos de GitHub. Resumen sanitizado en app/docs/actualizacion-seguridad/NQP26-30.md.
