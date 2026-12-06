# Revisión independiente — Estado bloqueado de validación

Este dictamen sustituye cualquier lectura global favorable del acta intermedia. Fecha:2026-11-13. Pendiente anclar el commit WIP local.

## Dictamen vigente
**NO APTO PARA PUSH, PR, INTEGRACIÓN NI DESPLIEGUE.** La revisión propia fue focalizada y no acredita conformidad de la entrega completa. No se afirma ausencia global de P0–P2.

La suite obligatoria de verify falló:624casos,611aprobados,7fallidos y6TODO históricos. El log examinado es `nqp29-verify-cycle1.log`; su nombre no cambia los resultados reales. El agente autor informa agotados los dos ciclos automáticos de corrección y detención sin nuevas correcciones. Corresponde conservar trabajo local y documentación, sin publicar código conocido con fallos.

## Pendientes observados en el log
1. `node-sqlite.test.mjs:68`: conteo esperado47frente a50tablas.
2. `nominal-contexts.test.mjs:367`: inventario AST esperado31frente a32selectores.
3. `sqlite-administration.test.mjs:181`: inicialización espera48frente a51tablas.
4. `sqlite-administration.test.mjs:209`: la preparación de la prueba histórica intenta consultar `production_journeys` antes de que exista en ese esquema (`no such table`). Su efecto sobre la compatibilidad debe resolverse y probarse; no inferir un defecto de datos empresariales a partir de esta prueba sintética.
5. `table-sort-coverage.test.mjs`, PRODUCCION-INSUMOS: el arnés UI no resuelve el import `./journeys.css` desde ProductionsView.
6. Misma suite, FORMULAS-CATALOGO-INGREDIENTES: ReferenceError sobre SubtabContent antes de inicialización después del import parcial.
7. `ui-regression.test.mjs`: el arnés no resuelve el mismo import CSS y no verifica las referencias por rol/ruta/formulario.

Estos fallos impiden acreditar verify completo. No se deben ocultar como si fueran pruebas aprobadas ni actualizar referencias sin inspección. La severidad de cada defecto de producto requiere diagnóstico; la insuficiencia de validación ya bloquea entrega.

## Alcance efectivamente verificado por el revisor
Se aprobaron7pruebas propias de dominio/SQLite y1E2E propio en Chrome: validación de null, peso decimal, atribución racional compartida, enlaces incrementales, rechazo SQL de fecha/timezone/pesos/estimaciones inválidas con rollback, ausencia de efectos financieros/comerciales y carrera de dos conexiones; E2E de respuesta perdida del vínculo final, recarga y replay exacto.

Las cuatro incidencias P2 iniciales quedaron corregidas en esos casos concretos. Esto no sustituye los siete fallos de regresión ni valida modificaciones posteriores. Según el autor, se añadieron después correcciones de filtros de estado y acción primaria de Jornadas; **no se ejecutó E2E final del código posterior**. El E2E específico del autor1/1 y el E2E independiente1/1 corresponden al código probado, no acreditan automáticamente el futuro SHA WIP final.

## No realizado o no acreditado
Verify completo aprobado, E2E completo final, CI push y pull_request del SHA final, publicación de PR borrador y aprobación técnica integral:pendientes/no acreditados. No hay autorización del revisor para integrar. No se editaron archivos de implementación desde esta revisión.
