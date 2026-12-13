# Reevaluación independiente intermedia

Fecha:2026-11-13. Worktree nqp26-29-jornada; todavía sin SHA final. No se editó implementación.

## Resultado
Las cuatro incidencias P2 iniciales están corregidas en los casos reproducidos:
- Línea null rechazada mediante DomainError antes de acceder a sus campos.
-0.01núcleo conserva10000g de peso previsto, independiente del rendimiento de sacos completos.
- Enlaces incrementales4+6 al mismo producto/preparación dejan dos eventos inmutables, completan1000centésimas de núcleo y rechazan exceso posterior.
- SQL rechaza fecha inválida y fecha calendario imposible, zona distinta de configuración, peso falso y estimaciones macro negativas, conservando íntegro el estado anterior.

Pruebas propias actualizadas:7/7 aprobadas (`independent.test.mjs`, `reevaluation.log`). Incluyen conservación exacta del reparto de costos y consumos referenciados, ausencia de efectos financieros/comerciales y competencia real de dos conexiones SQLite (un ganador).

Inspección del formulario: el payload del primer envío se conserva en una referencia y se reutiliza con el request_id al reintentar; el pie permite reintentar aunque tras recargar ya no haya preparaciones disponibles. Las entradas quedan deshabilitadas durante un intento pendiente. El selector ahora conserva preparaciones con saldo aunque ya exista un vínculo del mismo producto.

Sin nuevos P0–P2 identificados dentro del alcance inspeccionado. No es aprobación humana ni autorización de integración. Pendientes E2E independiente de pérdida de respuesta con recarga y reevaluación sobre SHA final.

## E2E independiente posterior
Prueba propia en Chrome instalado, viewport móvil390×900:1/1 aprobada (`retry-e2e.test.mjs`, `retry-e2e.log`). Se envió JOURNEY_LINK por10núcleos y se descartó su respuesta exitosa; después se recargaron datos y el selector quedó sin preparación disponible. El botón de reintento permaneció habilitado y envió exactamente el mismo payload y request_id. Resultado: un solo vínculo, diálogo cerrado, sin modificaciones de ISSUE históricos, sin errores JavaScript y sin desbordamiento horizontal. Captura `link-retry-mobile.png` inspeccionada visualmente.

Incidencia de entorno conservada en `retry-e2e-environment-failure.log`: Chromium headless de Playwright no estaba instalado. Se utilizó Chrome disponible, sin cambios de implementación. Totales de esta reevaluación:7 pruebas de dominio/SQLite y1 E2E propio aprobados; las ejecuciones no se suman como casos adicionales. No hay P0–P2 abiertos identificados en el alcance revisado. Pendiente anclar y comprobar SHA final.

## Rectificación de alcance posterior
Este acta intermedia no constituye conformidad global. El dictamen vigente se encuentra en ACTA_ESTADO_BLOQUEADO.md: verify obligatorio falló (624casos:611PASS,7FAIL,6TODO); hubo cambios UI posteriores sin E2E final; no se acredita ausencia global de P0–P2. Las pruebas propias aprobadas conservan únicamente su alcance y versión probada.
