# Dictamen final vigente — NQP26-14

**Sin P0–P2 identificados abiertos. CI final confirmado: ambos checks verify completed/success para SHA 87045d8be85dce589f160de6235e326619fc0979.** Los dos hallazgos anteriores de cobertura quedaron corregidos y cerrados; las pasadas provisionales que siguen se conservan como historial, no como estado actual.

Evidencia propia: pruebas unitarias/SSR 69/69 aprobadas tras las correcciones; última prueba dirigida del comparador y Select 4/4 aprobadas; cotejo golden reproducido de 66 escenarios con 20 hashes modificados y ambas fuentes/golden consistentes. Evidencia ajena revisada: log Chrome dirigido 07, 2/2 aprobadas. No se atribuye esa ejecución Chrome a este revisor.

Actualización vigente del caso corporativo: se verificó en e2e-full-03.log el caso corporativo aprobado (ok 3, 33,40 s) y corporate-diagnostic-02.log 1/1 aprobado. Se cierra la ejecución de ese caso con las precondiciones definitivas. La causa histórica del fallo full02 sigue sin prueba concluyente. Actualización final local: se leyó el resumen TAP completo de full03: 38/38 aprobadas, 0 fallos/skip/cancel/TODO, 1152896,5801 ms, 38 pruebas totales (23 casos de primer nivel). Es ejecución del coordinador inspeccionada por este revisor. CI remoto final confirmado independientemente: ambos checks verify completed/success para SHA 87045d8be85dce589f160de6235e326619fc0979. Esta actualización prevalece sobre los estados pendientes históricos inferiores.

Historial del incidente E2E corporativo: el coordinador informa fallo de corporate-interface en full02 y diagnóstico aislado aprobado. Full02 terminó 37/38: único fallo al esperar sidebar inert después del gesto CDP. La causa histórica no está probada; no se declara full02 verde ni este incidente cerrado. La corrección revisada agrega precondiciones de foco, transform none y hit-test antes del mismo gesto y conserva la aserción; su ejecución final sigue pendiente. Se inspeccionó la prueba sin ejecutar tests concurrentes; se espera el detalle final para contrastar hipótesis de sincronización. Verify03 completo aprobado corresponde al coordinador y su log, no a ejecución de este revisor.

Seguimiento de E2E completo: se revisó una corrección exclusivamente del fixture customer-navigation. La fecha fija 2026-11-01 podía incluir rectificaciones con created_at del reloj servidor; el nuevo corte toma el día posterior a todas las fuentes de actividad, con conversión a la zona horaria empresarial igual al consumidor. El diff final incluye venta/anulación, cobro, devolución, rectificación y reversión; conserva aserciones y no modifica runtime. Diagnostic02 aprobó una versión anterior de la cota (según coordinador); no se atribuye ese resultado a esta versión refinada, pendiente de full02 final. Sin defecto funcional nuevo identificado.

Verify completo final, E2E completo, CI, commit y sincronización corresponden al coordinador y sus evidencias específicas. Este dictamen no afirma revisión formal GitHub ni despliegue. Permanecen los límites documentados de SSR, barrido AST y alcance visual/accesibilidad básica. No hay cambios funcionales adicionales en este cierre documental.

---
> Historial cronológico: los estados provisionales pendientes o abiertos que siguen describen el estado en ese momento. Fueron superados por los cierres posteriores de full03 y CI final; prevalece el dictamen final vigente del inicio y la confirmación final de CI.

# NQP26-14 — Revisión independiente

Fecha: 2026-11-01. Primera pasada (estado en ese momento): pendiente segunda pasada de pruebas.

## Alcance y método

Revisión independiente del diff frente a `46bf47e92c9d89539073b5112b0bb0acc4817432` en el worktree `C:\Users\vicve\.codex\worktrees\nqp26-14-orden-az\Nutrequine Pro`, sin historial de implementación. Fuentes: contrato funcional y matriz oficial de 64 selectores en `NQP26-14_FUENTES`. Inspección de archivos efectivos, incluida utilidad nueva no versionada y su declaración TypeScript. No se editó código ni se reconstruyó dist-node.

## Resultado provisional

