# NQP26-32 — Bitácora

1. Fuentes del ZIP tratadas como especificaciones, no permisos adicionales. Fetch/GitHub y revisión de historial humano acreditaron autorización previa específica de PR #42. Se preservó checkout original con cambios ajenos.
2. Worktree independiente desde 5d0de9bb. Diagnóstico previo en ZIP antes de código. Se detectó ausencia de vínculo contable para jornadas y se detuvo ese punto.
3. Usuario decidió explícitamente «Conciliación auditada sin gasto automático». Se continuó con corrections/audit existentes, sin migración ni pagos/gastos automáticos.
4. Implementación inicial y ciclo 1 de tipado/serialización; logs conservados. Revisor independiente nuevo sin contexto previo ejecutó pruebas propias y encontró dos P2. Ciclo 2 los corrigió y revisión final aprobó 5/5. Solo se adaptaron expectativas de UI de cambios previstos; otras 65 huellas intactas. Calibración de selector E2E de prueba conservada; no tercer ciclo funcional.
5. Verify/E2E completos finales y revisión del staged, exclusiones, diff y credenciales antes del commit. Commit 15fac5663f1351be67ad49f237a80ebca3b81cee, push y PR borrador #43; ambas CI del SHA exacto en verde. No merge/deploy.
6. Entrega final de cuatro archivos con 49 controles y manifiesto. Revisión técnica posterior y aprobación de integración siguen pendientes.

## Orden recibida (especificación; no autorización de integración)

# NQP26-32 — Orden de ejecución para Codex

**Estado:** PREPARADA / BLOQUEADA POR PUERTA DE AUTORIZACIÓN HASTA VERIFICAR PR #42.  
**Prioridad y dependencia oficial:** P1; requiere NQP26-29. **Para NQP26-31, NQP26-32 es prerrequisito**.  
**Objetivo oficial:** «Cobro teórico y real del molino: ajustes por diferencia».  
**Fuentes obligatorias:** `Kit/02_TAREAS/NQP26-32.md`, R39, R40, R41, AGENTS raíz/app, código de NQP26-29 y NQP26-30 integrado; revisión anterior adjunta.

## PUERTA 0 — Obligatoria, ANTES del primer cambio de código

1. Consultar GitHub y `origin/main` en vivo. PR #42 figura **MERGED** al 14/11/2026 00:47:28 Perú, commit `5d0de9bb0cc8a198995ab54adcb76cf777e35ffe`; comprobar si existe actualización posterior.
2. El reporte original NQP26-30 decía **SIN AUTORIZACIÓN DE INTEGRACIÓN**. Localizar **aprobación humana específica y anterior** al merge de PR #42; adjuntar chat, identificador, SHA autorizado y fecha. El tercer ciclo correctivo autorizado **no habilitó merge**. Si no existe evidencia, **DETENER** con `BLOQUEADO_AUTORIZACION`; no abrir rama, modificar código, PR, CI ni iniciar otra tarea. La preparación documental no implica permiso.
3. Si se verifica autorización válida, registrar desbloqueo y comenzar la ejecución secuencial. No realizar acciones sobre PR #42 o historiales ajenos.
4. Leer ficha oficial 32 y R39–R41 íntegramente, más codepaths `ReconcileForm.tsx`, `ProductionIngredients.tsx`, `productionReconcile`, `ProductionSummary`, `journeys.mjs`, `mill-close.mjs`, operaciones de gastos/pagos y roles. Documentar **diagnóstico previo**, comparando comportamiento existente con brecha real. No asumir que cobro teórico/real falta por completo: YA hay soporte de `actual_charge` en el circuito legacy.
5. Crear worktree **independiente, NutrequinePro**, desde `origin/main` vigente. No usar RUS-30 ni modificar checkout con cambios ajenos. No desarrollar NQP26-31 en paralelo.

## Contrato empresarial R39–R41

- **Servicio del molino:** S/250 por tonelada **encargada/procesada**. No lo recalcular con 39/38 sacos resultantes ni con la merma. Identificar base en kg y unidad de tonelada (1000 kg) conforme a ficha y datos efectivos; si hay posible conflicto entre «encargada» y «procesada», registrar la decisión vigente, no inventarla.
- **Macros:** cobro teórico conserva fórmula/valores de referencia. **Cobro real** refleja cantidades y precios efectivamente cobrados, incluso si difieren de la formulación.
- **Inicialización:** al elegir cobro real, las celdas parten del cálculo teórico **precargadas**. El operador modifica **sólo las diferencias**, puede conservar el resto por defecto. NO crear una tercera modalidad (la mención «ROBERTO» es un alias informal de cobro real).
- **Contabilidad:** un mismo evento no puede contabilizar otra vez ingresos/gastos al reintentar, conciliar o reprocesar. El costo final unitario y su prorrateo pertenecen a **NQP26-31**; no sustituir `final_cost_cents=null` por estimaciones sin contrato aprobado.
- **Protección histórica:** no editar macros consumidos, `MILL_CLOSE`, `microIssues`, costos congelados, facturas/ventas cerradas ni movimientos de inventario. Reconciliación se registra como cambios auditados o snapshots según contrato existente, evitando recostear hechos irreversibles.

