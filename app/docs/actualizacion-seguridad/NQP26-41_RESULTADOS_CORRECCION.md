# NQP26-41 — Resultados de correcciones localizadas

Fecha de verificación: 7 de diciembre de 2026. Rama:
`codex/nqp26-41-importacion-autorizada`.

## Pruebas y verificaciones

| Verificación                       | Resultado                                                                                                              |
| ---------------------------------- | ---------------------------------------------------------------------------------------------------------------------- |
| Suite `npm test`                   | 794 pruebas; 788 aprobadas, 0 fallidas, 6 TODO históricos, 0 omitidas; 572.533 s; código 0                             |
| TypeScript general, Node y cliente | Aprobados por `npm run verify`                                                                                         |
| ESLint                             | Aprobado por `npm run verify`, cero advertencias                                                                       |
| Prettier                           | `npm run format:check` aprobado, código 0                                                                              |
| Build                              | Aprobado; 1.958 módulos de cliente y 69 paquetes runtime Node; código 0                                                |
| Auditoría de distribución          | Aprobada: 2.129 archivos, 69 paquetes runtime, 0 privados, 0 retirados; código 0                                       |
| E2E completo `npm run test:e2e`    | 62 aprobados, 0 fallidos, 0 omitidos; 966.342 s; código 0                                                              |
| E2E NQP26-41                       | Aprobado; guía, preview, borrador, navegación y autorización explícita; 10.226 s                                       |
| H05 dirigido                       | Pasó: corte una vez, nuevas versiones desde SQLite, cambios JSON sin efecto, revocación estable y diagnósticos limpios |
| H05 discrepancia pre-corte         | Pasó: creación, asignación y confirmación bloqueadas cuando JSON y SQLite discrepan                                    |
| Sustituciones                      | Pasó: las políticas privadas conservan su comportamiento independiente después del corte                               |
| Plantilla sintética                | Validada por `validateMicroPackage`: esquema 1, 17 IDs, dos familias y totales sintéticos de 17 g                      |

El agregador `npm run verify` pasó la suite, los tres chequeos TypeScript y
ESLint, y se detuvo inicialmente en formato por un documento de revisión
independiente existente. Se aplicó Prettier y `format:check`, build y auditoría
de distribución pasaron por separado. La E2E completa pasó después del build.
No hubo salida parcial declarada como aprobada.

## Búsqueda de la fuente empresarial NQP26-20

La búsqueda se limitó a la documentación autorizada del proyecto:
`01_ESPECIFICACIONES/NQP26`, `03_REPORTES/NQP26`, `04_EVIDENCIAS/NQP26`,
`05_BITACORA/NQP26`, `07_ARCHIVO_HISTORICO/NQP26`, `09_ENTREGAS/NQP26` y
`app/docs/actualizacion-seguridad`. El reporte histórico de NQP26-20 afirma que
se cotejaron CSV/JSON y cita un ZIP de evidencias, pero esos documentos y
`03_REPORTES/NQP26/NQP26-20_EVIDENCIAS.zip` no están presentes en las
ubicaciones revisadas. El ZIP de tareas de NQP26-41 contiene la orden NQP26-20,
no sus fuentes digitalizadas.

No se encontró una procedencia ni ubicación privada verificable para el
catálogo y las composiciones. Por ello no se pueden confirmar nombres
comerciales, alias, IDs, dosis, versiones ni la corrección de Lipidol Prime a
150 gramos. A01, A03, A04 y A05 permanecen pendientes hasta que la fuente
autorizada vuelva a estar disponible dentro de las ubicaciones documentales del
proyecto. A22 está implementado como salvaguarda, pero su validación empresarial
depende de esos cuatro controles. No se importó información real ni se modificó
una base empresarial.

## Límites y exclusiones

Las pruebas usan fixtures sintéticos. Los 6 TODO son históricos y no están
relacionados con NQP26-41. Los archivos y capturas E2E bajo `app/outputs/` son
locales y no se incluyen en el commit ni en el ZIP sanitizado. Las protecciones
de red permanecieron activas. No se hizo push, merge, despliegue ni integración
a `main`.
