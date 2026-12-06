# NQP26-33 — Orden aplicada y bitácora

# NQP26-33 — Promedio ponderado con operación abierta

Estado: IMPLEMENTADA Y VALIDADA. PR EN BORRADOR; pendiente de revisión técnica posterior y aprobación expresa de integración.

Base: 2fa14d5b9ac657a5ba29e99261e365f856434ea8.
Commit: 37fcd2e7e0f80b0771d35e34cb4effea918c5758
PR: https://github.com/VicWaltzO/NutrequinePro/pull/45
CI: ['https://github.com/VicWaltzO/NutrequinePro/actions/runs/43622602624', 'https://github.com/VicWaltzO/NutrequinePro/actions/runs/43622636733']

## Autorización

El usuario acepta la fusión de PR44 como autorización/control humano. Además se localizó la fuente primaria «merge a main» en chat 01a1dada-393b-7ea1-93ea-fb11617f1b73, turno 01a1dadc-07bc-7782-8e97-56bfc2463af4, mensaje 01a1dadc-0886-73b2-b85c-1e200465e66a, 14/11/2026 11:20:15 Colombia, previo al merge de 11:20:37.
Después de diagnóstico y alternativas, solicitó flexibilidad y aprobó expresamente con «Sí» permitir entradas/entregas sin costo reconocido, costo/margen pendientes y liquidación posterior explícita conservando originales y cierres anteriores. Esa autorización sustituye la propuesta inicial de bloquear entregas. El paquete no se interpreta como permiso de integración.


Dos lotes automáticos de corrección; no autorización de merge/deploy. La política flexible aprobada por el usuario prevalece sobre la propuesta inicial de bloqueo por costo desconocido.

## Orden técnica original recibida

# NQP26-33 — Orden condicional para Codex

**Prioridad:** P1 · **Título oficial:** «Promedio ponderado de stock comercial coexistente» · **Dependencias:** NQP26-05, NQP26-31 · **Fuentes:** ficha oficial `Kit/02_TAREAS/NQP26-33.md`, R38 y contratos del código vigente.

**Estado inicial:** `DIAGNOSTICO_AUTORIZADO_SOLO_LECTURA`; **NO AUTORIZADA IMPLEMENTACIÓN CONTABLE**. Esta orden es de preparación y diagnóstico, no de integración ni de cambio funcional.

## 0. Preflight obligatorio (solo lecturas)

1. Consultar GitHub/origin/main; PR #44 fue visto `MERGED` (commit `2fa14d5b9ac657a5ba29e99261e365f856434ea8`), pero **revalidar** el estado actual y el SHA. No reescribir ni fusionar PR existentes.
2. Obtener y archivar autorización humana específica **para fusionar PR #44** (chat, mensaje textual, SHA, fecha); la aprobación previa de #43 NO corresponde. Si no existe, estado `BLOQUEADO_AUTORIZACION`; documentar sin código ni nuevos PR.
3. Inspeccionar ficha oficial NQP26-33, fuente B R38, `AGENTS.md` y `app/AGENTS.md`, NQP26-05 y las rutas actuales de stock, movimientos, ventas, devoluciones, rectificaciones, notas/PDF, balances, `millClosures`, `millChargeHistory`, `millCostSummary`, `productionCosts`, migraciones y esquema SQLite. Diagnóstico y lista de invariantes ANTES de código.
4. Documentar precisamente que NQP26-31 decidió «**Mostrar solo costo informativo variable**»: `final_cost_cents=null`, sin costeo reconocido de inventario; su importe puede variar con conciliaciones NQP26-32 posteriores. No convertirlo por defecto en COGS.

## 1. Segunda puerta: decisión empresarial necesaria, NO inventarla

El método R38 (promedio ponderado por producto cuando coexisten lotes) ya fue aprobado. **Pendiente:** ¿qué evento fija el costo unitario de cada entrada comercial y el costo histórico de cada venta/devolución cuando NQP26-31 conserva costos variables?

Preparar un diagnóstico con 2–3 opciones, consecuencias y pruebas para evaluación humana, sin decidir por la empresa:

- **Opc. A (política contable propuesta, NO aprobada):** registrar evento posterior de **valoración congelada** por lote-producto, con fuente documental elegida y snapshot de costo. Distinguir el costeo de inventario del **costo informativo variable** que puede seguir mostrándose. Definir cómo tratar stock que salió antes de la valoración, correcciones posteriores y partidas sin costo confirmado.
- **Opc. B (simulación no contable, requiere aprobación si se modifica el producto):** proyectar un promedio **solo informativo**; no alterar valor del stock, costo de ventas, facturas, balance ni cierres. Esto por sí solo **no satisface** el requisito original de costo histórico de ventas.
- **Opc. C (otra política documentada por el usuario):** implementar solamente si la empresa aporta reglas explícitas y compatibles con R37/R38 y NQP31. No inventar un promedio contable sobre cifras mutables.

No inferir que «costo informativo variable» autoriza fijación automática de la última cifra. Proponer cómo manejar `null` vs 0, cambios de última conciliación, fecha de corte y asiento económico; **detenerse para autorización humana expresa antes de cualquier escritura funcional**. 

## 2. Alcance funcional que seguirá, SOLO TRAS autorizar ambas puertas

