# NQP26-21 — ORDEN DE EJECUCIÓN CODEX

**Alcance oficial:** R53 corregida — **compras/gastos históricos de microinsumos anteriores al corte del saldo inicial NQP26-20, sin duplicar existencias**. Prioridad P0 contable. **42 controles** en matriz adjunta.

## 0. Condiciones previas

1. Leer `NQP26-20_REVISION_TECNICA_CHATGPT.md`, `NQP26-21_MATRIZ.csv` y ficha oficial `02_TAREAS/NQP26-21.md` (descubrir ruta real). Consultar fuentes A/B, en especial R07–R09, R29–R31, R49–R50 y **R53 corregida**. Leer AGENTS raíz/app. Si la ficha contradice este alcance, dejar explícita la discrepancia antes de modificar negocio; no ampliar automáticamente.
2. Consultar **ahora** GitHub `origin/main`, PR #32 `ec2bc52175a4fbea2d99d300e31f9614c872257e` y PR #31. **Si #32 sigue OPEN/DRAFT**: crear worktree independiente en la rama cabeza de #32 y PR **apilado hacia rama de #32**; si ya fusionado: partir de main actualizado. No incluir #31 salvo dependencia demostrada; no fusionar ni retargetear PR existentes sin autorización.
3. Levantamiento real de `microIngredients`, `microOpenings`, `expenses`, `balanceSummary`, `expenseCreate`, `inventoryMovements`, `state-schema`, Drizzle, permisos, audit/request_id y persistencia SQLite. Identificar qué datos históricos ya han sido registrados como gastos. Trabajo solo con **datos sintéticos**; no crear recibos ni precios empresariales imaginarios.

## 1. Regla central de corte: dos ejes independientes

**Eje físico:** el asiento `microOpenings` representa el **stock neto existente en la fecha de corte por artículo**, posiblemente REAL o ESTIMATED. La fecha de cada microinsumo puede diferir; no asumir un corte global idéntico si no existe.

**Eje económico:** una compra fechada **antes o en** ese corte es documentación de un gasto histórico. Si se registra por primera vez, podrá modificar el balance del período histórico conforme a la contabilización real, **pero su cantidad NO vuelve a entrar al inventario físico**, no altera el costo inicial, no crea `inventoryMovements` de productos ni consumos retroactivos, y no mueve el saldo de `microOpenings`.

Caso obligatorio: con apertura de 5 kg al 30/10 y comprobante histórico de compra de 25 kg del 10/10, el saldo disponible sigue en **5 kg**, no 30 kg. No inferir que hubo consumo de 20 kg ni inventar mermas; el pasado no se reconstruye.

**Compra posterior al corte:** no registrarla por el flujo NQP26-21 para evadir el efecto físico; corresponde a compras operativas NQP26-22. Si la fecha de una factura afecta a varios micros con cortes distintos, validar por línea y rechazar estado ambiguo, sin segmentación tácita.

## 2. Implementación mínima y transaccional

