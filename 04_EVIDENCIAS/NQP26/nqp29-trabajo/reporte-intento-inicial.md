# NQP26-29 — Reporte

**Estado actual: EN VALIDACIÓN TRAS REANUDACIÓN AUTORIZADA.** El usuario autorizó superar el límite AUTO en este chat. Los apartados de bloqueo que siguen son antecedentes del intento inicial, no un bloqueo vigente. SHA candidato:87fd85db8387ded22c84b9d34ec5b59f62086bb9;139/139pruebas focalizadas aprobadas; verify y E2E completos y CI final en proceso.

Estado: EN EJECUCIÓN. Diagnóstico previo al primer cambio funcional, 2026-11-13.

## Autorización y base
PR40 fusionado; origin/main 698eec8ae5e5e433c302eba3b610cc7853bda838. El usuario ratificó expresamente en este chat la aprobación de NQP25 y su integración. Worktree independiente C:\Users\vicve\.codex\worktrees\nqp26-29-jornada\Nutrequine Pro, remoto VicWaltzO/NutrequinePro, rama codex/nqp26-29-jornada. Checkout original con cambios previos conservado.

## Diagnóstico previo
La ficha oficial está en 02_TAREAS/NQP26-29.md (también Kit/02_TAREAS en Actualizacion_1.1). Se leyeron R54, plan maestro y contratos efectivos. productionSave/productionRows ya admiten varios productos y snapshots de macrofórmula, pero suman ingredientes y costos en registros comunes. confirmProduction genera entrada comercial y consumo macro: no puede reutilizarse como confirmación de jornada sin anticipar NQP30. NQP25 mantiene preparaciones por familia y grupos; NQP28 confirma cantidades reales e ISSUE/costos inmutables. No existe vínculo explícito de preparación a producto comercial.

## Propuesta mínima y riesgos
Añadir cabecera de planificación de jornada, líneas por producto y referencias de cantidades a preparaciones confirmadas. Este registro organiza la etapa previa al molino y reutiliza catálogo, macrofórmulas y confirmaciones existentes; no crea un segundo libro de consumo ni una segunda confirmación. Los registros antiguos de producción quedan intactos. Cada línea congela macrofórmula, precios estimados y microfórmula; consumos/costos micro se consultan por referencia y fracción exacta de la confirmación original. Merma y cierre de molino quedan explícitamente pendientes (null), sin importar valores ficticios. La cabecera deriva pendiente/parcial/núcleos vinculados; nunca significa cierre comercial.
Riesgos: doble atribución de preparación, familias incompatibles, cambio de fórmula, pérdida de respuesta y operaciones simultáneas. Mitigación: cantidades positivas centesimales, límites globales y por línea, referencias inmutables, transacción, revisión/CAS, replay por actor/payload, FK/CHECK/UNIQUE y triggers SQL. Esquema aditivo; no modificar 0000–0008. Pruebas con datos sintéticos. Rollback: detener aplicación y restaurar respaldo previo; no borrar historia ni revertir consumos empresariales.

## Decisiones expresas
El usuario autorizó varias jornadas independientes en una misma fecha; sin UNIQUE por fecha ni sede inventada. Autorizó distribuir cantidades explícitas de una preparación compartida entre productos, sin superar lo confirmado y conservando costo/consumo original. Un producto no fabricado se omite; no se exige completar artificialmente las tres líneas.

## Validación pendiente
Unidad, SQLite, HTTP real, concurrencia, verify, E2E, revisión independiente y ambas CI del SHA final. Máximo dos ciclos automáticos de corrección. No se han ejecutado todavía. Sin merge/deploy/datos reales/reservas.


## Resultado final: BLOQUEADO_CICLOS_AUTO

Implementación local parcial, no apta para publicación ni integración. Se utilizaron los dos ciclos automáticos permitidos y se detuvieron las correcciones al conocerse nuevos fallos de validación. No se inició otra tarea. Commit local WIP `3dd50844cf583bc956ef86852f7855ca2402c886`, rama `codex/nqp26-29-jornada`, worktree limpio. No se realizó push, no existe PR NQP29 publicado por esta ejecución y no se dispararon CI. No se fusionó, desplegó ni trabajó con datos empresariales reales.