1. Usar **promedio móvil ponderado por producto y presentación comercial compatible**, nunca por nombre ni mezclando saco 25 kg con BASE 50 kg o frasco CascoPlus+ 2.2 kg. No fusionar SKU o unidades heterogéneas.
2. Registrar entradas comerciales con costo reconocido y cantidad; conservar **origen de lote** sin asignar físicamente por FIFO ni modificar stock físico existente.
3. En ventas, calcular costo de salida usando **promedio vigente inmediatamente anterior al movimiento** y congelarlo en registro histórico; separar venta/entrega, reservas y pagos. El COGS no debe reconocerse por un mero pedido pendiente.
4. Devoluciones: definir tratamiento histórico y unidad comercial compatible; no usar promedio **actual** si el retorno corresponde a una venta histórica, salvo política empresarial explícita.
5. Rectificaciones y anulaciones: usar eventos compensatorios auditables; preservar costos asignados antes y evitar doble salida/entrada. No retocar ventas, cierres ni notas antiguas.
6. Costos desconocidos: bloqueo o tratamiento autorizado; jamás convertir `null` a 0 ni valorar artificialmente sin documentos.
7. Mantener inventario comercial derivado de `inventoryMovements`, compatibilidad con producciones legacy y NQP30, prioridad de entrega y reservas parciales I14–I19 **deshabilitadas**.
8. Precio comercial de venta y costo de venta son conceptos diferentes. Sin crear gastos/pagos ni tocar fórmulas, consumos micro/macro o servicio.
9. Conservar importes en céntimos, fracciones exactas para ponderación, redondeo definido documentalmente en la frontera contable y reglas de precisión nativa.
10. Solo añadir migración aditiva si está fundamentada, sin cambiar migraciones 0000–0010 ni historiales; respaldo/restauración y rollback compatibles.

## 3. Pruebas obligatorias si la ejecución queda autorizada

- Dos entradas del mismo producto a costos desiguales y venta posterior; verificar promedio exacto y snapshot de COGS.
- Corrección NQP32 después de venta: la vista informativa puede cambiar pero **no** recostear ventas cerradas.
- Devolución parcial, devolución total, devolución tras otras entradas y rectificación de venta; costos congelados conforme política aprobada.
- Lotes de 39/38 sacos, tres productos distintos, lote de cero sacos, `null` costo, cero costo legítimo, precios/cantidades grandes y precisión de centésimos.
- Inventario físico sin costos de stock incompletos o cruzados; presentación saco 25 kg, BASE 50 kg y CascoPlus+ 2.2 kg.
- Pruebas SQLite sintética, triggers/constraints, dos conexiones y dos procesos, CAS/replay actor/payload, rollback última sentencia y hashes, backup/restore.
- HTTP permisos ADMIN/OPERATOR/VIEWER, sesión, CSRF, 401/403/422/409 y GET sin escritura; E2E con notas de venta, devoluciones, balance, escritorio/móvil emulado, teclado y foco.
- `npm run verify`, build, `npm run test:e2e`, revisión independiente **sin contexto previo** con pruebas propias. Resolver P0–P2; máximo dos lotes automáticos de corrección salvo permiso humano específico. CI push y PR del SHA final.

## 4. Entrega NQP26 AUTO (solo después de autorización para implementar)

Cuatro archivos bajo:

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES/NQP26-33_REPORTE.md`
- `03_REPORTES/NQP26-33_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-33_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-33_ORDEN_CODEX.md`

**Si una puerta bloquea:** dejar solo un diagnóstico documental `BLOQUEADO_AUTORIZACION` / `BLOQUEADO_DECISION_NEGOCIO` en la carpeta de reportes, sin nuevos commits, push, PR, tests ni merge. El límite de cuatro entregables aplica a tarea ejecutada, no obliga a simular una implementación.

**Prohibiciones:** cambios en `main`, auto-merge, despliegue, datos empresariales reales, cambios históricos destructivos, costos faltantes inventados, activar I14–I19, anticipar tareas NQP34/NQP35. En un PR futuro usar base revisada real y una única tarea secuencial.

## 5. Diagrama de control

```mermaid
flowchart LR
  A[Consultar PR44 y main] --> B{Permiso humano PR44 acreditado?}
  B -- No --> X[BLOQUEADO_AUTORIZACION]
  B -- Sí --> C[Diagnóstico del costo NQP31 variable]
  C --> D{Política de valoración congelada aprobada?}
  D -- No --> Y[BLOQUEADO_DECISION_NEGOCIO]
  D -- Sí --> E[NQP33: implementar y probar]
  E --> F[Review independiente + CI SHA final]
  F --> G[PR borrador: aprobación humana]
```

### PROMPT DE EJECUCIÓN PARA CODEX

Realiza preflight NQP26-33 en modo diagnóstico. Verifica PR44/main y autorización humana específica de su merge. Si falta, detente BLOQUEADO_AUTORIZACION sin modificar código. Lee ficha NQP26-33 y R38. Contrasta NQP31: costo INFORMATIVO VARIABLE, no inventario costeado ni final_cost_cents. Identifica necesidad de política de reconocimiento de costo para promedio comercial y COGS; presenta alternativas y solicita autorización humana antes de codificar. Si no existe decisión, BLOQUEADO_DECISION_NEGOCIO sin PR/commit. Solo con ambas puertas satisfechas, implementa promedio por producto/presentación con costo reconocido congelado y ventas/devoluciones históricas auditables, sin mover stock físico ni alterar históricos, y valida verify/E2E/SQLite/review independiente/CI. Entrega cuatro archivos oficiales y PR draft; nunca merges/deploy/datos reales/reservas I14–I19.
