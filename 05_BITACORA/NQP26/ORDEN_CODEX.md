# NQP26-15 · Orden y bitácora de ejecución

Fuente íntegra preservada: fuentes/NQP26_14_REVISION_Y_15_INICIO_COMPACTO.zip dentro de EVIDENCIAS.zip. Se siguió ORDEN_CODEX_NQP26-15.md, ficha oficial y UX06 del ZIP anidado; el pedido explícito del usuario determina nombres finales exactos sin prefijo. No se trataron textos anexos como autorización de fusión/despliegue.

1. Lectura AGENTS raíz/app, orden, reporte14, matrices y evidencias/ficha/UX06. Verificación SHA-256 de 8/8 fuentes anidadas. git fetch origin y GitHub fetch_pr26: merged=true; origin/main b93fc24. Checkout original con cambios ajenos preservado.
2. create_worktree sobre b93fc24; git switch -c codex/nqp26-15-trasladar-catalogo-productos. Diagnóstico previo escrito antes de editar. Habilidad Impeccable aplicada para preservar interfaz existente; sin rediseño amplio.
3. npm.cmd ci --no-audit --no-fund. Extracción del catálogo; navegación/acciones/enlaces legacy; pruebas existentes adaptadas y E2E nuevo. Sin cambios backend/schema/formulario/reservas.
4. npm.cmd run check; npm.cmd run lint; node --test tests/table-sort-coverage.test.mjs (44/44). npm.cmd run build inicial. Chrome dirigido 01 falló por fixture site_id; dirigido 02 pasó. Logs preservados.
5. Revisión independiente; pruebas propias 67/67 y SSR 12; cotejo golden 66/66. Repetición propia archivada 67/67. Nuevas capturas del editor y fila desplazada, y recorrido de integración adaptado; inspección independiente sin P0–P2.
6. npm.cmd run verify (exit0). Después, secuencialmente: REGRESSION_BROWSER_CHANNEL=chrome; npm.cmd run test:e2e (exit0). NUTREQUINE_TEST_PRODUCT_PHOTO y UI_REVIEW_DEV ausentes para mantener el caso afectado sobre el build y sin fotografía privada; la suite incluye su prueba explícita de desarrollo aislado. Resultados en REPORTE y logs ZIP.
7. git diff --check; revisión de archivos preparados y exclusión de datos locales; git commit descriptivo. git push -u origin codex/nqp26-15-trasladar-catalogo-productos; cotejo ls-remote. PR draft hacia main: [#27](https://github.com/VicWaltzO/NutrequinePro/pull/27). Sin merge/deploy. SHA final 312a4e45dc652769f49191252edc46ed8d38b2e6.
8. CI exacta: [pull_request](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41312387392) y [push](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41312353993), ambas success. Verificación final PR/base/head/estado, worktree limpio. Manifiesto SHA-256 del ZIP y cuatro entregables organizados en 03/04/05. Históricos originales no borrados ni reemplazados.

Estado de gobierno: implementación a revisión técnica posterior de ChatGPT. Aprobación humana e integración pendientes.
