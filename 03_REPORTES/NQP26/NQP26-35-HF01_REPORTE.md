# NQP26-35-HF01 — Reporte correctivo post-merge

Fecha: 2026-11-15, America/Bogota.
Estado: VALIDADO_TECNICO_PENDIENTE_REVISION_CHATGPT_E_INTEGRACION_AUTORIZADA.
SHA base: d0515f468fca985112e37bbe5b3e0ee29797c6bd.
SHA final: 3c627940b3fff951c8b06b18966a7166953aad8f.
PR independiente en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/48.

## Autorización y diagnóstico previo
La fase diagnóstica terminó BLOQUEADO_AUTORIZACION. El usuario autorizó específicamente esta implementación en este mismo chat con «Autorización Permitida». Esta autorización es para implementar/validar/publicar borrador, no para fusionar ni desplegar. La orden técnica adjunta se distingue de la petición humana y no sustituye esa autorización. Los dos ciclos originales NQP26-35 estaban consumidos; este hotfix es independiente.
Se consultaron GitHub, origin/main y PR47: merged en d0515f468fca985112e37bbe5b3e0ee29797c6bd. El P2 PRRT_kwDOVAc-LM63tZoK seguía sin resolver y no obsoleto, comentario https://github.com/VicWaltzO/NutrequinePro/pull/47#discussion_r4580032114. El blob origin/main coincidía con el revisado:0f32de6df44b3a4cd57ede132b8bdf4a50e8e338. Se creó worktree separado desde origin/main actualizado y rama codex/nqp26-35-hf01. Cambios previos del checkout original preservados.

## Causa reproducida y corrección
Apertura corte2026-10-30 → borrador documental2026-11-01 → MICRO_CORRECT legal a2026-10-29 → confirmación. Antes del cambio: test rojo exit1 con DomainError Borrador histórico adulterado. receiptAmounts reconstruía cutoff_date_snapshot con el corte actual29/10; la línea histórica conservaba30/10. Era el único campo diferente. La comparación Object.keys(value).every((k)=>same(value[k],line[k])) en purchase-rectifications.mjs:526 rechazaba el borrador, en la guarda application-store previa al batch SQLite. executeCommand solo calculaba la confirmación; el diagnóstico invocó además esa guarda.
Ahora cada versión DRAFT histórica se reconstruye contra una apertura corroborada por cadena de revisiones y auditorías ADMIN. Se validan IDs de apertura/microinsumo, actor, timestamp, versiones contiguas, valores de apertura mediante parser compartido, snapshots enlazados y corte disponible al guardar; fecha y actor de línea coinciden con audit del borrador. No se elimina comparación ni se confía ciegamente en cutoff_date_snapshot. La confirmación conserva la validación legal contra corte ACTUAL.
No se modifican receiptAmounts, cálculos económicos, gastos, existencias ajenas, ISSUE/RETURN, permisos, migraciones, APIs ni UI de producto. Cambios de producto: exportar parser openingValues y añadir reconstrucción auditada solo en guarda de borradores históricos. Se añaden regresiones y un E2E de interfaz, además del resumen público sanitizado en app/docs/actualizacion-seguridad/NQP26-35-HF01.md.

## Validación real
- Regresión roja antes del cambio:1FAIL esperado, error original. Regresión verde incluida en suite final.
- Verify final:754 casos,748PASS,0FAIL,6TODO históricos conservados; tres chequeos TypeScript,lint,formato,build y auditoría de distribución. Exit0.
- E2E global final después del build:58/58PASS,Chrome,exit0; incluye confirmación desde interfaz de borrador tras corrección legal y recarga persistida.
- Suite dirigida:47/47PASS (23HF01 +11NQP35 +13revisiones previas).
- HF01: múltiples versiones/cortes; alteraciones de cutoff,cantidad,actor,ID,snapshots,auditoría y timestamps; corte vigente inválido; SQLite sintético con backup/restore,importación adversarial,rollback final,integrity_check=ok y foreign_key_check vacío; dos procesos/conexiones y replay/CAS; HTTP401/403/409/422,roles y CSRF.
- Revisión independiente sin contexto de implementación:18/18 adversariales propios y corrida propia23/23HF01. Hallazgos P2 por identidad del primer snapshot y cronología coordinada cerrados en ciclos correctivos1 y2, revalidados; sin P0–P2 identificados en esa revisión. Informe formal externo asociado al SHA final.
- La primera corrida verify aprobó747+6TODO y TypeScript, pero lint detectó una variable sin uso en test. Se eliminó y se repitió verify completo. Una prueba inicial PRAGMA había usado adaptador operativo y fue ajustada a conexión administrativa readonly; controles finales íntegros aprobados. La segunda corrida global fue interrumpida y queda SUPERADA por el ciclo2 cronológico; sus fallos por terminación no son resultados de aceptación. Se conserva como verify-superseded-cycle2.log. Se conservan estos antecedentes sin certificar corridas fallidas como éxito.

## GitHub y revisión final
Revisión Codex GitHub completada el 2026-11-15T22:03:00Z sobre SHA3c627940b3fff951c8b06b18966a7166953aad8f. Estado estructurado:completed,has_any_findings=false,has_unresolved_findings=false. Lista de hilos PR48 vacía. Recibo:https://github.com/VicWaltzO/NutrequinePro/pull/48#issuecomment-6902086604; resumen:https://github.com/VicWaltzO/NutrequinePro/pull/48#issuecomment-6902044809. Revisión independiente formal también asociada al SHA, propias18/18 y HF01final23/23, sin P0–P2 identificados.
CI remota PR48 sobre SHA final:SUCCESS, run43766688738; verify y E2E con pasos success. https://github.com/VicWaltzO/NutrequinePro/actions/runs/43766688738.
Push de rama verificado frente al SHA final. PR permanece draft, sin merge ni deploy. El P2 original en main no se declara resuelto por publicar una rama: su integración y el cierre de calidad empresarial permanecen sujetos a revisión posterior/autorización. No se cierra prematuramente el hilo del PR47.

## Límites y entrega
No se utilizaron bases empresariales. Evidencia sintética y cuatro entregables oficiales locales excluidos de commits/push. ZIP con CRC y manifiesto SHA256 verificados.
La evidencia histórica heredada tiene resolución de milisegundos: en fronteras de igual timestamp se admiten las revisiones auditadas posibles en ese instante. No existe orden total persistido para distinguir escrituras dentro del mismo milisegundo, ni autenticidad criptográfica frente a reescritura coordinada de toda la base. No se inventan datos para suplir esos límites.
NQP26-36 permanece BLOQUEADA. No merge,deploy,producción,ventas ni habilitaciónI14–I19. Integración requiere revisión técnica posterior y autorización humana expresa.