### Implementado localmente
Cabecera y líneas de planificación; snapshots de macrofórmula, microfórmula y estimaciones por producto; referencias incrementales por cantidades a preparaciones confirmadas; costos y consumos atribuidos mediante fracciones exactas de las confirmaciones originales; límite global para impedir doble atribución. Fechas locales y varias jornadas por fecha autorizadas por el usuario. Familia compartida entre Nutrelin e Hi-Performance con reparto explícito autorizado. Estados derivados sin cierre comercial; merma, sacos reales y costo final pendientes. Migración aditiva 0009, sin cambios en 0000–0008. Pantalla y formularios en Producción/Jornadas, con filtros y acción primaria específicos añadidos al final.

### Probado y límites de la evidencia
- Primera suite específica: 7/8 aprobadas; falló el cambio de rol sin renovar sesión en la prueba HTTP. El primer ciclo corrigió esa preparación de prueba, imports de tipos/componentes y hallazgos iniciales de revisión.
- Reejecución específica: 8/8 aprobadas, incluyendo SQLite, HTTP real, reparto4+6, variantes10+10, rollback tardío, replay, concurrencia con dos conexiones, upgrade0008 y backup/restore con hashes históricos.
- Revisión independiente: siete pruebas propias y un E2E propio aprobados en revisión intermedia. Cuatro P2 iniciales corregidos: línea null, peso decimal truncado, imposibilidad de completar vínculo parcial y persistencia de fecha/estimaciones inválidas. Este dictamen NO certifica el árbol final ni sustituye la suite completa.
- Primer E2E propio falló al persistir de una vez la preparación original y una sustitución posterior: trigger histórico exigió fórmula activa. En el segundo ciclo se cambió exclusivamente la preparación sintética para ejecutar las operaciones en secuencia. Se usó Chrome instalado al no estar disponible Chromium empaquetado.
- E2E específico intermedio: 1/1 aprobado, creación tres productos, respuesta perdida/replay, vínculos10+10 y4+6, conservación de ISSUE y cuatro capturas1440/390 claro/oscuro inspeccionadas. Los ajustes posteriores del filtro y acción primaria NO cuentan con E2E final.
- Build intermedio aprobado. Comprobación TypeScript final `npm.cmd run check` aprobada. Lint parcial de los módulos corregidos aprobado tras detectar ternarios anidados y un import no usado. NO se acredita lint/formato/build/verify completos del SHA final.
- `npm.cmd run verify`: FALLIDO en test; 624 casos,611 aprobados,7fallidos,6TODO históricos, sin omisiones. Por detenerse en test no ejecutó los pasos posteriores de verify.
- Regresión UI focal final: 0/2 aprobadas por import CSS no resoluble. Sin corrección automática adicional al alcanzar el máximo de dos ciclos.
- `git diff --check` y revisión de archivos preparados: aprobados; sin bases, credenciales, imágenes ni artefactos locales en el commit.

### Siete fallos de verify pendientes
1. `tests/node-sqlite.test.mjs:75`:50tablas frente a47esperadas.
2. `tests/nominal-contexts.test.mjs:424`:32selectores frente a31esperados.
3. `tests/sqlite-administration.test.mjs:186`:51tablas frente a48esperadas.
4. `tests/sqlite-administration.test.mjs:211`:fixture histórico sin tabla production_journeys al cargar mediante el store actual.
5. `tests/table-sort-coverage.test.mjs:152` PRODUCCION-INSUMOS: arnés no resuelve ./journeys.css.
6. Mismo archivo, FORMULAS-CATALOGO-INGREDIENTES: módulo parcialmente cargado, SubtabContent antes de inicialización.
7. `tests/ui-regression.test.mjs:6`:misma importación CSS no soportada.

Estos fallos deben diagnosticarse y corregirse con autorización para continuar después del límite AUTO; no basta con cambiar conteos o desactivar pruebas sin cotejar sus contratos. El acta final independiente de estado bloqueado está en el ZIP de evidencias.

### Pendiente
Autorizar continuación fuera de los dos ciclos agotados; resolver los fallos; verificar regresiones, verify y E2E completos sobre código final; revisión independiente final funcional; push y PR borrador; ambas CI del SHA exacto. La revisión técnica humana y aprobación expresa para integrar NQP29 siguen siendo posteriores. No se solicita ni ejecuta integración con esta entrega.

### Entregables
Exactamente cuatro archivos oficiales prefijados NQP26-29_: este reporte y matriz en03_REPORTES, EVIDENCIAS.zip en04_EVIDENCIAS, ORDEN_CODEX.md en05_BITACORA. El material de trabajo interno tiene nombres distintos y está empaquetado como evidencia. No hay datos empresariales ni credenciales en el paquete.
