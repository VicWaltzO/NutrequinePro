# NQP26-33 — Diagnóstico previo

Estado: **BLOQUEADO_DECISION_NEGOCIO**. Fecha: 14/11/2026, Colombia. Diagnóstico estático, sin implementación ni certificación de pruebas.

## Integración y control humano

Criterio actualizado por instrucción expresa del usuario: «si ya está fusionado es porque ya fue autorizada y pasó el control humano». Se elimina la exigencia de recuperar una autorización adicional para una integración ya fusionada. La integración del PR #44 se acepta como constancia suficiente de autorización y control humano.

Consulta GitHub y git fetch origin main: PR #44 fusionado; head 3082d9dabbcfcfebfa3ac73cd64e45e4d4f22b16; merge y origin/main 2fa14d5b9ac657a5ba29e99261e365f856434ea8. Fuente: https://github.com/VicWaltzO/NutrequinePro/pull/44

Esta instrucción sustituye la exigencia documental previa sobre el permiso de merge. No aprueba por sí misma una política económica nueva para NQP26-33. Las alternativas siguientes son propuestas pendientes, no políticas adoptadas.

## Fuentes y precedencia

Petición actual del usuario como alcance y límites; paquete leído como especificación condicionada, no como permiso independiente. Leídos AGENTS raíz/app, orden NQP26-33, revisión NQP26-31 y matriz completa de 53 controles. Leídas fichas oficiales locales NQP26-33 y NQP26-05, R37/R38/R39/R40 y examinada fuente A mediante búsqueda. R38 elige promedio ponderado por producto, no fija evento de reconocimiento ni autoriza reconstrucción retrospectiva. Las fichas locales son especificaciones: su estado textual «Pendiente» no demuestra estado del código.

Código examinado por git show/git grep contra **origin/main = 2fa14d5b9ac657a5ba29e99261e365f856434ea8**, no contra el checkout local con cambios previos. Ninguna base empresarial abierta.

## Contratos efectivos y brecha

- app/features/produccion/domain/mill-cost.mjs: millCostSummary toma última millChargeHistory y último MILL_COST_INPUT; basis INFORMATIONAL_VARIABLE, fracciones BigInt y total/unit null si faltan componentes o divisor válido. MILL_COST_INPUT conserva versiones en corrections y auditoría; no constituye reconocimiento del costo comercial.
- app/features/produccion/domain/mill-close.mjs: cierre crea entrada PRODUCT vinculada mediante movement_id y mantiene final_cost_cents=null. Cierre físico no congela costo. journeys.mjs y tipos conservan también final_cost_cents null.
- app/features/inventario/domain/stock.mjs: saldo físico suma inventoryMovements por product_id; cantidad y peso. Los nombres *_kg almacenan magnitudes escaladas en gramos en estos contratos. inventoryAdjust permite ingresos directos/ajustes con presentación, peso y motivo, sin costo reconocido ni evidencia económica obligatoria.
- app/shared/types/domain.ts y shared/domain/presentation.mjs: snapshots de unidad/peso/política; SaleItem guarda precio de venta/subtotal, no COGS congelado. ReturnItem enlaza sale_item_id y cantidades, sin costo histórico. No confundir precio al cliente con costo.
- app/features/ventas/domain/operations.mjs outputSale crea movimientos SALE_OUT (o compensación) con presentación y source_id; no valoración. commands.mjs separa confirmación y entrega: pedido pendiente no genera salida por la ruta sin reservas. Entrega invoca outputSale; rectificación entregada revierte líneas antiguas y emite nuevas; anulación repone saldo no devuelto. Debe añadirse en el futuro vínculo económico inequívoco por línea/movimiento sin reescribir lo anterior.
- returnCreate exige entrega, límite por línea y genera RETURN_IN. economic_amount reduce deuda comercial: NO es costo de retorno. Su futura valoración necesita snapshot original o tratamiento explícito si la venta es legacy sin costo.
- coverage.mjs ya contiene prototipo de asignaciones, prioridad y compensaciones; execute-command y application.mts solo lo habilitan con partialReservations===true. No activar: su SALE_OUT de cobertura pendiente no puede interpretarse automáticamente como entrega/COGS.
- productionSummary usa actual_charge con fallback teórico y productionCosts vigentes: tampoco es una asignación histórica definitiva por unidad comercial.
- app/features/balance/domain/summary.mjs resta costos de producción (reales si conciliados, estimados en caso contrario), además de gastos; no usa COGS por entrega. Restar un nuevo COGS además de esos costos duplicaría el reconocimiento. Separar nuevo subregistro de valoración del balance vigente hasta aprobar su alcance contable.
- Persistencia: estado revisado por execute-command, permisos, auditoría y revisión; catálogo SQLite versionado 0000–0010 con hashes en lib/sqlite/schema.mjs. No se diseñó todavía DDL ni se ejecutaron migraciones. La atomicidad/idempotencia/concurrencia del nuevo contrato deberá demostrarse con pruebas propias; la inspección no las certifica.