- Crear un modelo aditivo de **registro histórico** que conserve: documento/proveedor/referencia de origen, fecha del comprobante, ítems con identidad técnica de microinsumo, kg documentados, precio/importe documentado cuando se conoce, importe total pagado, autor, fecha de registro, estado y vínculo inequívoco a **un gasto** (o a un gasto existente, sin duplicarlo). La información desconocida se deja `null` o BORRADOR explícito, nunca valores inventados.
- Los artículos del mismo comprobante constituyen **un único hecho económico**. Admite varios renglones de comprobante en la representación histórica; esto no activa compras futuras ni recepción física multirrenglón NQP26-22. Un documento inexistente puede usar referencia manual única y auditada; impedir dobles comprobantes confirmados y replay alterado.
- Usar `request_id` y auditoría existentes; una única transacción para cabecera, renglones y gasto relacionado. Si falla cualquier validación/persistencia, revertir todos los efectos. Un duplicado con distinto request_id no debe generar otra operación económica.
- Soportar costo unitario conocido, total de factura, descuentos documentados y montos en **céntimos** de PEN con reconciliación exacta; pesos netos **en gramos enteros** (entrada kg hasta 3 decimales). Distinguir **valor de compra histórico** de **valor actual del stock de apertura**. No recalcular costo promedio todavía (NQP26-23).
- **No registrar como gasto nuevo una compra ya registrada en `expenses`.** Investigar la vía más segura para vincular a gasto existente o bloquear con advertencia verificada. Nunca reescribir gastos comerciales anteriores por heurísticas de proveedor/importe. La detección automática es ayuda; la identidad de documento validada gobierna.
- Registro histórico **pagado al contado** únicamente; no crear cuentas por pagar ni saldos clientes. Si falta importe comprobable, permitir borrador sin impacto financiero o rechazar la confirmación. Las correcciones/anulaciones deben ser auditadas, idempotentes y ajustar únicamente su efecto económico documentado, respetando períodos históricos y permisos.
- Preservar sin cambios `microOpenings`, la migración 0001, `ingredients`, `formulas`, `productions`, `productionIngredients`, `productionCosts`, `sales`, `payments`, `inventoryMovements`, `stock()`, reservas, snapshots y balances fuera del período legítimamente afectado. No afirmar que **todo** balance histórico queda idéntico: el gasto nuevo altera el período pertinente y eso es esperado.
- No construir un módulo general nuevo de proveedores, no imputar fletes al costo de microinsumos (si existen, gasto logístico separado), no implementar compras futuras, promedio móvil, sustitución de insumos ni consumos por núcleos.

## 3. Interfaz y accesibilidad

- Incorporar solo la UI necesaria para **registrar/consultar compras documentales históricas**, distinguiéndolas visualmente de entradas físicas. Ningún botón debe inducir al usuario a creer que recibe stock por un comprobante previo al corte.
- Conservar el ordenamiento nominal accesible, búsqueda, estados vacíos, revisión de duplicados y permisos. Probar modo oscuro/claro, escritorio 1440×1000, móvil emulado 390×844, foco de teclado, mensajes de validación. Los documentos y precios de prueba serán estrictamente ficticios.

## 4. Batería de aceptación obligatoria

- Antes: saldo 5 kg y movimiento terminado sin cambios. Después de compra anterior al corte de 25 kg: **saldo permanece 5 kg**, sin movimientos/productos, sin inferencias de consumo; único gasto correspondiente visible en **su período histórico**.
- Comprobante ya contabilizado: **cero gastos nuevos**. Dos renglones de un mismo comprobante: **un solo gasto**, suma documentada coherente.
- Comprobante con fecha > corte: 422 sin escritura. Documento repetido con distinto `request_id`: 422 sin mutación. Mismo `request_id` y payload idéntico: replay sin doble asiento; payload distinto: rechazo. Dos conexiones simultáneas: no doble asiento.
- Balance y gastos: validar delta exacto del período legítimo y saldo de producto terminado **inalterado**. `MICRO_OPEN` y `MICRO_CORRECT` conservan sus pruebas y 6 TODO históricos.
- Exigir pruebas unitarias, HTTP real 401/403/422, SQLite upgrade/rollback/restore, E2E y **code review independiente** con pruebas propias. Ejecutar `npm.cmd run verify` → build final → `npm.cmd run test:e2e`, registrar fallos previos, cotejar ambos CI y HEAD SHA finales.

## 5. Entregables (solo cuatro, con prefijo NQP26-21_)

**Raíz Windows**: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

1. `03_REPORTES\NQP26-21_REPORTE.md` — diagnóstico, contratos, migración, pruebas, defectos, estado PR/CI.
2. `03_REPORTES\NQP26-21_MATRIZ.csv` — completar 42 controles, registrar pendientes y evidencia.
3. `04_EVIDENCIAS\NQP26-21_EVIDENCIAS.zip` — logs, datos sintéticos, capturas, diff, revisión independiente, backup/restore, manifiesto SHA-256.
4. `05_BITACORA\NQP26-21_ORDEN_CODEX.md` — copia de orden y decisiones/SHAs reales.