## Alcance técnico mínimo y decisiones a escalar

1. Identificar el flujo existente de «Cobro teórico» y «Cobro real» en Producción legacy, y el flujo de Jornadas → cierre del molino. Especificar dónde se registra realmente el cobro de servicio y de macroinsumos, y evitar que existan **dos fuentes de verdad**.
2. Si una jornada necesita interfaz de conciliación, diseñar integración mínima documentada; **no** duplicar `PRODUCTION_RECONCILE`, crear gastos fantasma ni añadir nuevos tipos contables sin aprobación humana.
3. Conservar importes exactos en céntimos, cantidades coherentes con kg/ton y reglas de redondeo existentes. Distinguir `null` desconocido de cero explícito; evitar NaN/Infinity y errores de conversión por localización.
4. Garantizar que el operador puede editar solamente los renglones cambiados, con modo real inicial teórico, acción clara de revertir y validación de importes permitidos; preservar acciones ya disponibles.
5. Respetar permisos ADMIN/OPERATOR/VIEWER y CSRF; versionado, CAS, idempotencia/replay por actor/payload, transacciones y auditoría. Migrar SQLite **sólo si el modelo existente no basta**, tras documentar el motivo y rollback compatible.
6. No asumir que el gasto contable y el cobro del molino son idénticos: verificar naturaleza del asiento y la estructura actual. Si se requiere crear salidas/entradas contables de nueva semántica o aprobar reglas de factura/forma de pago, **detener ese punto para autorización humana antes de codificarlo**.
7. No cambiar el estado o los cálculos de NQP26-30, ni hacer prorrateo NQP26-31, promedio stock NQP26-33, corrección NQP26-34/35, alertas, reservas comerciales o migración de bases empresariales.

## Criterios de prueba y revisión

- Unidad: tonelada encargada/procesada vs 40/39/38 sacos; teórico precarga real; cambio de un solo precio, una sola cantidad, ambos y ninguno; cero, null, decimal, grandes valores y redondeo centesimal.
- Integración: no doble cobro/gasto/stock en reintentos; coexistencia multi-producto, registros históricos, corrección/concurrencia, CAS/replay, rollback tardío, permisos y comprobante previo.
- UI/E2E: modos existentes y accesibilidad, filas completas con diferencias, teclado/foco, escritorio/móvil emulado y tema oscuro; aplicar validaciones del código y no duplicar cobros con el flujo legacy.
- Ejecutar `npm run verify` y `npm run test:e2e` tras build final; revisión independiente **sin contexto** con pruebas propias; corregir P0–P2 dentro de **máximo dos ciclos AUTO**. Un tercero requiere autorización expresa específica y se documenta.
- Verificar CI `push` y `pull_request` sobre SHA final exacto. Distinguir emulación de validación en hardware físico y reportar cualquier suite no ejecutada.

## Entrega documental: sólo cuatro archivos oficiales

Bajo `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`:

1. `03_REPORTES\NQP26-32_REPORTE.md`
2. `03_REPORTES\NQP26-32_MATRIZ.csv`
3. `04_EVIDENCIAS\NQP26-32_EVIDENCIAS.zip`
4. `05_BITACORA\NQP26-32_ORDEN_CODEX.md`

Respetar nombres prefijados. El ZIP de evidencia contiene diagnóstico previo, evidencia de autorización/desbloqueo, pruebas iniciales/fallidas/finales, acta de revisión, manifest SHA-256, diff y CI. No incluir fórmulas/precios empresariales privados ni credenciales.

**Prohibido:** merge, auto-merge, despliegue, datos reales, habilitar reservas parciales I14–I19. Abrir PR en borrador y dejarlo para revisión técnica ChatGPT + aprobación expresa; no pasar a tarea 31 hasta integración autorizada de 32.

## PROMPT DE EJECUCIÓN PARA CODEX

> Ejecuta NQP26-32 con ficha oficial, R39–R41, revisión NQP30 y matriz adjunta. VERIFICA PR42 (ya aparecía fusionado), la rama main y un permiso humano específico ANTERIOR de merge; si falta, PARA con BLOQUEADO_AUTORIZACION sin modificar código. Tras desbloqueo documentado, diagnóstico previo y worktree independiente: conserva y reutiliza cobro teórico/real existentes, S/250 por tonelada encargada/procesada, real precargado desde el teórico y edición sólo de diferencias. No duplicar cobro, gasto ni movimiento, ni recostear cierres/ISSUE, ni implantar NQP31. Si nueva semántica contable requiere decisión de negocio, solicitar autorización antes de programar. Validar precisión, permisos, idempotencia, SQLite, regresiones, UI, verify, E2E, review independiente y dos CI SHA final. Entrega 4 archivos NQP26-32_ oficiales; PR draft, SIN merge/deploy/bases reales/reservas.

