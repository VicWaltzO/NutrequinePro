# NQP26-26 — ORDEN DE EJECUCIÓN PARA CODEX

**Resultado esperado:** las órdenes de preparación pueden quedar **PENDIENTES POR FALTANTES** sin consumir inventario, sin registrar núcleos terminados y sin inventar reservas. **44 controles de aceptación** en `NQP26-26_MATRIZ.csv`.

## Precondición y decisión de dependencias

**Revisar PR #36 y origin/main justo antes de crear rama.** En la última consulta de 2026-11-09, PR #35 está fusionado y #36 `OPEN/DRAFT`, SHA `57b2b21df26fecf17c7934b4f1b9cebaf0169d53`, contra main `6d6b2baa16f304b5ef6eab8fee7d1126af2d66ec`. Si #36 continúa abierto, crear worktree independiente **desde su HEAD** y PR apilado contra **la rama cabeza de #36**, sin modificar #36. Si #36 ya se fusionó, usar main actualizado y PR hacia main. No forzar merges ni retargets.

**No iniciar NQP26-25**: plan maestro establece dependencia de NQP26-28; secuencia `24 → 26 → 27 → 28 → 25`. Se adjunta ficha oficial NQP26-26 y extracto de fuentes R10/R11/R12/R28.

Lee AGENTS raíz/app, ficha maestra, revisión de NQP26-24, matriz y código efectivo; identifica modelos de `microIngredients`, `microOpenings`, `microLedgers`, `microFormulaHeads`, `microFormulas`, `microFormulaLines`, pedidos/producción y permisos antes de crear nuevas entidades.

## Contrato empresarial y técnico

1. **Intención ≠ producción:** crear una orden de preparación pendiente por cantidad planificada y fórmula micro **publicada** identificada por `formula_id` estable. Mantener trazabilidad de familia, autor, fecha, cantidad y estado. No confundirla con producciones macro ni crear sacos ni núcleos terminados.
2. **Validar fórmula antes de usar:** no permitir borrador, publicada perteneciente a otra familia, fórmula sin microinsumos o plan que sepa que es incompleto/no autorizado. El historial de fórmula aplicada a la orden se conserva aunque se active una versión nueva; cambios/sustituciones futuras requieren confirmación, no actualización silenciosa. No introducir datos de la receta comercial en GitHub.
3. **Cálculo exacto de faltantes:** tomar dosis desde la versión de microfórmula aplicable. El contrato puro devuelve centésimas de gramo para núcleos con dos decimales; comparar con existencias de gramos enteros convertidas a esa escala exacta (×100). Nunca redondear una necesidad pequeña a cero. No resolver política de consumo físico en NQP26-26: NQP26-28 debe hacerlo antes de descontar.
4. **Disponibilidad correcta:** si existe `microLedgers` con eventos aceptados, stock físico vigente está en su cantidad; si aún no existe, usar la apertura. No sumar libros + aperturas, ni añadir compras históricas NQP21 (económicas, sin entrada). Contemplar micro sin saldo abierto: no asumir disponible ficticio.
5. **Pendencia real:** permitir guardar intención aunque uno o varios insumos falten; mostrar faltantes por artículo, requeridos, disponibles y fecha de evaluación. El usuario debe entender que **no se ha preparado ni consumido ningún núcleo**.
6. **Tras recepción NQP22:** reevaluar suficiencia para informar que una orden **puede solicitar asignación/reanudación**, pero **no asignar automáticamente insumos**, no reservarlos (NQP27), no consumirlos (NQP28) ni completar automáticamente. Con varias órdenes competidoras no mostrar disponibilidad como garantizada ni asignar a la más antigua.
7. **Inmutabilidad histórica:** no alterar ventas, productos, `inventoryMovements` de producto terminado, producciones ya registradas ni costos; no recalcular microOpening o ledger por planificación. No modificar reservas empresariales (I14–I19) ni activar su lógica.
8. **Permisos y durabilidad:** actor real de sesión, política ADMIN/OPERATOR definida y contrastada, VIEWER lectura, CSRF, 401/403/422, request_id, replay canónico, auditoría, SQLite transaccional/CAS; nuevas tablas solamente si justificadas por inspección. Ensayar upgrade desde 0004 y rollback en copia sintética si hay migración.
9. **UI:** mínima, sobria y accesible, estado pendiente y faltantes; foco/teclado, escritorio 1440/móvil emulado 390, claro/oscuro. El aviso global R10 se podrá integrar luego con NQP26-36/38; documentar brecha en vez de implementar sistema de alertas transversal fuera de alcance.

