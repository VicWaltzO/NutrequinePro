# NQP26-41 — Reconciliación de aceptación y revisión

## Matriz

`NQP26-41_MATRIZ.csv` conserva los IDs A01–A24, sus criterios y los estados
previos. Las columnas agregadas registran el resultado de esta revisión y la
correspondencia entre controles complementarios y criterios de la matriz; los
controles nuevos no reemplazan los originales.

### Dependencias empresariales

- **Pendientes de una fuente empresarial autorizada:** A01 (diagnóstico de una
  instalación concreta), A03 (cotejo individual de Rosado), A04 (cotejo
  individual de Verde/Amarillo) y A05 (cotejo del ingrediente compartido,
  incluida la corrección solicitada de Lipidol Prime a 150 g).
- **Dependiente de esos cotejos:** A22 exige mantener la separación entre
  evidencia sintética y validación empresarial. Su control técnico está
  aprobado; la parte de validación real sigue pendiente hasta resolver
  A01/A03/A04/A05.
- **Controles técnicos independientes:** los demás A01–A24 conservan sus
  verificaciones de contrato, permisos, persistencia, privacidad, UI y
  empaquetado con fixtures sintéticos. Esas pruebas no confirman nombres,
  alias, IDs ni dosis empresariales del catálogo real.

La matriz CSV usa nueve columnas. A17 está corregido para mantener su control,
criterio, evidencia y estados en los campos correspondientes.

### H05 — corte de autoridad

La prueba dirigida reproduce la variación JSON/SQLite antes del cambio: con
fuente `LEGACY`, un evento SQLite y una política JSON discrepante, el proveedor
de políticas no entrega autorización operativa; crear, asignar y confirmar
quedan bloqueados. Tras el corte a `SQLITE`, la adopción no se vuelve a invocar,
versiones posteriores se autorizan desde SQLite, cambios JSON no alteran las
políticas devueltas y una revocación permanece efectiva. Los diagnósticos
ignoran JSON heredado después del corte. `CONFLICT` devuelve cero políticas y
no reporta `READY`. Las pruebas existentes cubren que las políticas privadas
de sustitución siguen independientes.

| Control | Requisito reconciliado                                            | Funciones / prueba concreta                                                                                                                               | Estado final                                       |
| ------- | ----------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------- |
| A01     | Diagnóstico de instalación real autorizado                        | Se buscaron fuentes en las carpetas documentales autorizadas del proyecto; no se localizó el paquete privado ni una ruta de instalación                   | Pendiente, sin acceso a datos reales               |
| A02     | IDs operativos, reserva de ID14 e identidades                     | `validateMicroPackage`; `tests/micro-formulas.test.mjs` — synthetic import                                                                                | Aprobado con fixture sintético                     |
| A03–A05 | Comparación privada de composición y dosis compartida             | Comparador de aceptación empresarial aún requiere fuente real; no inferir por total                                                                       | Pendientes                                         |
| A06     | Preview, paquete estricto y conflictos                            | `validateMicroPackage`, `previewMicroPackage`; mismo archivo — synthetic import, atomicidad SQLite                                                        | Aprobado sintético                                 |
| A07     | ADMIN, sesión/CSRF y borrador separado                            | `application.mts` endpoints ADMIN; `tests/local-e2e/micro-configuration-import.test.mjs`                                                                  | Aprobado en E2E dirigido                           |
| A08     | Atomicidad ante error tardío y CAS                                | `writePlan`, `persistState`; tests `import commits atomically` y `failed late SQL statement`                                                              | Aprobado                                           |
| A09     | Replay de paquete e identidad idempotente                         | `importMicroPackage`; synthetic import y SQLite idempotency                                                                                               | Aprobado                                           |
| A10     | Autorización/revocación append-only y versión no heredada         | `decideMicroAuthorization`, `authorizedDatabasePolicies`; `tests/micro-confirmations.test.mjs` — revocation; `tests/micro-formulas.test.mjs` — auth races | Aprobado                                           |
| A11     | Migración aditiva e integridad                                    | `drizzle/0013_micro_configuration_import.sql`; migración/foreign key/integrity en `micro-formulas.test.mjs`                                               | Aprobado                                           |
| A12     | Historia productiva, asignaciones y snapshots                     | Importación solo inserta catálogo/formulas/recibo; synthetic import compara tablas operativas                                                             | Aprobado en sintético                              |
| A13     | Sin stock, compra, costo ni producción ficticios                  | `importMicroPackage`; asserts de `microOpenings`, ledger, receipts, purchases, costos y producciones                                                      | Aprobado en sintético                              |
| A14     | Diagnóstico de catálogo, fórmula, autorización e ingredientes     | `familyDiagnostics`; proyección sanitizada en `micro-formulas.test.mjs`; UI guía en E2E                                                                   | Aprobado                                           |
| A15     | Mínimo preventivo separado de suficiencia por orden               | `microAlerts`, `evaluatePreparation`; tests de preparaciones y alertas                                                                                    | Aprobado                                           |
| A16     | Reuso de fórmulas y separación de inventario                      | `ProductionsView`, `MicroInventory`; E2E importa borrador y abre Producción → Fórmulas                                                                    | Aprobado                                           |
| A17     | Privacidad, rollback y verificación                               | pruebas de rollback, distribución y paquete; ninguna carga empresarial                                                                                    | Aprobado para artefactos sintéticos                |
| A18     | Transición JSON–SQLite inequívoca                                 | `decideMicroAuthorization`, `adoptLegacyAuthorizations`, `authorizedDatabasePolicies`; corte y conflicto en `micro-formulas.test.mjs`                     | Aprobado sintético; sin sincronización al arrancar |
| A19     | JSON de entrada no persistido, esquema y límites                  | `validateMicroPackage`, límite API/UI; E2E preview e importación                                                                                          | Aprobado                                           |
| A20     | Dosis futuras no fijadas por perfil inicial; identidad de paquete | Validación de perfil opcional y dosis alterada en prueba synthetic import; recibo por `package_id` y hash                                                 | Aprobado                                           |
| A21     | Asistente accesible con tareas identificadas y CTA                | `MicroConfigurationGuide`, siempre accesible a ADMIN en dashboard; E2E consulta los pasos después de importar                                             | Aprobado tras corrección                           |
| A22     | Separar resultado sintético de cotejo empresarial                 | Reporte y plantilla declaran explícitamente datos ficticios; A01/A03–A05 pendientes                                                                       | Pendiente parte empresarial; reporte corregido     |
| A23     | Respuesta sanitizada y auditoría minimizada                       | `familyDiagnostics`, payload de auditoría; test de diagnóstico sin dosis ni nombres                                                                       | Aprobado sintético                                 |
| A24     | Distribución y empaquetado                                        | `check:distribution`, `package:module`; resultados heredados solo aplican al SHA registrado en entregables previos                                        | Reejecutar para este SHA                           |

