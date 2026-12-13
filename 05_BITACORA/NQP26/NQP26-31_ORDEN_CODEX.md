# NQP26-31 — Orden y bitácora final

Estado final: COMPLETADA EN ALCANCE INFORMATIVO VARIABLE AUTORIZADO. PR #44 en borrador, sin fusionar.
Commit y remoto: 3082d9dabbcfcfebfa3ac73cd64e45e4d4f22b16. Base main 9725ded. Worktree independiente y limpio.

- Autorización de integración PR43 confirmada por el usuario antes de reanudar; no atribuida retrospectivamente a fecha anterior.
- Diagnóstico antes de código; usuario decide conciliación como fuente económica, solo vista variable y costos documentados por producto.
- Dos lotes de corrección AUTO en cómputo conservador; sin tercero. Revisiones técnica y visual independientes cerradas.
- Verify completo: 666 PASS/0 FAIL/6 TODO sobre672; E2E global54/54 sin omisiones. Datos sintéticos externos, sin bases empresariales.
- CI push43586543868 y pull_request43586569776 success sobre SHA final exacto. Logs remotos corroboran las mismas cuentas. PR sigue draft=true, merged=false.
- Cuatro entregables oficiales y manifiesto verificados. No merge, deploy, gastos/pagos/inventario nuevo, NQP33/34 ni reservas comerciales.
- Integración de esta propuesta pendiente de revisión técnica posterior de ChatGPT y autorización expresa.

## Historial documental conservado (los estados iniciales siguientes no son el estado final)

# Bitácora de preflight

Estado: BLOQUEADO_AUTORIZACION. Consulta UTC: 2026-11-14T09:02:13.897506+00:00

Merge acreditado; permiso humano específico no localizado. Sin cambios de código, worktree, pruebas, commit, push ni PR. No se consumieron ciclos de corrección.

## Orden original (fuente documental; no permiso de integración)

# NQP26-31 — Orden de ejecución para Codex

**Prioridad:** P0. **Estado:** PREPARADA / BLOQUEADA HASTA INTEGRACIÓN AUTORIZADA NQP26-32.  
**Fuente primaria:** `Kit/02_TAREAS/NQP26-31.md` del ZIP maestro.  
**Título oficial:** *Costo real unitario de núcleos, servicio y merma*.  
**Dependencias:** NQP26-23, NQP26-28, NQP26-30, NQP26-32.  
**Fuentes de reglas:** R37 (*absorber merma en costo unitario*) y R42 (*núcleo calculado automáticamente según consumo real*); revisar R38–R41 para mantener fronteras.  
**Matriz adjunta:** 61 controles complementarios, NO sustituyen los 4 oficiales.

## PUERTA 0 · No comenzar sin autorización e integración

1. Consultar en vivo PR #43 de GitHub y `origin/main`; al preparar este paquete estaba **OPEN/DRAFT** sobre `5d0de9bb0cc8a198995ab54adcb76cf777e35ffe`, head `15fac5663f1351be67ad49f237a80ebca3b81cee`.
2. Exigir aprobación humana **específica** de PR #43 y evidencia de su integración; documentar SHA revisado, permiso, fecha y commit de merge. Si falta cualquiera: **BLOQUEADO_AUTORIZACION**. Esta orden documental no autoriza merge.
3. Una vez integrado: leer `AGENTS.md` y `app/AGENTS.md`; la ficha original 31, R37/R42, y código efectivo NQP23/28/30/32; crear worktree solo de NutrequinePro desde main actualizado.
4. Redactar diagnóstico **antes** de tocar código, enumerando: fuentes de costo, contratos contables, momentos de congelación, migración si aplica, respaldos y tests impactados.
5. Mantener ejecución secuencial NQP26 AUTO; máximo 2 ciclos automáticos de corrección salvo permiso humano **limitado a la tarea**.

## A. Contrato esencial

**Costo por producto de la jornada** = suma comprobable de componentes directos *realmente atribuibles a esa línea*; divisor = **sacos comerciales completos efectivamente obtenidos** en NQP30.