### Fuera de alcance

No implementar NQP26-27 asignación manual/reserva de micros, NQP26-28 consumo y coste de núcleos, NQP26-25 colina/biocolina mixtas, NQP26-29 orden de jornada 3 productos, modificaciones UX observadas en otros mensajes, ni registrar materias primas reales. No actualizar costos/stock por planificación ni automatizar la adopción de fórmulas.

## Validación mínima obligatoria

- Casos con existencias suficientes, faltantes parciales y sin saldo; cantidades decimales y dosis pequeñas; dos familias; producto con receta activada y nueva versión posterior.
- Caso dos órdenes pendientes compiten por la misma cantidad: **ninguna queda reservada por orden** hasta NQP27; aviso no garantiza simultaneidad.
- Entrada posterior válida: se actualiza presentación/consulta de suficiencia sin crear consumos, reservas o núcleos confirmados.
- Comprobar invariantes de todos los historiales con snapshots de tablas protegidas; replay, CSRF, 422 sin escritura, CAS, FK rollback, backup/restore.
- Ejecutar `npm run verify`, build final y `npm run test:e2e`; revisión independiente con pruebas propias y resolución P0–P2. Confirmar CI push+PR sobre SHA completo final y no inventar cifras de pruebas.

## Entrega EXACTA de cuatro archivos

Ruta base: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

- `03_REPORTES\NQP26-26_REPORTE.md`
- `03_REPORTES\NQP26-26_MATRIZ.csv`
- `04_EVIDENCIAS\NQP26-26_EVIDENCIAS.zip`
- `05_BITACORA\NQP26-26_ORDEN_CODEX.md`

Sin carpetas alternativas. Conservar originales NQP26-24. PR **draft**; no merge, deploy, datos reales ni activación de reservas. El resultado queda pendiente de revisión técnica ChatGPT y autorización explícita del usuario.

## PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-26 tras leer esta orden, la matriz y ficha oficial del ZIP. Verifica GitHub, el PR #36 y origin/main; apila en HEAD #36 solo si sigue OPEN, o usa main si ya está fusionado. NO iniciar NQP26-25 (depende de NQP28). Implementa planificación pendiente de núcleos por falta de microinsumos, conservando `formula_id` publicado, cantidades exactas y faltantes reales; no afirmar disponibilidad garantizada para dos órdenes que compiten. Reevalúa tras compras NQP22 pero NO asignes/reserves (NQP27), no consumas microinsumos (NQP28), no generes producción física ni cambies históricos. Valida auth/CSRF, permisos, idempotencia, SQLite CAS, backup/restore sintéticos, unitarias/E2E/verify y code review independiente, y verifica ambas CI final SHA. Entrega solo los cuatro NQP26-26_ oficiales; PR borrador sin fusionar/desplegar/datos reales/reservas.


## Bitácora final — 2026-11-09 America/Bogota

Base f1324e13b748e959ba32efa748de00232f148fb4; PR36 MERGED antes de crear worktree independiente.
Rama codex/nqp26-26-preparaciones-pendientes; commit fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce.
Implementado solo26; sin27/28/25 ni datos reales/reservas/merge/deploy.
verify EXIT0: 572 casos/566PASS/6TODO/0FAIL. E2E 47PASS.
Revisión independiente8/8PASS, dosP2 cerrados. Matriz44/44APROBADO.
PRdraft https://github.com/VicWaltzO/NutrequinePro/pull/37; ambasCI success SHA final exacto.
- pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/42639571653 · success · SHA fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce
- push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/42639513355 · success · SHA fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce

Cuatro entregables oficiales; manifiesto SHA256 dentroZIP.
Pendiente revisión técnica posterior ChatGPT y aprobación expresa del usuario.