## Hallazgos complementarios H01–H03

| Hallazgo                                      | Alineación con requisitos originales                                                             | Corrección/evidencia                                                                                                                                                                                                        |
| --------------------------------------------- | ------------------------------------------------------------------------------------------------ | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| H01 Trazabilidad                              | A01–A24 se conservan; A19–A24 se tratan como extensiones con mapeo explícito, no como sustitutos | Esta tabla y `NQP26-41_MATRIZ.csv`; nuevas pruebas de futuro, paquetes duplicados y transición                                                                                                                              |
| Formulación futura                            | A20                                                                                              | Perfil inicial opcional; prueba modifica dosis manteniendo total y valida sin perfil                                                                                                                                        |
| Fuente inequívoca tras transición             | A18/A10                                                                                          | Corte requiere autorización vigente de fórmula activa en ambas familias; decisiones de versiones históricas no cuentan                                                                                                      |
| Composiciones idénticas en paquetes distintos | A06/A09/A20                                                                                      | `previewMicroPackage` devuelve `DUPLICATE_COMPOSITION_OTHER_PACKAGE`; replay del mismo hash se conserva                                                                                                                     |
| H02 Revocación y concurrencia                 | A10/A12/A18                                                                                      | Una versión posterior conserva permiso histórico hasta revocación expresa; revocar bloquea avance pendiente/asignado sin mutar historia confirmada; carreras SQLite authorize/revoke y confirm/revoke tienen un ganador CAS |
| Nueva publicación                             | A10/A20                                                                                          | La autorización referencia `formula_id` y `composition_hash`; `microFormulaActivate` crea identidad/versiones append-only y no escribe autorización                                                                         |
| Reintentos                                    | A09/A10                                                                                          | Replay por request_id y actor en `application-store.mjs`; replay no vuelve a ejecutar evento. Revisión vencida rechaza antes de persistencia                                                                                |
| H03 Configuración guiada                      | A14/A16/A21                                                                                      | `AdminWorkspace` mantiene la guía ADMIN disponible aunque catálogo tenga 17 filas; estado por familia incluye catálogo, fórmula, borrador, autorización y conflicto con CTA directa                                         |
| Recetas frente a existencias                  | A13/A16                                                                                          | CTA de catálogo va a Inventario → Microinsumos; fórmulas van a Producción → Fórmulas; ningún paso de guía crea stock                                                                                                        |

## Revocación y concurrencia: alcance observado

La revocación es una decisión para operaciones nuevas. Una preparación pendiente
o asignada conserva sus filas y compromiso, pero `MICRO_PREPARATION_CONFIRM` y
las operaciones que crean compromisos requieren una autorización efectiva y
fallan tras la revocación. Una confirmación ya persistida, sus ISSUE, ledger y
costos permanecen byte por byte iguales al aplicar el evento. Reautorizar exige
otra decisión ADMIN sobre la fórmula activa y su composición actual.

Los comandos de autorización, revocación y publicación incluyen revisión
esperada. `writePlan` inserta el guard de revisión dentro del batch SQLite; dos
decisiones concurrentes desde el mismo snapshot no pueden confirmarse ambas. La
prueba de dos conexiones ejecuta carreras reales de autorización, revocación y
confirmación, verifica un ganador por carrera y permite reintentar la operación
perdedora con la nueva revisión. Esto verifica el CAS de SQLite y el reintento
explícito; no simula el bloqueo distribuido de una instalación multi-host.

Al completar el corte explícito a SQLite se registran como eventos auditados
las políticas heredadas exactas aún vigentes. Una decisión SQLite previa que
revoque la misma composición bloquea el corte en vez de reactivarla. El endpoint
operativo y el contexto de comandos no usan políticas JSON después del corte ni
durante `CONFLICT`.

## Revisión independiente

Un revisor independiente del implementador examinó el diff completo de
NQP26-41 respecto de su padre, las órdenes y matriz disponibles, migración 0013,
permisos HTTP, escritura CAS, idempotencia, revocaciones, preservación histórica,
privacidad, UI y pruebas. El resultado, hallazgos y límites se incluyen en
`NQP26-41_REVISION_INDEPENDIENTE.md`. Las composiciones reales siguen fuera del
alcance revisable al no haberse proporcionado el paquete privado.
