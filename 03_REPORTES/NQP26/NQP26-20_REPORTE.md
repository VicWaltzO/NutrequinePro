# NQP26-20 — Catálogo y apertura de microinsumos

Estado: IMPLEMENTADO Y VALIDADO; PR EN BORRADOR. Pendiente de revisión técnica posterior de ChatGPT. No autoriza integración ni despliegue.

## Diagnóstico previo y base

Consulta remota realizada el 4 de noviembre de 2026 (America/Bogota): PR #31 OPEN/DRAFT, merged=false, head 0f497afbc79c4b617c9c6f98aec00066f20e5d8b; origin/main actualizado por fetch: c50e8e5ab2fdb7de3ff5f1658afbddac263f5e12. NQP26-20 es independiente de #31; no se apila sobre él. Worktree separado C:\Users\vicve\.codex\worktrees\nqp26-20\Nutrequine Pro, rama codex/nqp26-20-microinsumos. Checkout original con cambios ajenos conservado.

Leídos paquete de cuatro archivos, ficha 02_TAREAS/NQP26-20.md, fuentes A/B y fronteras R06/07/08/32/52/53. La tabla nueva prevalece sobre antecedentes. El ZIP anterior de revisión se trató como evidencia histórica, nunca como estado remoto actual.

Antes de implementar: ingredients y formulaIngredients estaban vinculados a fórmulas de producción; inventoryMovements y stock() representan producto terminado. No existe correspondencia autorizada entre ing-1..10 y los IDs operativos. Reutilizar ingredients habría mezclado identidades y precios históricos; por ello se separaron microIngredients y microOpenings. Se reutilizan dispatcher, permisos, audit, correctionFields, persistencia transaccional y guards de revisión, sin crear otro servidor ni almacén terminado.

## Contrato implementado

Catálogo vacío por defecto, 17+ altas, nombres comerciales literales, PK técnico UUID e ID operativo único permanente; 14 rechazado en dominio y SQL. No hay coincidencia ni fusión automática por nombre. Colina y biocolina mantienen fichas y aperturas propias; tampoco se equiparan marcas por semejanza.

Un solo almacén lógico MICROS. La apertura requiere cantidad neta explícita, fecha de corte, medición REAL/ESTIMATED y procedencia. Costo opcional, desconocido como null, independiente del precio de catálogo. No se infiere precio ni cantidad de recetas o envases. Kg hasta tres decimales convertidos exactamente a gramos enteros; soles a céntimos. Valoración inicial redondeada a céntimos mediante aritmética entera. Cero es válido y diferente de saldo sin registrar.

Una apertura por microinsumo con índice UNIQUE y FK. Replay canónico usa request_id existente. Duplicado con otro request_id se rechaza. Concurrencia entre stores se protege con revisión global SQLite; corrección requiere versión esperada entera, motivo y snapshots anterior/nuevo en auditoría de correcciones. Reemplaza el saldo, nunca añade otra entrada. Autor/fecha de creación se conservan; cada modificación queda en audit.

ADMIN administra catálogo y apertura/corrección; OPERATOR y VIEWER consultan. La política conserva la restricción vigente de ajustes de inventario a administrador. HTTP valida autenticación, CSRF y permisos antes de mutar; errores de dominio son 422. UI en Inventario → Microinsumos, orden nominal es-PE y búsqueda, vacío, saldo/kg, costo desconocido, trazabilidad, campos real/estimado y corrección con motivo. Formularios en línea y foco recuperado tras guardar/cancelar.

## Migración y recuperación

Migración aditiva 0001_spotty_thunderbolt.sql, esquema de versión 1 a 2, dos tablas vacías. No inserta maestro empresarial ni dosis, no altera tablas históricas. Arranque sigue rechazando migraciones pendientes: requiere preparación administrativa explícita según instalación local. No se abrió ni migró base empresarial. Se actualizaron fixtures comerciales para el catálogo de migraciones completo; las pruebas de adopción histórica preservan el esquema 0000 y simulan únicamente su puerto previo durante la preparación de datos sintéticos.

Recuperación operativa futura: detener servidor, respaldo verificado antes de migrar; aplicar migración explícita y verificar integridad. Para volver a binario anterior se restaura el respaldo previo en destino privado nuevo y se apunta esa versión al destino restaurado. No se ofrece down migration destructiva ni se borra información. Pruebas independientes y propias cubren upgrade sintético, rollback transaccional, replay, concurrencia y backup/restore.

## Referencia privada comprobada

CSV/JSON cotejados literalmente: 17 nombres, IDs 1–13 y 15–18; sin ID14. Dos recetas: Rosado/Potripregnant y Verde/Amarillo/Nutrelin+Hi-Performance. 14 dosis iguales, diferencias solo 16/17/18. Sumas Decimal exactas 16.65 y 17.45 kg por núcleo; por 20, 333.00 y 349.00 kg. Lipidol Prime ID13 es 0.15 kg en ambas. No se importaron ni versionaron nombres/dosis reales en código, seeds o fixtures. Estas dosis no validan existencias físicas; no se proporcionaron precios ni saldos reales.

## Fronteras preservadas

Sin compras históricas, gastos automáticos, recepciones futuras, promedio móvil, consumo de microinsumos, fórmulas productivas nuevas, sustituciones o reserva. NQP26-21 debe tratar compras anteriores al corte como hechos económicos que no suman por segunda vez el stock abierto. Se preservan las seis TODO I14–I19 y las reservas no se habilitan. Los comandos MICRO_* omiten el recálculo general de estados financieros de ventas para conservar literalmente históricos incluso con caches legados.

