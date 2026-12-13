# NQP26-27 — Orden de ejecución para Codex

**Resultado esperado:** asignar MANUALMENTE microinsumos a órdenes pendientes para evitar que dos órdenes comprometan el mismo stock físico, sin realizar consumos. **Prioridad P1.** Matriz adjunta: **45 controles PENDIENTES**.

## 0. Preflight GitHub obligatorio

1. Verifica en vivo `origin/main` y estado del PR #37 (`fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce` en revisión, abierto/borrador). NO asumas que sigue así.
2. Si #37 sigue sin fusionar, crea worktree independiente desde su HEAD y abre PR **apilado hacia la rama de #37**. Si #37 ya está integrado, crea worktree desde `main` actualizado y PR contra `main`. No alteres ni fusiones otros PR.
3. Lee AGENTS raíz y app; ficha oficial `Kit/02_TAREAS/NQP26-27.md`, fuentes R11/R12; NQP26-26_REPORTE/contrato; contratos 20,22,23,24 y los TODO I14–I19 de ventas.
4. Diagnóstico previo escrito: tablas reales (`microPreparations`, `microLedgers`, `microOpenings`), precisión en centésimas de gramo, sistema de permisos y transacciones. No implementar desde supuestos.

## 1. Contrato empresarial obligatorio

- **Asignación ≠ consumo.** El operador decide qué preparación atender ante escasez. No crear eventos `ISSUE`, núcleos terminados, costos ni movimientos comerciales.
- Al ingresar compra operativa NQP26-22, **reevaluar** necesidades, pero no asignar por automatismo ni por antigüedad.
- Debe existir un **compromiso exclusivo y durable** del stock por microinsumo y orden. Saldo físico = ledger si existe, si no apertura. Saldo libre = físico menos compromisos vigentes (sin doble conteo). En consultas mostrar físico, asignado y libre por separado.
- Comparar en **centésimas de gramo**, sin pérdidas por redondeo. Identidad del micro y versión `formula_id` de la orden quedan inmutables. No mezclar familias ni adoptar una versión de receta posterior.
- **Criterio conservador:** asignación atómica de todos los ingredientes necesarios a UNA orden, en bloque, o rechazo íntegro; no introducir asignaciones parciales ni liberaciones silenciosas hasta que una fuente obligatoria las autorice. Documenta si la ficha oficial exige un mecanismo distinto.
- Si se necesita desasignar, usar reversión/compensación **auditada**, nunca editar la intención NQP26-26 ni borrar historial. Si el alcance de la ficha no permite desasignar, bloquearla y documentar la limitación en vez de improvisar.
- Política privada exacta de la fórmula: conservar el control de autorización fail-closed de NQP26-26. Ningún dato empresarial real debe quedar en GitHub, capturas, pruebas, logs o fixtures.

## 2. Diseño y persistencia

- Diseña una migración aditiva y modelo propio de asignación y estados **derivados**; no modifiques destructivamente `micro_preparations`, cuya inmutabilidad protege historias.
- Operación ADMIN/OPERATOR según permisos verificados del negocio, VIEWER solo consulta. Sesión real, CSRF, request_id, replay, expected_revision, CAS SQLite y autorización verificable.
- La transacción debe verificar todos los compromisos contra el saldo libre en el mismo punto de consistencia; fallo en un micro revierte los demás.
- Un mismo request_id no puede producir dos compromisos, ni aceptar otro payload/actor. Dos usuarios compitiendo por la última existencia: **uno gana, otro ve rechazo sin doble reserva**.
- Una compra histórica NQP26-21 sigue sin representar mercancía; una recepción NQP26-22 sí. Ni inventario de terminados, ni molino, ni gastos/ventas, ni fórmulas macro pueden alterarse al reservar microinsumos.
- Mantener 6 TODO de reservas de ventas I14–I19 inhabilitados: son un subsistema distinto del compromiso manual de microinsumos.

## 3. UI y experiencia

