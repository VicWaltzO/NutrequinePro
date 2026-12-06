# NQP26-34 — Rectificación segura de núcleos

**Estado: EN REVISIÓN.** Implementación y validación técnicas terminadas; integración pendiente de revisión posterior y autorización expresa. Fecha: 2026-11-14, America/Bogota.

## Implementado

Una preparación confirmada de 20 núcleos puede corregirse a 18 sin borrar sus consumos originales. Si las dosis sobrantes no se utilizaron, son recuperables y no están comprometidas, se devuelven exactamente dos dosis al costo histórico del consumo. El ejemplo sintético devuelve 600 g de un insumo y 2 g de otro; costo diferencial −602/5 céntimos, sin redondear el libro. Un aumento posterior consume solo la diferencia con saldo libre suficiente.

Una orden todavía abierta sigue el contrato NQP28: confirmar 18 de 20 consume solo 18 y libera la asignación restante. No genera retornos ficticios. Las cantidades corregidas nunca superan el plan original. Los núcleos vinculados a una jornada abierta no pueden devolverse; el caso 20→18 con 20 comprometidos se rechaza íntegramente.

Si existe cierre comercial, se cumple la decisión humana expresa de este chat: **diferencia auditada sin devolución automática**. La rectificación registra cantidad observada y diferencias históricas informativas; conserva inventario, cierres, ventas, costo de venta reconocido NQP33 y costo físico previo. No crea asientos contables. Las diferencias posteriores no reabren la preparación ni permiten nuevos vínculos. NQP31 continúa informativo variable y separado del libro comercial.

ADMIN y OPERATOR pueden registrar con sesión y permisos reales; VIEWER consulta. Cada evento conserva motivo, referencia, autor/rol, fecha del servidor, antes/después, receta, ISSUE originales y referencias comerciales. Persistencia SQLite atómica, revisión CAS y replay por actor/tipo/payload/request_id. Las devoluciones no superan el consumo recuperable y preservan precisión 0,01 g y fracciones exactas.

Migración nueva 0011: amplía validación de saldo para RETURN y añade guardas de cierre/inmutabilidad/referencias. No crea tablas ni edita 0000–0010. No modifica compras, gastos, fórmulas, ventas o cierres ajenos; no anticipa 35 ni activa I14–I19.

## Probado

- Baseline focal de origin/main separado: 46/46 PASS. Diagnóstico antes del primer cambio funcional, con fuentes y fechas dentro del ZIP.
- `npm.cmd run verify`: 705 casos; 699 PASS, 0 FAIL, 0 SKIP y 6 TODO históricos I14–I19. Tipos raíz/Node/cliente, lint, formato y build aprobados. Distribución: 2121 archivos, 69 paquetes de runtime, 0 archivos privados.
- `npm.cmd run test:e2e`, después del build, Chrome: 56/56 PASS, 0 fallos/omisiones. Incluye 20→18, respuesta perdida/replay, posterior cierre→rectificación auditada, foco/teclado y 1440/390 claro/oscuro.
- Casos de mezcla 10+10, reparto 4+6, 0,01 g/0,5 g/1 g, compras posteriores, costo desconocido/cero/reconocido, ventas previasNQP33 inmutables, HTTP 401/403/409/422 y CSRF, GET sin escritura, dos conexiones/procesos con request igual/distinto, rollbackSQL tardío, importación adulterada, upgrade 0010 y respaldo/restauración sintéticos. SQLite: integrity_check=ok; foreign_key_check=[]; rechazo −0,01 g.
- Revisión independiente nueva sin contexto previo de implementación: 23/23 pruebas propias y navegador real. Dos P1 de importación y variante de auditoría reordenada corregidos en **exactamente dos ciclos funcionales**; sin P0–P2 pendientes observados. Acta, repros y logs conservados. No sustituye aprobación formal de GitHub ni certifica ausencia absoluta de defectos.
- Matriz: 56 controles con estado VERIFICADO_TECNICO; notas explícitas sobre el flujo abierto existente y la política humana posterior al cierre. No equivale a autorización de integración.

## Git y CI

Base verificada: `8e0ffdfa3f39ac872ac418607191463b408304a8`, integración del[PR45](https://github.com/VicWaltzO/NutrequinePro/pull/45). Worktree independiente y checkout original intacto. Rama: `codex/nqp26-34-rectificacion`. SHA final: `ee3df0a8ee2daa011e7f3ce662f565412e62f788`. [PR independiente en borrador](https://github.com/VicWaltzO/NutrequinePro/pull/46). Push confirmado; árbol del worktree limpio.

- pull_request: [run 43635364459](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43635364459), SUCCESS; verify y E2 E aprobados.
- push: [run 43635326536](https://github.com/VicWaltzO/NutrequinePro/actions/runs/43635326536), SUCCESS; verify y E2 E aprobados.

Ambas ejecuciones corresponden al SHA final exacto. Código funcional idéntico al validado localmente y por el revisor; el resumen documental posterior se comprobó con formato y diff, y CI verificó el commit completo.

## Pendiente y no comprobado

Pendientes revisión técnica posterior y autorización humana expresa para integrar. No hubo merge, despliegue ni acceso a bases empresariales. Solo bases sintéticas temporales. No se verifica externamente la veracidad de las declaraciones documentales/de recuperación física. No es contabilidad formal ni auditoría WCAG exhaustiva ni prueba en dispositivos físicos.

El primer intento amplio de baseline coincidió con edición del catálogo y no se utiliza como baseline puro; se repitió sobre una exportación inmutable de main, 46/46 PASS. Intentos fallidos de implementación y un ajuste de comparación del prototipo de objeto del ensayo auxiliar SQLite se conservan en evidencias; no hubo cambios funcionales después del segundo ciclo. El sidecar de diseño preexistente está desactualizado y queda fuera de alcance; puede regenerarse con `document`.

## Entregables oficiales

Exactamente estos cuatro archivos, distribuidos en 03/04/05:

- `03_REPORTES/NQP26-34_REPORTE.md`.
- `03_REPORTES/NQP26-34_MATRIZ.csv` — SHA256 `3697e349b91ccf77fae0272c4ddb08c30175ff44fe82ca5b1eca61e5cb3e6a84`.
- `04_EVIDENCIAS/NQP26-34_EVIDENCIAS.zip` — SHA256 `77a4228c35be075a27a446c1269a2347c72cc60c62e4c27a13c2698f480ca2f5`.
- `05_BITACORA/NQP26-34_ORDEN_CODEX.md` — SHA256 `9bca39ea04b9514dc9e4ca5cd0081a96495973b30ee39bc322b3924c6b065cb6`.

ZIP: CRC correcto y 49/49 SHA256 verificados contra manifiesto. Incluye diagnóstico, fuentes, decisiones, matriz, acta independiente, intentos/logs, diff, metadatos Git/CI y capturas sintéticas. Excluye bases, credenciales y configuración privada. La carpeta central no se incluyó en el commit.