## Validación y revisión

Resultado final: 46 controles, 45 APROBADO y 1 CONFORME_EMULADO (A20-32). Sin P0–P2 abiertos.

| Comprobación | Resultado final | Evidencia en ZIP |
|---|---|---|
| verify local | exit 0; 507 tests, 501 PASS, seis TODO I14–I19, cero fallos | logs/nqp26-20-verify-passing.log |
| TypeScript/lint/formato/build | tres TypeScript, lint y formato PASS; build final PASS | verify-passing.log; lint-head.log; format-head.log |
| Distribución | 2083 archivos, 69 paquetes, cero privados y cero retirados | verify-passing.log |
| E2E local completo tras build final | exit 0; 42/42 PASS, cero fail/skip/cancel/TODO | logs/nqp26-20-e2e-passing.log |
| Micros propio | 4/4 PASS, dominio, SQLite y HTTP | logs/nqp26-20-micro-final.log; verify final |
| Revisión independiente | 7 dominio +2 SQLite +1 HTTP PASS; 26/26 archivos y hashes cotejados | review/independent-review.md; final-sha-check.json |
| SQLite y recuperación | upgrade, rollback, dos conexiones/sesiones, replay, backup/restore PASS | review/*sqlite*; synthetic-backup/; micro-final.log |
| Visual | ocho PNG compilados, 1440/390 claro/oscuro, foco y cero overflow de página | screenshots/final/; E2E y acta |
| CI push | completed/success, run 41944238070, job 126972360913 | ci.json; ci-push.log; ci-counts.json |
| CI PR | completed/success, run 41944315442, job 126972612808 | ci.json; ci-pr.log; ci-counts.json |

CI cotejada sobre SHA final exacto ec2bc52175a4fbea2d99d300e31f9614c872257e. En cada job: 507 tests / 501 PASS / seis TODO / cero fallos y E2E 42/42 PASS, sin fallos, omisiones o cancelaciones. Los pasos verify y test:e2e son success.

- Push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/41944238070
- PR: https://github.com/VicWaltzO/NutrequinePro/actions/runs/41944315442

El verify local exitoso valida el runtime del commit bba4af0abce87e09cd3385a94d0b11a9670bcb42. El commit posterior solo agrega una expectativa de pestaña a un E2E existente; lint/formato de HEAD y E2E completo se repitieron. Ambas CI ejecutaron verify completo y E2E sobre el SHA final exacto.

### Intentos fallidos conservados

No se ocultan los intentos anteriores: primera migración generada por Drizzle produjo un índice de expresión inválido y se sustituyó antes de publicar por columna operativa con UNIQUE/CHECK. La revisión independiente reprodujo y cerró seis hallazgos: coerción del ID, token temporal de concurrencia, NaN en edición de catálogo, migración SQL inválida, tipos implícitos en cantidad/precio/procedencia y recálculo colateral de estados de ventas. Repeticiones propias independientes finales PASS.

Primer verify global: 498 PASS / 3 FAIL / seis TODO; segundo: 500 PASS / 1 FAIL / seis TODO. Eran expectativas de conteos/esquema/selectores antiguas, actualizadas conservando las comprobaciones históricas. El tercero pasa 501/0/6. El primer E2E completo fue 41/42 por la expectativa de tres pestañas; se agregó Microinsumos, el archivo afectado pasó 1/1 y la repetición completa final pasó 42/42. No se redujeron coberturas ni se ampliaron timeouts para aprobar.

También se conservan los fallos dirigidos de fixture con permisos amplios (corregido usando directorio sintético privado), localizador de fecha ambiguo, nombre accesible de medición y expectativa de separador decimal contraria a es-PE. Un intento de UI coincidió con reconstrucción de dist-node; se repitió secuencialmente sobre distribución final. Las capturas transitorias se sustituyeron por capturas estables con animaciones deshabilitadas al fotografiar.

### Entrega y sincronización

PR #32 OPEN/DRAFT, merged=false: https://github.com/VicWaltzO/NutrequinePro/pull/32

Rama codex/nqp26-20-microinsumos; head remoto comprobado ec2bc52175a4fbea2d99d300e31f9614c872257e. Dos commits: bba4af0 (funcionalidad) y ec2bc52 (expectativa E2E). Worktree limpio. Diff final: 26 archivos, 2330 adiciones y 36 supresiones, incluyendo snapshot Drizzle generado. No merge, despliegue ni acceso empresarial real.

Los únicos cuatro entregables son este reporte, NQP26-20_MATRIZ.csv, NQP26-20_EVIDENCIAS.zip y NQP26-20_ORDEN_CODEX.md en las carpetas oficiales. El ZIP contiene manifiesto SHA256 por entrada y copias finales de reporte/matriz/orden con sus hashes, además de logs completos, código de pruebas independientes, referencia privada y respaldo exclusivamente sintético. Los cuatro SHA256 completos se calcularon y verificaron al finalizar, sin crear un quinto archivo externo; el manifiesto no se incluye a sí mismo.

La revisión independiente fue realizada por otro agente y no constituye una GitHub Review humana. No ejecutó la suite completa del autor; sus 10 pruebas propias y cotejos están diferenciados. La revisión técnica posterior de ChatGPT permanece PENDIENTE y no se autoriza integración.

Límites: móvil emulado, sin equipo físico ni certificación WCAG integral; datos sintéticos, sin inventario empresarial validado. Revisión independiente por otro agente con pruebas propias, diferenciada de las suites del implementador. La revisión posterior de ChatGPT sigue pendiente.