- En Preparaciones pendientes, mostrar acción clara para asignar a la orden elegida, con confirmación y detalle por microinsumo. Mostrar requerido, ya asignado, físico, libre y faltante, identificando claramente que **no se ha consumido**.
- Rechazo comprensible si otra orden agotó stock tras la última consulta. Reconsultar y ofrecer selección manual; no asignar silenciosamente.
- Diseño sobrio, escritorio 1440, móvil 390 emulado, claro/oscuro, foco y teclado. Conservar permiso de lectura.

## 4. Pruebas, revisión y evidencias

1. Un lote tiene stock para A o B pero no ambos: el operador elige B, la asignación A falla por saldo libre; físico queda intacto.
2. Compra después del corte permite disponibilidad nueva, **sin asignación automática**. Las compras históricas no cambian saldo libre.
3. Regla de 0.01 g, múltiples micros con rollback en último ítem, reintento POST con respuesta perdida, misma/diferente request_id, dos procesos SQLite simultáneos, snapshot histórico ante nueva fórmula.
4. `verify`, build final, E2E completo y revisión **independiente** con pruebas adversariales; corregir P0–P2 antes del cierre; cotejar CI de PR y push en SHA de cabeza exacto.
5. Registrar cualquier decisión de interpretación que no esté resuelta por la ficha (p. ej. asignación parcial y liberación) y escoger por defecto la variante que impida doble reserva y consumo ficticio, sin inventar operaciones económicas.

## 5. Entregables obligatorios

Bajo `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`:

- `03_REPORTES/NQP26-27_REPORTE.md`
- `03_REPORTES/NQP26-27_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-27_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-27_ORDEN_CODEX.md`

Exactamente cuatro archivos con manifiesto interno y todos los logs/capturas dentro de EVIDENCIAS.zip. No crear carpetas alternativas ni datos privados en el repo.

**Flujo:** implementación → pruebas → revisión independiente → correcciones → revisión técnica ChatGPT → aprobación expresa → integración autorizada. NO fusionar, desplegar, usar bases reales, activar reservas de ventas I14–I19, hacer ISSUE/consumo NQP28 o sustituciones NQP25.

## PROMPT CORTO PARA CODEX

Ejecuta NQP26-27 según este ZIP y su matriz de 45 controles. Verifica PR #37 y origin/main antes de abrir worktree; si #37 sigue abierto, PR apilado sobre su cabeza; si está integrado, usa main. Implementa asignación manual exclusiva y atómica de microinsumos a órdenes pendientes NQP26-26; un operador selecciona qué orden atender y no hay priorización automática. La asignación reduce disponibilidad libre pero NO el stock físico, NO hace ISSUE, NO confirma núcleos y NO modifica costos. Conserva versión de fórmula y autorización privada, precisión de 0.01g, CAS/idempotencia/CSRF y trazabilidad. Prueba competencia de dos órdenes, rollback multirrenglón, replay, backup/restore, interfaces y CI finales; revisión independiente sin P0–P2. Solo cuatro NQP26-27_ en rutas oficiales, PR draft sin merge/deploy ni datos reales. Deja NQP28 y NQP25 pendientes.


## Bitácora de ejecución efectiva

Base 733fe15, PR #37 fusionado;worktree independiente y rama codex/nqp26-27-asignacion-manual. Se implementaron compromiso integral manual, saldos separados y reversión compensatoria exigida por ficha. Pruebas → revisión independiente → correcciones → verify completo → build final → E2E completo → commit/push → PR draft → ambas CI sobre SHA final5eb39d99a40e1b07191cba181863592383d0bcfc.

Resultado: 45/45 controles APROBADO;582 PASS+6 TODO históricos;E2E 48/48;revisor 10/10 más1/1 externo de dos usuarios, dos P2 cerrados. Logs fallidos y exitosos conservados dentro de ZIP. PR #38:https://github.com/VicWaltzO/NutrequinePro/pull/38. Pendientes revisión técnica posterior ChatGPT y aprobación expresa. No fusionar/desplegar ni utilizar bases reales;28/25 pendientes.