No se identificaron defectos funcionales P0–P2 concretos en la implementación inspeccionada. Esto no constituye aprobación de cierre ni acredita ejecución de los 64 contextos.

- La utilidad `app/shared/lib/nominal-order.mjs` usa el Collator contractual, ordena una proyección nueva y devuelve los objetos originales. Resuelve empates por etiqueta normalizada, ID y posición fuente. No muta colecciones del dominio.
- `app/shared/ui/Select.tsx` conserva `preserve` por defecto, traduce strings mediante `label()` tanto al comparar como al renderizar y mantiene placeholder fuera del arreglo ordenado. Las llamadas nominales corresponden a los consumidores de la matriz; los consumidores semánticos mantienen su orden recibido.
- `PaymentFields` y `CostRows` fijan OTHER al final. CompanyFields no incorpora OTHER. Los valores siguen siendo IDs/códigos.
- `SaleForm` ordena clientes; `saleSiteContext` ordena sedes antes de filtrar en vinculadas/otras, conservando el orden de los grupos y la principal obtenida por vínculo. No cambia lógica de ONE_TIME/LINK ni envío.
- `CustomerSiteFields` ordena únicamente opciones de principal y la proyección filtrada de checks. `new_sites` y `new:index` se construyen antes de ordenar; principal deriva de fuente sin ordenar. El sufijo nueva no entra en comparación.
- `FormulaForm` conserva el producto inicial y nuevo ingrediente desde las colecciones fuente. Solo cambia el orden visual; dosis y filas no se ordenan. Añade un nombre accesible por fila, permitido por contrato pero aún pendiente de prueba.
- Los 21 contextos excluidos no incorporan un orden nominal nuevo. Mes permanece input month; roles/estados/condiciones/políticas conservan su secuencia mediante el default preserve.

## Verificaciones ejecutadas y límites

- Inspección del diff y fuentes: realizada.
- `git diff --check`: sin errores de whitespace observados; Git emitió advertencias de normalización CRLF.
- `npm.cmd run check`: NO aprobado. Falló antes de comprobar tipos porque tsc no está disponible en este worktree. No se instalaron dependencias.
- No se ejecutaron build, verify, E2E ni pruebas de servidor en esta primera pasada. No había pruebas NQP26-14 presentes al inspeccionar.
- Pendiente verificar contenido y resultados reales de pruebas unitarias/integración/E2E: 43 contextos objetivo y 21 excepciones, actualización de catálogos, traducciones, defaults, new:index, payload del servidor, ausencia de comandos al ordenar, teclado/foco, roles, temas y viewports. La revisión estática no demuestra esos resultados.

## Estado

REVISIÓN ABIERTA (estado en ese momento): pendiente segunda pasada al publicarse las pruebas. No se emite aprobación de cierre, CI ni sincronización.

## Segunda pasada — pruebas efectivas (2026-11-01)

Se inspeccionaron tests/nominal-order.test.mjs, tests/nominal-contexts.test.mjs y tests/local-e2e/nominal-order.test.mjs. Dependencias ya disponibles según coordinación. La primera limitación de tsc describe el intento inicial, no el entorno posterior.

### Hallazgos priorizados

**P2 — Cobertura de 64 contextos sobredeclarada por el mapeo SSR.** En tests/nominal-contexts.test.mjs:157, SEL13-003/004 (Cliente/Sede de collections) se ejecutan con view sales. Deben incluirse 3/4 en collections. La prueba actual no detectaría una exclusión accidental de esos filtros en collections. Los contextos repetidos también se prueban como componente aislado con props idénticas: SaleLineEditor (171) para nueva/draft/correct; CustomerSiteFields para alta/edición/detail; CostRows (195) para producción/reapertura/conciliación. Acreditan el consumidor y su orden, pero no que cada contenedor lo monte con los catálogos/estado debidos. Propuesta: corregir view y añadir escenarios de contenedor representativos por flujo, conservando SSR como prueba de presentación y sin declararlo evidencia de interacción.

