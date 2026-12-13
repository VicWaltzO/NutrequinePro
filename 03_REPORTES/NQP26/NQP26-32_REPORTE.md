# NQP26-32 — Cobro teórico y real del molino

Fecha: 2026-11-14T02:13:03.595357-05:00 (America/Bogota). Estado: **LISTO PARA REVISIÓN TÉCNICA POSTERIOR**. Matriz: **49/49 APROBADO_TECNICO**, no aprobación humana de integración.

PR borrador: [43](https://github.com/VicWaltzO/NutrequinePro/pull/43). SHA final: `15fac5663f1351be67ad49f237a80ebca3b81cee`. Base: `5d0de9bb0cc8a198995ab54adcb76cf777e35ffe`. Árbol revisado: `0202716865aa89a057c1e28fa9d68001f060368f`. Rama: `codex/nqp26-32-cobro-molino`. Commit sincronizado con GitHub y worktree limpio al cerrar.

## Puerta de autorización

GitHub y origin/main confirmaron PR #42 integrado en 5d0de9bb0cc8a198995ab54adcb76cf777e35ffe, el 14/11/2026 00:47:28 America/Bogota. Comentarios y reviews formales vacíos, por sí solos insuficientes. Se recuperó permiso humano contextual «merge a main» del chat «Revisar el PR 42 de Nutrequine», ID 01a1d895-fe5f-74e3-9329-f04b3ffdafc2, mensaje 01a1d898-3f49-7343-95ce-0dff6a681987, turno iniciado 00:46:58. La llamada de merge fijó head 52d1982f7a06819ae00741a9eda1bf55c89ad429. Puerta SUPERADA con fuente primaria previa al merge. No se usó la autorización del tercer ciclo NQP26-30 como permiso de integrar. Identificadores y límites temporales en autorizacion.json.

## Resultado y decisión empresarial

Servicio S/250 por tonelada encargada, 1 t = 1000 kg, estable aunque se rindan 40/39/38 sacos. En jornadas la base es planned_weight_grams congelado. Cobro real precarga cantidades/precios teóricos; se modifican diferencias individuales y se puede restablecer. Se conserva modalidad teórica; ROBERTO se rechaza.

Decisión expresa del usuario: **«Conciliación auditada sin gasto automático»**. Se registran versiones en corrections/audit existentes, sin gastos, pagos, ingresos ni movimientos automáticos ni producción legacy espejo. Historial accesible por producto, cantidades cobradas separadas del consumo; final_cost_cents permanece null. No se implementa NQP26-31 ni se habilitan reservas comerciales.

Legacy reutiliza actual_charge y PRODUCTION_RECONCILE; conserva permiso ADMIN e importes anteriores. El formulario precarga null desde teórico al abrir, sin escritura hasta guardar; añade desglose opcional de cantidad/precio cobrado sin cambiar fórmula ni precio histórico. Un importe/descuento manual invalida desglose obsoleto. Jornadas permiten ADMIN/OPERATOR y VIEWER consulta. Sesión/CSRF, CAS, replay actor/payload y rollback se mantienen.

Diagnóstico documentado antes del primer cambio y worktree independiente desde base verificada. Sin migración de esquema: snapshots JSON en tablas existentes; integridad de versiones y auditoría se comprueba en persistState y snapshots iniciales/importados. No se pretende impedir modificaciones arbitrarias del archivo SQLite por un administrador ni ofrecer esa protección usando clientes antiguos.

## Validación real

- Verify final: 657 pruebas, 651 PASS, 0 FAIL, 6 TODO históricos I14–I19; tipos raíz/Node/cliente, lint, formato, build y distribución aprobados.
- E2E completo tras build final: 53/53 PASS, 0 FAIL, 0 TODO, sin omisiones. Incluye jornadas y legacy, edición/restablecimiento, pérdida de respuesta/replay, recarga, teclado, escritorio y móvil emulado claro/oscuro.
- NQP26-32: 9 pruebas autor unitarias/integración con SQLite sintética, dos conexiones/operadores, dos procesos, rollback tardío por trigger de auditoría, contratos HTTP 401/403/422/409, idempotencia, históricos y backup/restore. Revisor independiente: 5/5 pruebas propias aprobadas; dos P2 iniciales corregidos. Revisión de regresión focal por revisor 109/109 y ejecución adicional de la prueba del autor de trigger 1/1.
- Ocho capturas sintéticas inspeccionadas a 1440/390; una única huella modal:reconcile actualizada, otras 65 intactas. No se presenta emulación como prueba en dispositivo físico ni se afirma auditoría WCAG completa.
- Dos ciclos correctivos; fallos intermedios conservados y explicados en ZIP. Sin P0–P2 abiertos confirmados en el alcance revisado.

- CI pull_request: [43569134717](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43569134717), success, head `15fac5663f1351be67ad49f237a80ebca3b81cee`.
- CI push: [43569104078](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43569104078), success, head `15fac5663f1351be67ad49f237a80ebca3b81cee`.

## Entrega y límites

Exactamente cuatro archivos oficiales: 03_REPORTES/NQP26-32_REPORTE.md, 03_REPORTES/NQP26-32_MATRIZ.csv, 04_EVIDENCIAS/NQP26-32_EVIDENCIAS.zip y 05_BITACORA/NQP26-32_ORDEN_CODEX.md. ZIP con diagnóstico, autorización, decisión, pruebas/logs iniciales y finales, revisión, diff, capturas sintéticas, CI y manifiesto SHA-256. Resumen sanitizado en app/docs/actualizacion-seguridad/NQP26-32.md.

Sin merge, auto-merge, despliegue, datos empresariales reales ni reservas. Revisión técnica posterior y aprobación expresa pendientes. La conformidad técnica no sustituye la aprobación expresa de integración. Reversión tras registrar datos requiere conservar snapshots y cliente compatible; no borrar historia automáticamente.