Faltan: evento y responsable de reconocimiento; documentos fuente válidos y fecha de corte; valor total/cantidad/presentación y enlaces de origen; saldo inicial económico verificable; política ante entradas sin costo y ventas previas; orden efectivo de eventos versus fechas retroactivas; costo original de retorno/rectificación; destino de diferencias posteriores; reglas de redondeo/residuo y permisos. BASE 50 kg y CascoPlus+ 2.2 kg necesitan fuentes para ingresos directos, no heredan costo del molino.

## Alternativas para decisión humana (ninguna aprobada)

**A — Reconocimiento explícito congelado (propuesta recomendada).** Evento separado de valoración por entrada/lote/producto/presentación, aprobado por responsable autorizado con documentos, fecha, cantidad y snapshot completo de fuente. El costo variable sigue siendo consultable. Apertura económica solo del stock existente verificado a una fecha de corte; no reconstruir ventas cerradas. Stock desconocido permanece sin valor conocido, nunca cero; para primera versión se propone bloquear nuevas entregas del grupo compatible con saldo sin valorar, permitiendo pedidos pendientes. Esto restringe operaciones hasta completar documentación. Contablemente permitiría subregistro de existencias y COGS desde el corte, sin cambiar el balance vigente ni crear gastos/asientos automáticos. No se presenta como contabilidad oficial ya aprobada.

Promedio móvil propuesto por producto y presentación compatible: (valor anterior + valor reconocido de entrada)/(cantidad anterior + entrada); venta usa promedio inmediatamente anterior, congela costo y residuo determinista. Separar BAG de 25 kg, BASE BAG de 50 kg y BOTTLE de 2200 g, incluyendo política/peso real compatible. Orden transaccional auditable; no insertar eventos retroactivos que recalculen cierres. Registrar devoluciones parciales/total al costo histórico proporcional de la salida, con residuo para que el retorno total iguale el original. Rectificaciones compensan snapshots originales y valoran solo nuevas salidas según política aprobada; no modificar documentos históricos.

Conciliación posterior no sustituye snapshot. Diferencia requiere evento explícito aprobado. Propuesta conservadora inicial: registrar discrepancia pendiente sin revalorar automáticamente inventario ni ventas; su reparto entre existencias y resultado del período exige política empresarial separada. Ventas legacy/devoluciones sin costo original quedan sin valoración automática y requieren resolución documental explícita. Cero solo con evidencia y aprobación; cero sacos no genera unitario. Redondeo propuesto half-up a céntimos en salida, aritmética racional interna y absorción del residuo en última salida; debe aprobarse con casos de precisión antes de codificar.

**B — Promedio exclusivamente informativo.** Proyección usando fuentes visibles, con avisos de incompletitud y separación de unidades. Permite explorar sin reconocer activos/COGS ni alterar balance. Puede cambiar tras conciliaciones; no satisface los criterios oficiales de costo histórico y requiere autorización si se modifica el producto.

**C — Política empresarial alternativa documentada.** La empresa puede definir costos provisionales reconocidos y ajuste posterior prospectivo, o reconocimiento solo con liquidación definitiva. Debe definir fuente, aprobador, saldos legacy, salidas previas, devoluciones y diferencias. La modalidad provisional permite operar antes, pero exige más control de ajustes y separación de cifras provisionales/definitivas; la definitiva retrasa valoración y puede detener entregas. Ninguna autoriza reemplazar históricos silenciosamente.

## Política concreta pendiente de aprobación G2

Aprobar o corregir conjuntamente: opción A; responsable y documentos admitidos; fecha de corte y apertura verificada; bloqueo de nuevas entregas del grupo con costo desconocido; tratamiento manual documentado de retornos legacy; congelación de COGS al entregar; devoluciones al costo original; compensaciones sin edición histórica; discrepancias posteriores pendientes de resolución; orden transaccional y redondeo con residuo; subregistro económico separado sin alterar balance/gastos existentes. Si se desea incorporar resultado contable al balance, hace falta decisión específica sobre sustitución de costos de producción y prevención de duplicidad. R38 por sí sola no decide estos puntos.

## Plan condicionado y límites

Rutas candidatas: dominio nuevo de valoración; inventario/ventas/producción como puntos de enlace; shared/types; persistencia y eventual migración aditiva justificada; consulta/UI solo tras aprobación de alcance. No crear esquema supuesto ni stock físico paralelo. Preservar fórmulas, ISSUE, consumos, cierres, notas, costos ya registrados y migraciones 0000–0010. No modificar NQP34/35 ni habilitar reservas.