**P2 — Faltan escenarios obligatorios de aceptación interactiva en la prueba nueva.** tests/local-e2e/nominal-order.test.mjs inicia solo admin.local. No ejerce OPERATOR/VIEWER. En 217–219 captura el producto de fórmula existente, pero nunca cambia producto para verificar recarga de filas/dosis/defaults. Entrega solo se cambia a future y pago/roles no se ejercen como interacciones negativas. Propuesta: añadir cambio entre dos fórmulas con ingredientes y dosis distintos; ejercitar lectores por rol permitido y controles semánticos afectados o enlazar pruebas existentes concretas que realmente cubran estos requisitos. El recorrido de temas/viewports 121+ verifica foco y ausencia de overflow de la sede, no validación visual de todos los formularios.

### Valor de las pruebas inspeccionadas

Las unitarias comprueban copia, natural numérico, normalización/empates, traducción, OTHER, placeholders y selección persistente. SSR comprueba orden renderizado, grupos, excepciones y snapshot del dominio durante render; hooks inertes y transformaciones solo en memoria están declarados. El barrido AST controla total y archivos de select/select compartido; no detecta deriva de listas de checkbox ni identidad de declaraciones dentro de un archivo si el total queda igual.

La prueba Chrome comprueba identidad de payload emitido y estado de respuesta servidor para venta/cliente/fórmula, creación rápida, principal new:index con eliminación, igualdad de estado tras refresco y ausencia de mutación de estado al abrir/elegir. No fue ejecutada por este revisor para evitar interferir con la ejecución dirigida del coordinador. No se atribuye aquí resultado a su ejecución.

Se leyó golden-delta.json: registra 66 escenarios y 20 hashes afectados y declara igualdad canónica salvo permutación de opciones/aria-label. Ese JSON resumido por sí solo no permite reproducir el cotejo HTML; esta revisión no afirma haberlo reejecutado ni aprueba los hashes por ese archivo únicamente.

### Ejecución independiente

`node --test tests/nominal-order.test.mjs tests/nominal-contexts.test.mjs`: 69 pruebas, 69 aprobadas, 0 fallos; duración 52,14 s. Log guardado en `04_EVIDENCIAS/NQP26-14/revision-independiente-unit-ssr.log`. Este resultado valida las aserciones existentes y no elimina los huecos de cobertura descritos. No se ejecutó build ni E2E por este revisor. Estado final de segunda pasada (estado en ese momento): ABIERTA con dos P2 de pruebas/aceptación, sin defecto funcional concreto identificado en el código de ordenamiento.

## Tercera pasada — correcciones de cobertura

Inspección de la versión posterior: SEL13-003/004 ya usan collections. SEL13-020–022 se montan mediante SaleForm nueva/draft/correct; SEL13-025–028 mediante SimpleForm; SEL13-029/030 mediante CustomerDetail→CustomerSites; SEL13-038–043 mediante ProductionForm/ReconcileForm. Se conserva snapshot del dominio. Las secciones se preparan mediante transformaciones de estado inicial en memoria, por lo que siguen siendo pruebas de render contextual, sin afirmar interacción real. El primer P2 queda corregido en contenido, pendiente resultado (estado en ese momento) de repetición independiente.

La prueba Chrome añade cambio de producto de fórmula con comparación de IDs de ingredientes y dosis. Añade ADMIN/OPERATOR/VIEWER y comprobaciones nominales y negativas de estados, entrega, condición, OTHER, producción, inventario, BOTTLE/políticas y roles. El segundo P2 queda corregido en contenido. Su cierre de ejecución depende del resultado dirigido final del coordinador, que este revisor no sustituye con una ejecución paralela. Mantener los fallos previos de fixture y el log exitoso final para trazabilidad. No se hallaron nuevos defectos funcionales concretos en estas correcciones.

Repetición independiente posterior a las correcciones: 69/69 aprobadas, 0 fallos, duración 66,74 s; log `04_EVIDENCIAS/NQP26-14/revision-independiente-unit-ssr-02.log`. Primer P2 CERRADO. Se inspeccionó además el log Chrome dirigido 04: falla al esperar Método de pago con CASH y monto cero; el control solo se monta con paid>0, condición explícita del contrato. Requiere corregir preparación de fixture y repetir; no se interpreta como defecto de runtime. Segundo P2 corregido en contenido pero pendiente resultado (estado en ese momento) exitoso de la ejecución interactiva.

