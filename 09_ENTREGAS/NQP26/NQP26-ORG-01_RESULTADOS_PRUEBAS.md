# NQP26-ORG-01 — Resultados de pruebas

Resultados completos de la línea base técnica `e92565406c803d2dac4dbafbbbb966d29f02125b`, antes de los commits documentales. Ningún cambio posterior afectó el código funcional. Logs de ejecución local preservados en el respaldo ORG-01; no incluidos en el ZIP de revisión.

| Verificación | Resultado | Duración | Exit |
|---|---:|---:|---:|
| Node general serial `node --test --test-concurrency=1 tests/*.test.mjs` | 783 total: 777 pass, 0 fail, 6 TODO, 0 skip/cancel | 3,615,512.864 ms (~60m 15s) | 0 |
| E2E Chrome `npm run test:e2e` | 61 total: 61 pass, 0 fail/TODO/skip | 2,708,734.6766 ms (~45m 9s) | 0 |
| TypeScript general, client y node | PASS | — | 0 |
| ESLint | PASS | — | 0 |
| `format:check` | PASS tras corrección de tres Markdown | 15.6 s | 0 |
| Build | PASS; Vite 4.66 s, 69 paquetes runtime | 4.66 s | 0 |
| `check:distribution` | PASS; 2,126 archivos, 0 privados | — | 0 |
| `package:module` | PASS fuera del repositorio; 2,126 archivos, manifiesto | 11.0 s | 0 |

La ejecución paralela inicial de `npm test` terminó al interrumpirse con exit 130 y no es una suite aprobada. La corrida serial posterior sí terminó completa. Los seis TODO son TODO históricos; no fueron convertidos en omisiones.

La ejecución previa contabilizada en 46 casos no conserva los argumentos del comando ni el patrón de archivos, por lo que su diferencia frente a los 61 actuales no se puede atribuir con certeza. No hay evidencia de que esos 15 fueran fallos. La referencia histórica NQP26-40 también reporta 61/61.

La protección `TEST_NETWORK_GUARD_ACTIVE` carga `tests/helpers/deny-external-network.mjs`, bloquea DNS/sockets externos y permite loopback IPv4/IPv6. E2E se ejecutó con Chrome instalado, comunicación local y control activo; no se desactivó seguridad.
