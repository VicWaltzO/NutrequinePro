# Registro NQP26-35-HF01

2026-11-15, America/Bogota. Diagnóstico previo bloqueado, seguido de autorización humana específica «Autorización Permitida» en este chat.
Worktree independiente desde d0515f4; rama codex/nqp26-35-hf01.
SHA final: 3c627940b3fff951c8b06b18966a7166953aad8f.
PR draft: https://github.com/VicWaltzO/NutrequinePro/pull/48.
Estado: VALIDADO_TECNICO_PENDIENTE_REVISION_CHATGPT_E_INTEGRACION_AUTORIZADA.
Dos ciclos correctivos de revisión independiente: identidad del snapshot inicial y cronología de borradores; ajuste de higiene en test por lint. No se extienden los dos ciclos originales NQP26-35. No merge/deploy/bases reales. NQP26-36 bloqueada.
Orden original transcrita abajo como fuente técnica; no constituye permiso adicional de integración.

---

# NQP26-35-HF01 · ORDEN CORRECTIVA POST-MERGE (NO ES NQP26-36)

**Estado:** Diagnóstico habilitado, implementación sujeta a aprobación humana específica.  
**Tipo:** hotfix independiente sobre `main` — no equivale a un tercer ciclo automático de NQP26-35.

## 0. Condiciones de entrada

- Consultar en vivo `main`, #47, su último merge y el hilo Codex P2 `PRRT_kwDOVAc-LM63tZoK`. Última fotografía: #47 **MERGED**, merge `d0515f468fca985112e37bbe5b3e0ee29797c6bd`; SHA de trabajo original `7c873859da5e9d1d0bd4e398cdf0af70e0812576`.
- No comenzar NQP26-36. Respetar ejecución secuencial NQP26 AUTO.
- Los dos ciclos correctivos de NQP26-35 ya se consumieron. **Sin autorización humana específica del hotfix, terminar solo diagnóstico/reproducción y estado `BLOQUEADO_AUTORIZACION` sin editar código.**
- Una vez autorizado, crear **worktree nuevo** desde origin/main vigente. Nunca corregir reescribiendo el PR #47 fusionado.
- Leer `AGENTS.md` raíz/app, ficha NQP26-35, R49, políticas, `receiptAmounts`, `MICRO_CORRECT`, `operationalSave` y `assertPurchaseRectificationIntegrity`.

## 1. Hallazgo confirmado por GitHub Codex

Archivo: `app/features/microinsumos/domain/purchase-rectifications.mjs` líneas ~518–531. La reconstrucción de borradores históricos llama `receiptAmounts()` contra el opening actual. Si el usuario modificó legalmente la fecha de corte entre el borrador y su confirmación, el valor reconstruido de `cutoff_date_snapshot` difiere del almacenado y el sistema arroja `Borrador histórico adulterado.` para un registro legítimo.

**Caso obligatorio:** opening con corte `2026-10-30`, borrador fechado `2026-11-01`, corregir apertura legalmente a `2026-10-29`, confirmar borrador, persistir/recargar; debe funcionar y conservar tanto la evidencia original como la nueva política de corte.

## 2. Diseño a verificar

- Separar la **reconstrucción auditada de versiones históricas** de la **validación operativa con el corte vigente**.
- Para borradores guardados usar el `cutoff_date_snapshot` persistido de cada versión y corroborarlo con auditoría/registro de apertura aplicable, sin sustituirlo arbitrariamente por fecha actual.
- No deshabilitar la comparación ni eliminar `cutoff_date_snapshot`. Impedir que una modificación maliciosa de una línea, un audit o una apertura falsificada se acepte.
- Si se movió el corte a una fecha que invalida jurídicamente una **nueva confirmación** (compra anterior o igual al corte vigente), rechazar la confirmación con un error apropiado, sin fingir que el registro es adulterado.
- No alterar cantidades, costos, gastos, saldos, ISSUE/RETURN, permisos ni idempotencia.
- Preferir modificación mínima con test de regresión que primero falle. Documentar causas y límites.

## 3. Control de calidad

- Cubrir íntegramente los 16 controles `HF35-01` a `HF35-16`.
- Probar varias versiones de borrador, apertura corregida antes de libro, caso adversarial con snapshot/timestamps manipulados, mismatch de auditoría, replay, rollback, integridad SQLite, HTTP, verify y E2E global.
- **Code review independiente** fuera del chat de implementación; solicitar review Codex GitHub al SHA final y verificar que el P2 no reaparece ni queden hilos P0–P2 abiertos; no marcar el hilo anterior como resuelto sin evidencia de corrección.
- Límite de dos ciclos automáticos de reparación para esta tarea nueva; ante fallo no resoluble o decisión empresarial nueva, detenerse y notificar solo una vez.

## 4. Documentación, publicación y restricciones

Base obligatoria: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

Cuatro entregables de **NQP26-35-HF01**:

1. `03_REPORTES/NQP26-35-HF01_REPORTE.md`
2. `03_REPORTES/NQP26-35-HF01_MATRIZ.csv`
3. `04_EVIDENCIAS/NQP26-35-HF01_EVIDENCIAS.zip`
4. `05_BITACORA/NQP26-35-HF01_ORDEN_CODEX.md`

PR independiente en borrador. **NO merge, no deploy, no migración sobre bases reales, no cambios de producción/ventas y no reservas comerciales I14–I19.** Esperar revisión técnica ChatGPT y aprobación humana para integración.

## 5. NQP26-36

Ver `NQP26-36_PREPARACION_BLOQUEADA.md` dentro del ZIP de evidencias: se entrega como prelectura, no como permiso de implementación.
