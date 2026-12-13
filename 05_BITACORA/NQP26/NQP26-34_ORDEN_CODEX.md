# NQP26-34 | Orden condicional de ejecución para Codex

**Título oficial:** Rectificación segura de núcleos abiertos y cerrados. **Prioridad:** P0. **Fase:** 12 · Correcciones. **Dependencias oficiales:** NQP26-25, NQP26-28, NQP26-31. **Fuente primaria:** `Kit/02_TAREAS/NQP26-34.md`; reglas R46, R47, R48. **Matriz complementaria:** 56 controles A34-01..A34-56; no reemplaza la ficha oficial.

## PUERTA 0 — Gobernanza obligatoria

1. Verificar GitHub y `origin/main` en vivo, no a partir de una captura antigua. El PR #45 figura **MERGED** al 14/11/2026 19:04:44 UTC; head `37fcd2e7e0f80b0771d35e34cb4effea918c5758`, merge/main `8e0ffdfa3f39ac872ac418607191463b408304a8`. Reconsultar: esta fotografía puede cambiar.
2. **No iniciar cambios funcionales si NQP26-33 no figura integrada en origin/main**. En la última consulta sí figura integrada, con criterio humano de merge acreditado según instrucción del usuario. Si GitHub muestra una divergencia o un permiso revocado, detener con `BLOQUEADO_AUTORIZACION` sin modificar código.
3. La regla de usuario vigente establece que un PR que GitHub ya presenta como fusionado puede tratarse como control humano completado; no exigir prueba extra de autorización para merges ya efectuados. No inferir esto de un PR meramente abierto.
4. Crear worktree independiente desde `main` vigente, no del checkout de otro proyecto; leer `AGENTS.md` y `app/AGENTS.md`, ficha 34, R46-R48 y contratos efectivos de NQP25/28/29/30/31/33. Documentar diagnóstico ANTES de cualquier modificación.
5. Las siguientes instrucciones y matriz son propuestas técnicas subordinadas a la ficha oficial y decisiones humanas. Ante una brecha de negocio nueva, detener el punto y solicitar autorización; no seleccionar una política de forma autónoma.

## OBJETIVO

Permitir correcciones ordinarias mientras la orden esté abierta y rectificaciones de preparaciones cerradas por compensaciones auditables que respeten inventario, costos y ventas históricas.

## REGLAS DE NEGOCIO R46–R48

- **R46:** si constan 20 núcleos pero se elaboraron 18, la corrección inteligente devuelve las dosis sobrantes si es legal, ajusta los costos afectados y conserva trazabilidad.
- **R47:** cuando el lote comercial ya esté cerrado o existan ventas, no se modifica destructivamente un histórico; se usa rectificación auditada.
- **R48:** ADMIN y OPERATOR deben poder realizar correcciones con permisos y auditoría apropiados. VIEWER solo lectura.

## DIAGNÓSTICO PREVIO INDISPENSABLE

- NQP26-28 considera la confirmación un cierre irreversible. NQP26-29 puede vincular confirmaciones a una o varias líneas; NQP26-30 congela cierre de molino; NQP26-31 expone costo informativo variable; NQP26-33 introduce valoración comercial separada con snapshots económicos inmutables. Examinar estado vigente antes de crear cualquier API.
- Decidir técnicamente, según el contrato autorizado, si una corrección abierta es una modificación admisible o una compensación versionada; si la preparación está cerrada/vendida, debe permanecer original.
- Identificar si la devolución de dosificaciones al stock es compatible con asignaciones y consumos posteriores; rechazar saldos imposibles, no crear núcleos o existencias retroactivas.
- Examinar costos exactos `BigInt`, centésimas de gramo y diferencias de precio entre fecha original y corrección; no sustituir ISSUE histórico por valoración actual sin aprobación.
- Asegurar que `MICRO_CORRECT` existente no se confunda con rectificación de preparaciones si trata otro recurso. Controlar ADMIN/OPERATOR de manera específica para el nuevo comando.

## RESTRICCIONES

No reabrir una preparación confirmada destruyendo registros originales. No reescribir ISSUE, fórmula histórica, cierres, ventas o COGS comercial reconocido; tampoco balances o gastos sin política expresa. No introducir ajustes inventados ni activar reservas parciales I14–I19. No anticipar NQP26-35 ni otros módulos. No usar bases empresariales reales, desplegar o fusionar.

## PRUEBAS Y REVISIÓN

Cobertura de matriz de 56 controles; casos 20→18, orden abierta/cerrada/vendida, 10+10, 4+6, cambios sobre saldos insuficientes, coste exacto, concurrencia dos procesos/conexiones, replay actor/payload, rollback tardío, integridad de importación, migraciones no destructivas, CSRF/401/403/409/422, GET sin escritura, respaldo/restauración con SQLite sintética, verify, E2E, emulación móvil, foco/teclado, revisión independiente sin contexto con pruebas propias y ambas CI sobre SHA final. Sin P0–P2 abiertos. Máximo dos ciclos automáticos de corrección salvo permiso humano específico; detener y notificar solo una vez ante interrupción importante.

## ENTREGA OFICIAL — solo cuatro archivos

Base: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES/NQP26-34_REPORTE.md`
- `03_REPORTES/NQP26-34_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-34_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-34_ORDEN_CODEX.md`

Los hashes, revisión independiente, diagnósticos, tests y justificación de decisiones deberán conservarse preferentemente dentro del ZIP de evidencias. Abrir un PR independiente **en borrador**, sin merge, despliegue, datos empresariales reales ni reservas comerciales habilitadas. Requiere revisión técnica posterior y aprobación humana antes de integrar.

## PROMPT DE EJECUCIÓN PARA CODEX (resumen)

Ejecuta NQP26-34 según la ficha oficial R46–R48, la orden y los 56 controles complementarios. Preflight: verificar que PR #45 sigue integrado en main (`8e0ffdfa` al último control), confirmar secuencia y diagnóstico previo, crear worktree aislado. Implementar corrección inteligente de núcleos 20→18 solo donde sea legal, con devolución/costo diferencial exactos y sin stock negativo; para confirmaciones cerradas, vinculadas a lote comercial o vendidas, preservar snapshots originales y registrar compensaciones auditables, no reabrir ni recostear históricos. ADMIN y OPERATOR con permisos verificados, VIEWER solo consulta. Probar 0,01 g, mixtos 10+10, reparto 4+6, ventas cerradas, NQP33 inmutable, replay/CAS/concurrencia/rollback/HTTP/SQLite/E2E, review independiente, ambas CI finales. Cuatro entregables NQP26-34_ en 03/04/05. PR draft; SIN merge/deploy/datos reales/reservas.


## Ejecución y decisión humana registradas

2026-11-14, America/Bogota. Decisión expresa: «Sí: diferencia auditada, sin retorno automático» para preparaciones vinculadas a cierre comercial/ventas. Se conserva la política de receta y asignación existente. Se ejecutó en worktree independiente desde8e0ffdfa; SHA final `ee3df0a8ee2daa011e7f3ce662f565412e62f788`. PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/46. Verify completo705 casos/699 PASS/0 FAIL/6 TODO; E2E global56/56; revisión independiente23/23 sin P0–P2 abiertos observados; exactamente dos ciclos funcionales. Ambas CI del SHA final aprobadas.

No fusionar ni desplegar. Integración pendiente de revisión técnica posterior y autorización expresa. No se usaron bases empresariales ni se activaron reservas I14–I19. Los diagnósticos, intentos, pruebas, revisión y manifiesto SHA256 están dentro del ZIP de evidencias.
