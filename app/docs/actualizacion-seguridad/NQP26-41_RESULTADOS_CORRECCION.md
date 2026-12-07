# NQP26-41 — Resultados de correcciones localizadas

Fecha de verificación: 7 de diciembre de 2026. Rama:
`codex/nqp26-41-importacion-autorizada`.

## Pruebas y verificaciones

| Verificación | Resultado |
|---|---|
| Suite `npm test` | 793 pruebas; 787 aprobadas, 0 fallidas, 6 TODO históricos, 0 omitidas; duración 690.896 s; código 0 |
| TypeScript general, Node y cliente | Aprobados |
| ESLint | Aprobado, cero advertencias |
| Prettier | Aprobado después de aplicar formato a `configuration-import.mjs` |
| Build | Aprobado; 1.958 módulos de cliente y 69 paquetes runtime Node |
| Auditoría de distribución | Aprobada: 2.129 archivos, 69 paquetes runtime, 0 privados, 0 paquetes retirados |
| E2E completo `npm run test:e2e` | 62 aprobados, 0 fallidos, 0 omitidos; duración 1.183.132 s; código 0 |
| E2E NQP26-41 | Aprobado: guía accionable, preview privado, importación como borrador, navegación a fórmulas, autorización y revocación |
| Pruebas dirigidas H02 | Aprobadas: versiones históricas, revocación, confirmación concurrente, conflicto y conservación de historia |
| Prueba de sustituciones después del corte | Aprobada; la política privada conserva elegibilidad después de pasar a SQLite |
| Plantilla de importación | Validada por `validateMicroPackage`: esquema 1, 17 IDs, dos familias y totales sintéticos de 17 g |

La invocación agregada `npm run verify` ejecutó correctamente test, TypeScript,
ESLint y se detuvo inicialmente en Prettier por un archivo que acababa de
editarse. Se aplicó Prettier y luego pasaron `format:check`, build y auditoría de
distribución por separado. La suite y E2E completos terminaron con código 0 en
el estado final de código.

## Límites

Las pruebas son sintéticas. No se recibió ni leyó el paquete o la base
empresarial, y no se validaron composiciones reales. A01, A03, A04 y A05 siguen
pendientes. Los 6 TODO existentes pertenecen a casos históricos no relacionados
con NQP26-41.

Los archivos y capturas generados por E2E en `app/outputs/` son locales y no se
incluyen en el commit ni en el paquete sanitizado. Las protecciones de red de las
pruebas permanecieron activas.