## Cierre de hallazgos de revisión

Se revisó el contenido final de la prueba Chrome: preparación paid>0 para CASH; permisos de ajuste solo ADMIN; nombre real Agregar usuario; selección de producto fabricable con isNucleusProduct; espera del cierre del modal tras FORMULA_SAVE sin doble click. No se modificó lógica de aplicación para acomodar fixtures. Se leyó el log completo `04_EVIDENCIAS/NQP26-14/e2e-targeted-07.log`: TAP 2/2 aprobadas, 0 fallos, duración 95,02 s (primera 40,03 s; roles 51,69 s). Es ejecución del coordinador, inspeccionada por este revisor, no ejecución propia. Segundo P2 CERRADO. Los logs previos fallidos se conservan y no se presentan como aprobados.

Se leyó `NQP26-14_VALIDACION_VISUAL.md`: limita explícitamente la inspección a cuatro capturas del formulario de venta 1440/390 claro/oscuro; aclara popup nativo no visible, controles bajo pliegue, procedencia de capturas de intento previo y ausencia de auditoría WCAG completa. Este revisor revisó el informe, no reclama haber inspeccionado personalmente esas cuatro imágenes.

Resultado final de esta revisión de código y pruebas: **sin P0–P2 abiertos identificados**. Se cierran los dos hallazgos anteriores por corrección efectiva y evidencias descritas. Esto no equivale a revisión formal de GitHub ni acredita por sí solo verify completo, E2E completo, CI de SHA final, push o despliegue; esos cierres corresponden al coordinador y sus logs específicos. Se mantienen los límites de SSR y barrido AST documentados. No se editaron código ni snapshots por este revisor; solo este informe y sus logs de ejecución independiente.

## Reproducción independiente del cotejo golden

Se leyó y ejecutó `05_BITACORA/NQP26-14_VERIFICAR_GOLDEN.mjs` desde worktree/app. Salida exitosa (código 0), 66 escenarios y 20 hashes cambiados: HTML canónico base/current idéntico salvo permutación contigua de opciones y aria-label Insumo N. Además el script compara ambos conjuntos golden con los snapshots de sus respectivas fuentes, y esas aserciones pasaron. Evidencias: `04_EVIDENCIAS/NQP26-14/golden-proof.json` y `revision-independiente-golden.log`. No escribe fuentes ni reconstruye dist. Se supera así el límite anterior de haber leído solamente el resumen golden-delta.json.

El canonicalizador aplica también la normalización histórica tableHeaders del harness; el diff de implementación revisado no modifica Table ni encabezados. La validación golden sigue siendo de SSR, no de píxeles o interacción. Observación de mantenimiento del script externo: tras incorporar archivos nuevos a Git, su git diff base incluirá agregados y git show base:ruta nueva fallaría; conviene filtrar archivos inexistentes en base antes de reutilizarlo post-commit. Esto no invalida la ejecución actual ni abre defecto de la aplicación.

## Última pasada — refactor mínimo del comparador

Se inspeccionó `shared/lib/nominal-order.mjs`: compareExact sustituye el ternario anidado por retorno temprano de igualdad seguido de comparación menor que. Para los strings del contrato de texto e ID, el resultado sigue siendo -1/0/1 con la misma relación de orden. No altera Collator, normalización, proyecciones, fixedLast ni desempates. Ejecución independiente `node --test tests/nominal-order.test.mjs`: 4/4 aprobadas, 0 fallos, 2,16 s. No aparecen hallazgos nuevos. La verificación completa final sigue correspondiendo a su ejecución posterior y no se deduce de esta prueba dirigida.

Se confirma además que el script golden documental fue ajustado con --diff-filter=M para excluir fuentes añadidas al buscar su versión base; resuelve la observación de mantenimiento anterior. No se reejecutó el cotejo completo después de ese filtro porque no cambia la comparación de las fuentes modificadas ya validada.


## Revisión adicional — fixture temporal de customer-navigation

