# NQP26-40 · Auditoría técnica integral y entrega local

**Fecha de trabajo** 24 de noviembre de 2026, America/Bogota  
**Base** `18bfba0068a9281c340e9e38949ec6b7e27b6437`  
**Candidato local** `569b7cfbe2ea3a306a01350083d860895f8c354c`  
**Dictamen** Candidato técnico validado para revisión humana.

Se contrastaron la ficha oficial, las dos fuentes de requisitos y los 85 controles del paquete recibido con el código y las pruebas. GitHub confirmó los PR #51 y #52 integrados en main, con SHA de integración `7cf56f4b36a6cc643a982f62bcea0c0958089353` y `18bfba0068a9281c340e9e38949ec6b7e27b6437`. El diagnóstico se guardó antes de editar. El checkout original quedó fuera de las modificaciones. [PR #51](https://github.com/VicWaltzO/NutrequinePro/pull/51) · [PR #52](https://github.com/VicWaltzO/NutrequinePro/pull/52)

[PR #53 en borrador](https://github.com/VicWaltzO/NutrequinePro/pull/53) · [CI push, success](https://github.com/VicWaltzO/NutrequinePro/actions/runs/45475955725) · [CI pull_request, success](https://github.com/VicWaltzO/NutrequinePro/actions/runs/45476028418) · [Revisión Codex GitHub, completed](https://github.com/VicWaltzO/NutrequinePro/pull/53#issuecomment-7142915907).

## Trazabilidad

La matriz contiene 211 filas con identificador, fuente, tareas, PR y SHA, rutas y funciones, pruebas, evidencias, estado y límites. Los merges y dependencias pueden rastrearse por primer padre. Los informes históricos se usan como antecedentes. Los resúmenes versionados de NQP26-15 y NQP26-16 cubren los dos reportes externos homónimos ausentes. La cronología acredita integración y fechas, con límites donde falta una autorización humana individual. [Matriz verificable](NQP26-40_MATRIZ.csv)

| Grupo | Verificado | Parcial | Excluido | No aplicable | Bloqueado |
| --- | ---: | ---: | ---: | ---: | ---: |
| Controles A40-001–085 | 73 | 12 | 0 | 0 | 0 |
| Criterios C01–C25 | 17 | 4 | 4 | 0 | 0 |
| Reglas R01–R54 | 38 | 6 | 6 | 4 | 0 |
| Tareas NQP26-00–40 | 34 | 7 | 0 | 0 | 0 |
| TODO históricos I14–I19 | 0 | 0 | 6 | 0 | 0 |

Un estado verificado requiere evidencia del alcance indicado. «Parcial» identifica el componente comprobado y el límite. «Excluido» conserva decisiones explícitas. Las seis filas I14–I19 permanecen como marcadores históricos. Las reservas parciales comerciales y la reposición por prioridad se ensayan solo en el prototipo aislado. La fecha editable y los pagos de una venta pendiente se verifican por separado. El aviso de ventas lee cobertura versionada, que no se genera en el flujo ordinario.

## Operaciones y riesgos

| Área | Contrato examinado | Límite relevante |
| --- | --- | --- |
| Ventas, clientes y cobros | Líneas compatibles, precio y fecha, sede opcional, pago, crédito, entrega, devolución, anulación y baja lógica, con evidencias SQLite y navegador | La entrega ordinaria descuenta explícitamente. No hay reposición ni reserva automática en producción. |
| Inventario y valoración | Sacos, BASE, frascos, cantidad y peso independientes, costo promedio, movimientos y snapshots | El producto de peso variable admite diferencias de gramos sin unidades vendibles. Salidas de costo sin correspondencia permanecen pendientes de valoración. |
| Producción y molino | Jornada por líneas, consumos congelados, sacos completos, merma estimada, servicio por tonelada ordenada, cobro real y conciliación | Costos informativos. Una guardia nueva cruza la auditoría del molino con la cantidad efectivamente persistida. |
| Microinsumos, compras y gastos | Catálogo 1–13 y 15–18, dos familias, sustituciones, asignación, confirmaciones a 0,01 g, corte de stock, compra y gasto único, rectificación | Solo datos y políticas sintéticas. La alerta preventiva es global y el detalle por orden se consulta en Preparaciones. |
| Balance y exportación | Ingresos, deuda, crédito, reversos, costos, gastos y exportación mensual con permisos | El sistema genera un resumen operativo. El cierre contable formal queda fuera del alcance. |
| Interfaz | Ordenamientos tipados, filtros y paginación, desplegables nominales, alertas y fórmulas históricas | Casos representativos de navegador más inventario estático. Sin certificación exhaustiva WCAG ni combinación visual de cada columna y rol. |

## Defectos reproducidos

| ID | Prioridad | Resultado de la corrección |
| --- | --- | --- |
| F40-01 | P1 | Snapshot y campos de auditoría comparten el estado financiero final de la rectificación de venta. |
| F40-02 | P1 | Se rechazan ajustes imposibles y salidas que dejan unidades con peso insuficiente. Los mensajes de faltante bruto se conservan. |
| F40-03 | P1 | Un reintento de USER_SAVE conserva un acceso iniciado después del comando y no registra otra revocación. |
| F40-04 | P1 | Una importación sintética que contradice la autorización de cierre se rechaza antes de escribir inventario. |

La revisión independiente sin historial de implementación reprodujo tres defectos. La auditoría principal reprodujo el fallo de reintento de `USER_SAVE`. El acta contiene 8 ensayos propios SQLite, 12 comprobaciones de regresión y un ensayo HTTP aprobados sobre las huellas de código registradas. El anexo `HALLAZGOS.md` conserva el alcance de cada corrección y las limitaciones de la validación transaccional entre las dos bases. Se mantuvieron migraciones históricas y lockfile. El único ajuste de referencia visual, modal:sale-detail, se justifica por el cambio de PAID a PARTIAL en el historial. Se conservan los otros 65 casos. Los dos DOM sintéticos y su comparación constan en el acta complementaria.

## Validación y persistencia

| Verificación | Resultado | Evidencia dentro del ZIP |
| --- | --- | --- |
| Node 24.18.0, npm 11.16.0 y npm ci | Instalación registrada, con avisos de dependencias | `01-npm-ci.log` |
| npm run verify | Aprobado. 777 aprobadas de 783, 0 fallidas, 6 TODO y 0 omitidas | `20-verify-exacto.log` |
| E2E después del build, Chrome local | Aprobado. 61 aprobadas de 61, 0 fallidas, 0 TODO y 0 omitidas | `21-e2e-exacto.log` |
| Tipos, lint, formato, build y distribución | Tres tipos, lint, formato, build y auditoría aprobados. La repetición integral se registra por separado. | `11-distribucion.log`, `13-tipos.log`–`16-formato.log` |
| Regresiones dirigidas finales | 5 aprobadas de 5, 0 fallidas, 0 TODO, 0 omitidas | `09-dirigidas-final.log`, acta independiente |
| Prueba del módulo empaquetado | Aprobado. 1 aprobadas de 1, 0 fallidas, 0 TODO y 0 omitidas | `07-paquete.log` |
| Permisos de servidor | 55 comandos, 55 ADMIN, 25 OPERATOR y 0 VIEWER. Denegación, CSRF, actor, rol e idempotencia trazados | `PERMISOS.csv`, `permissions-matrix.test.mjs` en el código |

El módulo sirvió HTML, recursos y PDF. Dos entregas simultáneas recibieron HTTP 200 y 422 al competir por stock para una. El reintento de un gasto no duplicó escrituras. Se alternó el directorio de código conservando ambos almacenes SQLite. La restauración reprodujo el estado en una ruta nueva con acceso vinculado, integridad y claves foráneas verificadas.

Las migraciones, bloqueos, verificación FK, respaldo y restauración se ensayaron con SQLite sintético. El arranque requiere archivos preparados y se niega a crear una base operativa o credenciales. La copia física de autenticación debe ser consistente con la ruta canónica de negocio. La recuperación completa de cuentas reales permanece fuera del ensayo.

La validación se repitió con registros persistentes tras reanudarse el entorno. El ZIP conserva los primeros fallos recuperados y los resultados de las nuevas ejecuciones.

## Entrega

El ZIP contiene código fuente reconstruible a partir de Git, lockfile, manifiestos, guía, fuentes de requisitos, logs y acta. Su inventario verifica CRC y SHA-256. Excluye bases, credenciales, configuraciones privadas, capturas y dependencias instaladas. El módulo ejecutable se genera en el destino mediante `npm run package:module`. Las instrucciones para instalación, actualización, respaldo, restauración, contingencia y rollback están en `auditoria/GUIA_TRANSFERENCIA.md` y la guía versionada del ZIP fuente. [Evidencias y transferencia](../04_EVIDENCIAS/NQP26-40_EVIDENCIAS.zip) · [Bitácora](../05_BITACORA/NQP26-40_ORDEN_CODEX.md)

**SHA-256 del ZIP de evidencias** `b73bf56021179ec561b91f60c6d5be025dbd4863657cbde9614cfce0b6e1ee11`  
**SHA-256 del ZIP fuente** `938507b631b36842ad9b45de26c67c96fc54d756270d96da0623a119f6cc1b0d`

La aprobación técnica posterior de ChatGPT y la autorización humana expresa siguen pendientes. No se fusionó ni desplegó código y no se usaron datos empresariales reales.