Pruebas futuras: dos entradas sintéticas 10 unidades a S/100 y 20 a S/160 => promedio S/140, venta de 5 => costo S/700 y saldo 25/S/3500 (ejemplo matemático, NO prueba ejecutada); nueva conciliación no altera ese S/700. Añadir devoluciones y rectificaciones con nuevas entradas, 40/39/38/0 sacos, null/cero, tres productos y presentaciones, precisión/importes grandes. Unitarias, SQLite real sintética, dos conexiones/procesos, CAS/replay actor/payload, rollback tardío, respaldo/restauración, HTTP permisos/CSRF/errores/GET y E2E notas/balance. verify y E2E tras build, CI del SHA final y revisión independiente nueva con pruebas propias; máximo dos ciclos de corrección.

No se ejecutaron tests ni revisión independiente de implementación porque G2 está pendiente. Cero ciclos automáticos de corrección. Sin cambios de código, rama, worktree, commit, push, PR, merge, despliegue ni bases reales. Los cambios previos del usuario se preservaron. Únicamente este diagnóstico local; los cuatro entregables oficiales se reservan a la ejecución autorizada. La excepción documental de la orden condicionada se sigue por remisión expresa del usuario al paquete, no como autorización autónoma. No se publica este expediente local en Git.

## Estado individual de los 53 controles complementarios

VERIFICADO_DOCUMENTAL solo acredita lectura/evidencia estática; PROPUESTO_PENDIENTE no acredita implementación ni aceptación. El cumplimiento funcional no se declara.