Se inspeccionó el diff de `tests/local-e2e/customer-navigation.test.mjs`: sustituye las dos fechas Desde fijas por el día posterior al máximo de fechas del fixture; conserva todas las aserciones y no altera runtime. Se leyó diagnostic-01: reproduce el fallo en la aserción de periodo vacío. El cálculo evita que 2026-11-01 termine coincidiendo con eventos del reloj servidor.

Precisión de causa y alcance: CustomerDetail construye actividad desde ventas, cobros, reversiones, devoluciones, anulaciones y corrections.created_at; no presenta state.audit directamente. Audit proporciona una cota correlacionada con las operaciones sintéticas actuales. Se recomendó al coordinador incluir explícitamente cancelled_at, paymentReversals.date y corrections.created_at y convertir timestamps usando config.timezone como el consumidor, para hacer el fixture independiente de esa correlación. No se ejecutó build ni E2E concurrente por este revisor; diagnostic-02 y validación final permanecen a cargo del coordinador. Esta inspección no afirma el resultado de esas ejecuciones.



## Revisión del ajuste de precondición del gesto corporativo

Se cotejó el log full02 y el diff de corporate-interface: el panel seguía visible y sin inert tras el gesto CDP. El cambio espera foco en Cerrar navegación, transform computado none y que elementFromPoint(240,105) pertenezca a primary-navigation antes de enviar exactamente el mismo touchStart/touchMove/touchEnd y exigir inert. No aumenta timeouts ni modifica Sidebar/CSS/runtime.

En Sidebar, los listeners pointer se registran antes del requestAnimationFrame que da foco a Cerrar navegación; el foco esperado acredita esa preparación en la ejecución nueva. Transform e hit-test acreditan la geometría actual. La carrera de precondición es consistente con el código, pero no existe medición histórica del punto ni listeners durante el fallo original; no se afirma causa demostrada. No se ejecutaron pruebas concurrentes por este revisor. Diagnóstico corregido y conjunto final permanecen pendientes (estado en ese momento) de evidencia del coordinador; no se cierra incidente (estado en ese momento) ni se afirma full02 verde. Sin nuevos defectos concretos de implementación identificados.


## Validación del caso corporativo corregido

Se inspeccionaron logs del coordinador: corporate-diagnostic-02 1/1, 0 fallos, y caso corporativo en e2e-full-03 ok 3, 33404,2023 ms. La ejecución del caso queda validada sin afirmar medición histórica de la carrera. Estado en ese momento: la suite integral aún no tenía resumen final en esta pasada. No se ejecutaron tests concurrentes por este revisor ni se atribuye ejecución ajena como propia.



## Cierre local final y CI remoto

Full03 completo inspeccionado: 38/38, cero fallos, cancelaciones, skips y TODO. El coordinador informa verify04 exit0 (502 pruebas, 496 PASS, 6 TODO), commit 87045d8be85dce589f160de6235e326619fc0979, tree 8617eeed57b4c893305862c0207fd6326ab5d90c, 23 archivos modificados y sincronización remota. La ejecución y operaciones Git corresponden al coordinador. PR 26 permanece draft sin merge. Consulta remota independiente con read_pull_request_check_diagnostics confirma headRevision exacto 87045d8be85dce589f160de6235e326619fc0979 y dos checks verify en curso; su resultado quedaba pendiente hasta consulta final (estado en ese momento; superado por confirmación final de CI abajo).



## Confirmación independiente final de CI

Consulta remota de solo lectura con read_pull_request_check_diagnostics, manteniendo headRevision 87045d8be85dce589f160de6235e326619fc0979: ambos checks verify completed/success, runs 41303172389 y 41303132796, jobs 124838156512 y 124838036977. Se inspeccionaron las anotaciones de ambos: warning por checkout/setup-node v4 cuyo Node20 se fuerza a Node24 y notice de migración ubuntu-latest26; no son fallos de check. Metadatos y resultado guardados en 04_EVIDENCIAS/NQP26-14/NQP26-14_CI_REVISION_INDEPENDIENTE.json. Se confirma resultado remoto del SHA exacto, sin aprobar formalmente PR, rerun, ready, merge ni despliegue.