- Microinsumos: **costo histórico de ISSUE / confirmación NQP28** según dosis efectivamente preparada, versión verdadera y participación proporcional de referencias NQP29/NQP25. No volver a consumir inventario.
- Macros: diferenciar cantidad realmente consumida del **cobro real** NQP32 (que es una conciliación económica **sin gasto automático**). No suponer que un cobro equivale a un nuevo gasto: verificar fuente de costo correcta.
- Servicio: tarifa S/250 por tonelada encargada/procesada, calculada sobre peso planificado congelado, **no** sobre sacos obtenidos.
- Otros insumos/costos: packaging y extras solo conforme al contrato contable vigente y sin repetir gastos. Flete continúa independiente salvo regla autorizada.
- Merma: 40 previstos→39 reales o 38; no crear una línea de pérdida monetaria adicional, sino **absorber costo entre 39 o 38 sacos**. 0 sacos: costo unitario desconocido/indefinido sin división entre cero ni ingreso comercial ficticio.
- Costos anteriores: nunca recostear silenciosamente ventas cerradas, ISSUES históricos, producto acabado o periodos cerrados. Distinguir `null`/desconocido de S/0 confirmado.

**Caso de control obligatorio:** si un lote comercial de producto A tiene costo atribuible C, con 39 sacos y otro lote producto B con costo D y 38 sacos, sus unitarios son respectivamente C/39 y D/38. No usar C+D/(39+38), ni 40 ni una pérdida adicional por merma.

## B. Decisiones de negocio que no deben inventarse

*Esta orden no define reglas nuevas de asiento contable ni autoriza tratar cobro como costo reconocido.* Si los contratos existentes no determinan inequívocamente la composición de costo (importe de macros facturados vs consumo, empaques, gastos, descuentos, costos desconocidos) o el **momento de congelación** frente a conciliaciones corregibles de NQP32 posteriores al cierre irreversible NQP30, el agente debe **detener solo ese punto**, presentar opciones, riesgos, ejemplos y solicitar autorización antes de fijar semántica nueva.

- No fusionar eventos nuevos con `MILL_CLOSE` histórico cambiando sus valores persistidos.
- No introducir FIFO o promedio comercial NQP33 por adelantado.
- No generar pagos o asientos automáticos sin autorización.
- Si se precisa evento de costeo, hacerlo auditable, idempotente, transaccional y versionado. Evitar `final_cost_cents` inventado.

## C. Seguridad, pruebas y aceptación

1. Unidad/cálculo: 40/39/38, 0 sacos, costo cero y desconocido, redondeo a céntimos, números grandes, 10+10 y 4+6, servicio S/250/t independiente del rendimiento.
2. Integración real con SQLite sintética: 1–3 productos, historial inmutable, 0000–0010 sin alterar, idempotencia, CAS, dos conexiones/procesos, fallo tardío, backup y restauración.
3. HTTP/permisos: sesión, CSRF, 401/403/422/409, VIEWER solo lectura y GET sin escritura.
4. E2E: UI del desglose por producto, reconciliación NQP32, cierre NQP30, costos calculados, diferencias 39/38 y cero, móvil/desktop emulado, claro/oscuro, teclado y foco.
5. `npm run verify` + `npm run test:e2e` globales. Revisión independiente sin contexto con pruebas propias. Resolver P0–P2 y no exceder dos ciclos AUTO sin autorización humana.
6. CI `push` + `pull_request` sobre SHA final, no preliminar. No afirmar ejecución de pruebas sin logs.

## D. Entrega: solo cuatro archivos prefijados

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES/NQP26-31_REPORTE.md`
- `03_REPORTES/NQP26-31_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-31_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-31_ORDEN_CODEX.md`

Borrador PR hacia base revisada. **Sin merge, deploy, datos empresariales reales, reservas I14–I19, NQP33 ni NQP34**. Mantener el historial de evidencias y registrar cada decisión en la bitácora.

## E. Diagrama de dependencias

```mermaid
flowchart LR
  P23[NQP23: costo promedio micro] --> P31[NQP31: costo real por saco]
  P28[NQP28: ISSUE y costo histórico] --> P31
  P30[NQP30: sacos reales] --> P31
  P32[NQP32: cobro teórico/real auditado] --> P31
  P31 --> P33[NQP33: promedio stock comercial, posterior]
  P31 --> P34[NQP34: rectificaciones posteriores]
