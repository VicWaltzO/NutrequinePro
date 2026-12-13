# Revisión independiente reanudada

Fecha: 2026-11-13. Esta acta conserva como antecedente los estados bloqueados anteriores; no los borra ni presenta sus pruebas fallidas como aprobadas.

## Reanudación y alcance
El agente autor comunicó nueva autorización expresa del usuario para continuar más allá del límite automático anterior. Se reanudó la revisión en el mismo worktree y rama. Se examinaron las cinco modificaciones respecto del SHA WIP 3dd50844cf583bc956ef86852f7855ca2402c886 y los cambios de filtros/acción primaria incluidos en ese snapshot. No se editó implementación desde esta revisión.

## Revisión de las correcciones
- La importación de journeys.css se trasladó de ProductionsView al entry main.tsx, siguiendo la carga de hojas de estilo de la aplicación. El componente vuelve a poder importarse en el arnés SSR de pruebas sin perder la carga de estilos del cliente real.
- Los conteos de 47 a 50 y de 48 a 51 coinciden con tres tablas nuevas verificadas por nombre: production_journeys, production_journey_lines y production_journey_links. El conteo mayor incluye además el ledger administrativo de migraciones. No se eliminaron aserciones de nombres, restricciones, FK o integridad.
- El adaptador de la fixture histórica omite las tres tablas inexistentes del esquema antiguo, igual que hacía con otros módulos posteriores. Esa adaptación es exclusivamente de pruebas; no modifica el store de producción ni su política de migraciones. La prueba mantiene la adopción explícita, comparación de tablas históricas y equivalencia de estado después de migrar.
- El barrido AST identifica exactamente un Select nuevo en JourneyForm; el código del selector declara order="nominal". El inventario previo sigue comprobando sus 31 selectores históricos.

## Pruebas propias nuevas
Archivo externo resume-independent.test.mjs; log resume-independent.log. Cuatro casos aprobados de cuatro:
1. SSR real de Producción/Insumos, Fórmulas y Jornadas; import CSS solo en entry.
2. Esquema de 50 tablas, nombres exactos y exactamente tres altas respecto de 0008.
3. Filtros PENDING, PARTIAL y READY que seleccionan únicamente su jornada, y búsqueda por nombre de producto.
4. Acción principal diferenciada por pestaña y opciones de estados de jornada separadas de los estados de producción histórica.

Los casos de dominio/SQLite y reintento móvil anteriores conservan su alcance probado. El conjunto independiente dispone de 7 casos anteriores de dominio/SQLite, 1 E2E propio y 4 casos nuevos de esta reanudación. No se suman reejecuciones como casos distintos.

## Estado provisional
Sin nuevos P0–P2 identificados en estas correcciones dentro del alcance revisado. Esto NO es dictamen final de ausencia global de defectos ni aprobación de integración. A la hora de examinar nqp29-resume-focused.log, las comprobaciones de tablas, AST y adopción histórica figuraban aprobadas, pero no había terminado de verificarse su resumen global.

Pendientes: verify completo y E2E final del código reanudado, SHA final, comprobación final independiente y ambas CI sobre ese SHA. La aprobación expresa de NQP25 no sustituye la aprobación posterior de NQP29. No se hizo push, PR ni merge desde esta revisión.