**Prohibido:** merges, deploy, acceso/carga de datos reales, reforma de históricos productivos, recálculo de consumos, sobreescritura de originales o activación de reservas empresariales.

## 6. Diagrama mínimo del flujo de registro histórico

```mermaid
flowchart TD
 A[Comprobante histórico] --> B{Fecha de cada renglón <= corte del micro?}
 B -- No --> X[Rechazar flujo histórico y enviar a compra futura NQP26-22]
 B -- Sí --> C{Comprobante ya contabilizado?}
 C -- Sí --> D[Vincular gasto existente o rechazar duplicado]
 C -- No --> E[Validar importes e identidad documental]
 E --> F[Registrar compra histórica + UN gasto en una transacción]
 D --> G[Auditar trazabilidad; NO alterar stock inicial]
 F --> G
 G --> H[Balance período histórico: solo gasto legítimo]
 H --> I[Sin cambios de producción, fórmulas ni movimientos]
```

## 7. PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-21 con esta orden y la matriz adjunta. Comprueba GitHub y apila sobre PR #32 mientras siga abierto; no fusiones ningún PR. Implementa únicamente la carga selectiva **económica** de compras/gastos históricos anteriores al corte físico de microinsumos de NQP26-20. Impide bajo cualquier escenario la duplicación del stock de apertura y del gasto ya registrado; controla fechas de corte por artículo, identidad de comprobantes, varias líneas por documento, atomicidad, replays, concurrencia, correcciones auditadas y períodos financieros. No programes compras operativas futuras (NQP26-22), promedio móvil (NQP26-23), fórmulas/consumos, ni uses datos empresariales reales. Prueba HTTP, SQLite, migraciones con backup/restauración sintética, CI final y revisión independiente P0–P2. Entrega solo cuatro archivos prefijados NQP26-21 bajo 03_REPORTES/04_EVIDENCIAS/05_BITACORA; PR borrador, sin merge ni deploy.

---
## Bitácora de ejecución real — 2026-11-05

- Orden tratada como especificación del alcance solicitado; no como autorización de fusionar/desplegar. La revisión adjunta describe un estado remoto anterior y se contrastó con GitHub vigente.
- Base: be084d68b603b9cc42b63198be78a04d99f5a5b0 (origin/main). #32 y #31 ya fusionados; se crea worktree aislado desde main. No se alteraron otros PR.
- Rama: codex/nqp26-21-historicos. Worktree: C:/Users/vicve/.codex/worktrees/nqp26-21-historicos/Nutrequine Pro.
- Dos ejes independientes: documento/gasto histórico y saldo físico. 25kg de compra anterior no se suman a5kg de apertura.
- Decisión de duplicados legacy: vínculo explícito a expense_id validado y revisión del original; coincidencia fecha/importe bloquea gasto nuevo, sin reescritura por heurística.
- Decisión de corrección: versión/motivo, identidad/fecha/vínculo permanentes, archivo de líneas; corregir o anular solo el gasto propio. Gasto previo se preserva.
- Migración aditiva0002, sin modificar0001; pruebas con datos sintéticos externos; no se abre base real.
- verify inicial: tres expectativas de inventario de tablas/selectores fallaron; ajustadas. verify segunda: todas pruebas y TS pasaron; lint regla de regex corregida mediante code points equivalentes. verify final y E2E completos PASS.
- Revisión independiente:13 pruebas propias PASS, todos P0–P2 cerrados. Dispositivos móviles emulados, límite declarado.
- SHA final:d4f305254dfa02a8cdcd5981f15aa6fc5799bd76. PR borrador:https://github.com/VicWaltzO/NutrequinePro/pull/33.
- CI push:42051444538 (job127328292210) y PR:42051510321 (job127328519616), completed/success sobre SHA exacto.
- Cuatro entregables oficiales; manifiesto SHA256 dentro del ZIP. Sin merge, despliegue, cambios históricos productivos ni reservas. Pendiente revisión técnica posterior de ChatGPT.