```

## F. PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-31 con su ficha original y los 61 controles complementarios. Preflight: confirmar la autorización humana y el merge del PR #43; si no existen, DETENTE `BLOQUEADO_AUTORIZACION` sin tocar código. Tras integración, diagnóstico previo y worktree independiente desde main vigente. Consolidar el costo real de cada línea-producto desde micro ISSUE histórico, macros/cobro documentado, servicio S/250/t y otros costos autorizados; costo por saco = costo atribuible / sacos completos realmente producidos (39, 38, 40, 0 sin dividir). Merma normal absorbida, sin gasto doble ni recosteo destructivo. Ante ambigüedad de fuente contable o fecha de congelación, solicitar autorización de negocio. Ejecutar tests/SQLite/HTTP/E2E/review independiente/ambas CI; 2 ciclos AUTO máximo salvo permiso específico. Cuatro archivos oficiales NQP26-31_, PR draft; SIN merge/deploy/datos reales/reservas/NQP33.


## Reanudación autorizada

# Diagnóstico previo NQP26-31

Fecha: 14/11/2026, Colombia. Sin edición de código funcional.

## Puerta superada

Autorización humana de este chat: «Autorización permitida», en respuesta explícita a la solicitud de confirmar la integración ya realizada de PR #43, incluido e742281. Se registra como confirmación posterior, no se inventa un permiso anterior al merge. GitHub vivo y fetch: origin/main=9725ded4aabc0505e95cb3f61249f9ce7c45278d; PR43 merged, head e742281d1c8cc6cc2e2c9887aaf27a79e214cb64.
Worktree independiente: C:/Users/vicve/.codex/worktrees/nqp26-31-costo-real/Nutrequine Pro. Rama: codex/nqp26-31-costo-real. Checkout original preservado.

## Fuentes examinadas

AGENTS raíz/app, ficha local 02_TAREAS/NQP26-31.md completa (4 criterios y 2 pruebas), orden del ZIP, 61 controles, fuente A (secciones pertinentes), fuente B R37–R42 y fronteras R43–R46. Código efectivo: journeys.mjs, journey-view.mjs, production-snapshots.mjs, mill-close.mjs, mill-charge.mjs, operations.mjs, summary.mjs, gastos/domain/commands.mjs, microinsumos/domain/confirmations.mjs y valuation.mjs, migración 0010, application-store y referencias de permisos. Sin bases empresariales.

## Comportamiento comprobado

1. Micro: NQP23 valora ISSUE con fracciones exactas; NQP28 congela total_cost_cents y microIssues por confirmación. journeySummary atribuye proporcionalmente por núcleos vinculados. Debe sumar referencias históricas, no precio actual ni default_nucleus_cost legacy, y no ejecutar ISSUE nuevo.
2. Macro: journeyCreate congela macro_estimate con gramos, precio y estimación. MILL_CLOSE consume esos gramos una sola vez. NQP32 guarda conciliaciones por línea en corrections; no crea gasto/pago. Las cantidades cobradas son independientes del consumo físico.
3. Servicio: millChargeSnapshot calcula S/250/t a partir de planned_weight_grams. El importe real del snapshot ya incluye ese servicio: sumarlo nuevamente duplicaría costo.
4. Envases/extras: operations.mjs legacy registra NUCLEUS, PACKAGING y extras en productionCosts. productionSummary suma estos costos una vez. expenseCreate con production_id puede crear productionCost y expense vinculados: sumarlos ambos duplicaría importes. Pero esos registros referencian productions legacy, no productionJourneyLines. No hay vínculo inequívoco para atribuirlos a las jornadas nuevas. default_packaging_cost mutable no prueba el costo histórico de una jornada.
5. Cierre: millClosures y sus movimientos son inmutables; final_cost_cents permanece null por contrato y trigger SQLite. No hay evento de costeo definitivo. MILL_RECONCILE puede ejecutarse repetidamente después del cierre sin fecha de congelación del costo.
6. Cero sacos: el cierre actual solo lo admite si el plan es inferior a 25 kg; debe conservarse ese contrato. El costeo debe producir unitario desconocido sin división entre cero.

## Brecha y decisiones empresariales necesarias

A. Fuente macro definitiva: la regla R40 regula cobros, no convierte universalmente ese cobro en costo reconocido. Propuesta: usar el desglose de la conciliación NQP32 seleccionada y confirmada como costo económico atribuible, una vez, sin crear gasto/pago. Alternativa: costo de consumo físico congelado con comprobante independiente. No seleccionar silenciosamente una.
B. Congelación: propuesta evento explícito de costeo por línea posterior a MILL_CLOSE y a una conciliación confirmada (teórica o real); congela referencias, montos y divisor. Conciliaciones posteriores no recostean el evento: rectificación queda pendiente de NQP34. Alternativa: costo dinámico informativo, que no sirve como definitivo inmutable. Ejemplo sintético: costo 1000/39=25.641...; una conciliación posterior de +100 no debe cambiar silenciosamente un costo definitivo ya publicado a 1100/39.
C. Envases/extras: propuesta capturar importe total documentado por línea (envases efectivamente consumidos, no inferir que son iguales a sacos vendibles), descripción y referencia; exigir cero expresamente confirmado cuando no correspondan y mantener desconocido si falta información. Flete separado. No tomar default actual ni duplicar registros legacy ni gastos.

## Diseño mínimo condicionado a autorización

Evento aditivo, versionado, transaccional, auditado e idempotente de costeo por línea; conservar cierre/ISSUE/ventas y sus valores. Si se requiere tabla, migración 0011 aditiva sin tocar 0000–0010. Sumatoria racional micro + macros seleccionados + servicio una vez + otros costos documentados; divisor sacos completos reales por producto; unidad exacta y redondeo de presentación sin perder total. Sin promedios comerciales NQP33 ni rectificaciones NQP34.
Archivos previstos: módulo de costeo nuevo, execute-command, application-store, tipos/estado/persistencia/migración si aplica; integración mínima en JourneysView/formulario. Diseño final pendiente de decisiones A–C. Revisar roles ADMIN/OPERATOR y VIEWER lectura según permisos existentes.

## Riesgos y validación prevista

Riesgos: doble conteo micro/NUCLEUS o expense/productionCost, servicio duplicado, precio de envases inventado, recosteo por conciliación tardía, mutación de cierre histórico, reparto entre productos y redondeo prematuro. Respaldo/restauración solo SQLite sintética externa; upgrade desde 0010 y checksum de migraciones previas. No revertir datos borrando eventos: rollback de despliegue de código separado de restauración validada sintética.
Pruebas pendientes: 40/39/38/0, cero/desconocido, negativos/números grandes/redondeo, tres productos, mezclas 10+10 y 4+6, SQLite dos conexiones/procesos/CAS/replay/rollback, HTTP sesión/roles/CSRF/401/403/422/409, backup/restore, verify y E2E completo. Revisión independiente sin contexto con pruebas propias, máximo dos ciclos de corrección; CI push y PR sobre SHA final. Ninguna prueba nueva ejecutada aún.

## Estado

Puerta de integración desbloqueada. EN_ESPERA_DECISION_CONTABLE para A–C: no programar semántica empresarial nueva antes de respuesta. No es BLOQUEADO_AUTORIZACION del PR43. Sin cambios funcionales, commit, push ni PR en esta fase de diagnóstico.


## Decisiones humanas posteriores al diagnóstico

1. «Sí, usar la conciliación confirmada».
2. «Mostrar solo costo informativo variable». Se descarta congelar costo definitivo; el resultado cambia con la última conciliación sin tocar históricos.
3. «Sí, registrar importes documentados por producto». Envases consumidos, extras directos documentados, cero explícito y flete separado.

Primer verify: tests y tipos superados; lint tres errores corregidos. Focales 11/11 tras corregir comparación replay por campos undefined (snapshot inicial explícitamente nulo). Revisión independiente inicial: único P2 de suma agregada fuera del límite unitario; corrección ciclo 1 con agregado BigInt y presentación exacta hasta MAX_SAFE_INTEGER. Pendiente veredicto y validación completa.


## Presupuesto AUTO — cómputo conservador

Dos lotes de corrección: (1) snapshot inicial explícitamente nulo para replay SQLite, tras fallo focal; (2) lint y agregado BigInt, incluido P2 de revisión independiente. El P2 tuvo una corrección y un veredicto posterior aprobado. Recapturas solo de evidencia, sin cambios UI. No se ejecutará tercer lote funcional sin autorización específica.
