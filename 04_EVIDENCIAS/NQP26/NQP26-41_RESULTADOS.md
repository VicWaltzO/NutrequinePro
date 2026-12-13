# NQP26-41 — Resultados de verificación

Datos sintéticos; ninguna receta privada se cargó o verificó.

| Verificación | Resultado |
|---|---|
| Tests generales | 789 total; 783 aprobados; 0 fallidos; 6 TODO históricos; 0 omitidos; duración 528.510 s; exit code 0 |
| Tests E2E completos | 62 aprobados; 0 fallidos; duración 945.268 s; exit code 0 (Chrome) |
| Chequeo TypeScript cliente | Aprobado (`npm run check:client`) |
| Chequeo TypeScript servidor | Aprobado (`npm run check:node`) |
| ESLint | Aprobado (`npm run lint`, cero warnings) |
| Prettier | Aprobado (`npm run format:check`) |
| Build local | Aprobado; 1,958 módulos cliente, 69 paquetes runtime Node |
| NQP26-41 unidad/SQLite | Suite general incluye contratos y SQLite; conjunto dirigido final 19/19 aprobado |
| NQP26-41 Playwright dirigido | 3/3 aprobados; guía → preview → importación borrador → Producción → autorización explícita |
| Auditoría de distribución | Aprobada: 2,129 archivos, 69 paquetes runtime, 0 archivos privados, 0 paquetes retirados |
| Empaquetado local | Aprobado; 2,129 archivos y manifiesto generado en ubicación temporal local |

No presentar la prueba sintética como cotejo empresarial real. Las evidencias visuales E2E y archivos de bases sintéticas en `app/outputs/` son locales y no se incorporan al ZIP/commit.
