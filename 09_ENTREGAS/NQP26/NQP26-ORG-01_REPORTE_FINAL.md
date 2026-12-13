# NQP26-ORG-01 — Reporte final

## Resultado

Consolidación técnica local congelada en `df35545` (`chore: freeze verified NQP26 consolidation baseline`), con padre `e92565406c803d2dac4dbafbbbb966d29f02125b`. Rama `codex/nqp26-org-01-consolidacion`. La reorganización documental queda en un segundo commit local posterior a la línea base técnica. No se hizo push, merge ni despliegue.

Las suites se ejecutaron sobre el árbol funcional `e925654`. Los cambios posteriores de la primera línea base fueron instrucciones y formato Markdown; después se modificó exclusivamente documentación y herramientas locales de clasificación. No se alteraron código funcional, infraestructura de pruebas, migraciones ni empaquetado de la aplicación.

## Pruebas de la línea base

- Suite general serial: 783 declaradas; 777 aprobadas, 0 fallidas, 6 TODO históricos, 0 omitidas/canceladas; exit 0, 3,615,512.864 ms.
- E2E Chrome: 61/61 aprobadas, 0 fallidas/TODO/omitidas; exit 0, 2,708,734.6766 ms. `TEST_NETWORK_GUARD_ACTIVE` permaneció activa y loopback local funcionó.
- TypeScript general/client/node, lint, format:check, build y auditoría de distribución: aprobados. Distribución: 2,126 archivos, 69 paquetes runtime y 0 archivos privados detectados. Empaquetado modular fuera del repositorio: 2,126 archivos y manifiesto.
- La ejecución paralela inicial de `npm test` se interrumpió (exit 130) y no cuenta como aprobación; la corrida serial sí terminó completa.

La corrida anterior que reportó 46 casos no conserva su comando ni patrón de selección; no se atribuye la diferencia de 15 a una causa no demostrada. La evidencia histórica NQP26-40 también registra 61/61.

## Redistribución documental

Se usaron el inventario existente de 6,096 filas y sus 187 equivalencias, sin regenerarlos. El migrador idempotente `02_DESARROLLO/NQP26-ORG-01/migrar_documentos.py` clasifica por tarea, nombre, extensión, directorio, referencias y SHA-256; acepta lotes y no sobrescribe colisiones. Dos ejecuciones consecutivas al cierre reportaron cero copias nuevas.

- 246 documentos se trasladaron a sus destinos permanentes y se verificaron con SHA-256. Otros 39 documentos eran duplicados exactos ya versionados en `app/docs`; se conservaron en esa ubicación en vez de crear copias redundantes.
- Del Kit local `Actualizacion_1.1` se conciliaron 65 archivos: 58 variantes preservadas con sufijo de procedencia, 6 duplicados exactos y 1 archivo único. Sus originales siguen en el respaldo; las rutas activas de los scripts se actualizaron.
- De las 187 equivalencias, las 41 referencias del plan maestro reubicado se actualizaron en su copia y apuntan a destinos comprobados. Las 146 referencias restantes pertenecen a reportes, evidencia o bitácoras históricas; se conservaron sin cambiar su contenido y se indica su destino real de archivo. No quedan dependencias activas a la carpeta antigua.
- Las filas restantes del inventario se clasificaron: 3,164 elementos de evidencia no documental; 2,201 dependencias, builds o cachés regenerables; 281 árboles E2E temporales; 151 archivos con nombres/extensiones privados, confinados a fixtures E2E; y 14 elementos ambiguos/históricos. Se dejaron dentro del respaldo sin incluirlos en la estructura documental nueva. No se abrieron archivos privados.
- La carpeta original completa está preservada, no eliminada, en `07_ARCHIVO_HISTORICO/NQP26-ORG-01_RESPALDO_TEMPORAL/Actualizacion_2026-10-24_Codex`. El kit temporal local y sus logs también se conservaron allí. `.gitignore` excluye ese respaldo y `08_RESPALDOS/`.

## Operación y pendientes

La documentación técnica del software permanece en `app/docs/`. `app/AGENTS.md` fija `app/` como directorio oficial, prohíbe worktrees nuevos y `.codex` como árbol de trabajo, y describe las rutas permanentes. Las referencias que permanecen dentro de informes congelados no son dependencias operativas.

**Pendientes que afectan al software:** ninguno identificado por ORG-01. **Pendiente histórico:** los logs, capturas, dependencias/builds y evidencia no documental permanecen intactos en el respaldo local, excluidos de Git y de paquetes distribuibles. NQP26-41 continúa sin implementación funcional.