| Control | Estado | Criterio del paquete |
|---|---|---|
| A33-01 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | Revalidar en GitHub estado PR #44, main, cabeza final y commit de integración. |
| A33-02 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | Localizar autorización humana específica del merge de PR #44; no sustituir con permiso PR #43. |
| A33-03 | NO_APLICA_G1_ACREDITADA | Ante autorización no acreditada, detener sin código, PR ni tests. |
| A33-04 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | Leer ficha oficial NQP26-33, R38, NQP05, NQP31 y AGENTS raíz/app. |
| A33-05 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | Documentar diagnóstico antes de cualquier edición y desde repositorio correcto. |
| A33-06 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | No iniciar NQP33 si la tarea anterior no cumple secuencia y gobernanza AUTO. |
| A33-07 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | Distinguir costo informativo variable de costo reconocido y congelado de inventario. |
| A33-08 | PROPUESTO_PENDIENTE_APROBACION | Documentar exactamente cuándo se fija costo de entrada comercial por lote-producto. |
| A33-09 | PROPUESTO_PENDIENTE_APROBACION | No convertir la última vista variable NQP31 en costo histórico de venta por defecto. |
| A33-10 | PROPUESTO_PENDIENTE_APROBACION | Presentar opciones A/B/C y requerir selección humana explícita y auditable. |
| A33-11 | PROPUESTO_PENDIENTE_APROBACION | Definir manejo de conciliaciones posteriores que cambian costo informativo. |
| A33-12 | PROPUESTO_PENDIENTE_APROBACION | Definir política para salidas o ventas antes de contar con costo reconocido. |
| A33-13 | PROPUESTO_PENDIENTE_APROBACION | Definir política de costo desconocido vs cero legítimo y ajustes de valoración. |
| A33-14 | PROPUESTO_PENDIENTE_APROBACION | Definir costo histórico de devolución y rectificación; conservar método R38. |
| A33-15 | PROPUESTO_PENDIENTE_APROBACION | Ante ausencia de contrato económico completo, detener solo con diagnóstico documental. |
| A33-16 | PROPUESTO_PENDIENTE_APROBACION | Promediar por producto e identidad/presentación compatible; no mezclar SKU heterogéneos. |
| A33-17 | PENDIENTE_IMPLEMENTACION_G2 | Crear entradas con costo reconocido documentado, origen de lote y cantidades enteras. |
| A33-18 | PENDIENTE_IMPLEMENTACION_G2 | No asumir FIFO ni exigir asignación física de lote a cada venta. |
| A33-19 | PENDIENTE_IMPLEMENTACION_G2 | Usar saldo y valor acumulado anterior a cada movimiento para el promedio móvil. |
| A33-20 | PENDIENTE_IMPLEMENTACION_G2 | Costeo de salida congelado e inmutable para ventas entregadas. |
| A33-21 | PENDIENTE_IMPLEMENTACION_G2 | Pedido pendiente/no entregado no registra COGS ni falsa salida física. |
| A33-22 | PENDIENTE_IMPLEMENTACION_G2 | Compatibilidad con sacos BAG25, BASE BAG50 y CascoPlus+ BOTTLE 2.2. |
| A33-23 | PENDIENTE_IMPLEMENTACION_G2 | Manejo explícito de merma absorbida en unitario, sin pérdida duplicada. |
| A33-24 | PENDIENTE_IMPLEMENTACION_G2 | Control de cero sacos, saldos iniciales legacy y costos faltantes. |
| A33-25 | PENDIENTE_IMPLEMENTACION_G2 | Comprobar tratamiento de devoluciones con costo original sin promedio actual no autorizado. |
| A33-26 | PENDIENTE_IMPLEMENTACION_G2 | Conservar costo histórico de rectificación de venta y sus compensaciones. |
| A33-27 | PENDIENTE_IMPLEMENTACION_G2 | Evitar movimientos de salida y retorno duplicados en reintentos. |
| A33-28 | PENDIENTE_IMPLEMENTACION_G2 | No alterar notas de venta, facturas ni ventas cerradas anteriores. |
| A33-29 | PENDIENTE_IMPLEMENTACION_G2 | Regresión de estados comerciales y prioridad por fecha de entrega. |
| A33-30 | PENDIENTE_IMPLEMENTACION_G2 | Conservar sin activar reservas parciales I14–I19. |
| A33-31 | PENDIENTE_IMPLEMENTACION_G2 | Separar costo de venta de cobros y pagos a clientes. |
| A33-32 | PENDIENTE_IMPLEMENTACION_G2 | No generar asiento o gasto financiero nuevo salvo alcance contable aprobado. |
| A33-33 | PENDIENTE_IMPLEMENTACION_G2 | Sin stock paralelo: conciliación con inventoryMovements como saldo físico. |
| A33-34 | PENDIENTE_IMPLEMENTACION_G2 | CAS/revisión, idempotencia y replay por actor/payload. |
| A33-35 | PENDIENTE_IMPLEMENTACION_G2 | Rollback atómico ante falla de último paso y auditoría. |
| A33-36 | PENDIENTE_IMPLEMENTACION_G2 | Dos conexiones y dos procesos competidores, un resultado válido. |
| A33-37 | PENDIENTE_IMPLEMENTACION_G2 | Permisos de ADMIN/OPERATOR y VIEWER consulta según contratos. |
| A33-38 | PENDIENTE_IMPLEMENTACION_G2 | Validar sesión, CSRF, HTTP 401/403/422/409 y GET sin escrituras. |
| A33-39 | PENDIENTE_IMPLEMENTACION_G2 | Migración aditiva justificada, 0000–0010 históricos intactos. |
| A33-40 | PENDIENTE_IMPLEMENTACION_G2 | Prueba A: dos lotes mismo SKU costos desiguales y venta posterior. |
| A33-41 | PENDIENTE_IMPLEMENTACION_G2 | Prueba B: nueva conciliación NQP32 cambia costo informativo sin recosteo histórico. |
| A33-42 | PENDIENTE_IMPLEMENTACION_G2 | Prueba C: devolución/rectificación con costo previamente congelado. |
| A33-43 | PENDIENTE_IMPLEMENTACION_G2 | Prueba D: 39,38,40,0 sacos y tres líneas de producto. |
| A33-44 | PENDIENTE_IMPLEMENTACION_G2 | Prueba E: número grande, redondeo de céntimos, fracciones, null y cero. |
| A33-45 | PENDIENTE_IMPLEMENTACION_G2 | Prueba F: regresión ventas, devoluciones, inventario, notas, balance. |
| A33-46 | PENDIENTE_IMPLEMENTACION_G2 | Prueba G: respaldo/restauración SQLite sintética, hashes e integridad. |
| A33-47 | PENDIENTE_IMPLEMENTACION_G2 | Prueba H: verify completo, E2E completo tras build, CI push y PR SHA final. |
| A33-48 | PENDIENTE_IMPLEMENTACION_G2 | Revisión independiente sin contexto, prueba propia y sin P0–P2 abiertos. |
| A33-49 | DIFERIDO_ENTREGA_TRAS_IMPLEMENTACION | Exactamente 4 documentos oficiales prefijados NQP26-33_ al completar tarea ejecutada. |
| A33-50 | DIFERIDO_ENTREGA_TRAS_IMPLEMENTACION | Documentos en 03_REPORTES/04_EVIDENCIAS/05_BITACORA y manifiesto SHA256. |
| A33-51 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | PR independiente borrador, sin merge/deploy/datos empresariales reales. |
| A33-52 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | Máximo dos ciclos automáticos de corrección salvo autorización específica. |
| A33-53 | VERIFICADO_DOCUMENTAL_EN_DIAGNOSTICO | No anticipar NQP34/NQP35 y no alterar costos históricamente reconocidos. |
