# NQP26-24 — Reporte final | 2026-11-09

Estado: implementado y verificado; pendiente revisión técnica de ChatGPT y aprobación expresa del usuario. PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/36. No se ha fusionado ni desplegado.

## Base y diagnóstico

origin/main inicial `6e17ade3df3f115ff2f4942fb26e57668868ecd0`; PR35 inicialmente OPEN/DRAFT, cabeza bc6182dd886f2bddf5f306e5c89224f8b652f90c. Worktree independiente `C:\Users\vicve\.codex\worktrees\nqp26-24-nucleos\Nutrequine Pro`; rama codex/nqp26-24-nucleos inicialmente apilada. Durante ejecución se verificó nuevamente GitHub y PR35 ya estaba fusionado. Se actualizó main a `6d6b2baa16f304b5ef6eab8fee7d1126af2d66ec` y se rebasó antes del primer push. Ambas bases tienen idéntico árbol; solo se actualizó el párrafo documental de trazabilidad tras las pruebas, sin cambios de código. PR final directamente a main actualizado. La ficha depende de NQP26-20; se conserva además migración 0003 de NQP26-22. No se alteraron cambios ajenos del checkout original ni se fusionó ningún PR desde esta tarea. SHA final `57b2b21df26fecf17c7934b4f1b9cebaf0169d53`.

Leídos AGENTS raíz/app, ficha oficial del ZIP, fuentes A/B (II.1, III.1, reglas históricas y límites), contratos/código de microinsumos 20/21/22/23. macros: formulas/formulaIngredients y productionProducts.formula_id/snapshots; micros: catálogo/saldos, compras históricas, recepciones y valoración. Faltaba el versionado micro. Implementación mínima en tres tablas micro nuevas, sin reutilizar entidades MACRO. El contrato público adjunto al código documenta impacto, comandos y límites.

## Resultado

ROSADO corresponde a Potripregnant; VERDE_AMARILLO es compartida por Hi-Performance y Nutrelin Adulto. Una activa por familia mediante cabecera UNIQUE, versiones monotónicas y snapshots inmutables por guardado. Borrador distinto de publicada, activación explícita ADMIN; lectores consultan. Guardar dosis nunca modifica versión anterior. MicroIDs técnicos FK, nombre/ID operativo histórico, ID 14 reservado, ampliación de catálogo sin seed. Una receta no vacía con dosis expresas es completa bajo responsabilidad ADMIN; no se inventan los ingredientes faltantes ni se exige 17 de forma rígida.

Dosis string decimal hasta 3 cifras, persistidas gramos enteros positivos; sumas exactas y cálculo puro para núcleos hasta 2 decimales retorna centésimas de gramo sin redondeo. Una transacción guarda versión/líneas/cabecera/auditoría, con CAS por familia y revisión global, replay canónico por actor. Migración 0004 aditiva y triggers inmutables/identidad/publicación. Historial y borradores plegados; foco y consulta responsiva. Sin consumo automático, sustituciones, reservas, cambios de existencias, gastos, compras ni historia macro/producción/costos.

## Confidencialidad

CSV privado contrastado únicamente en memoria: 17 identidades esperadas, ID 14 ausente, precisión/sumas/coincidencias cotejadas. No se reproduce ni se incluye en ZIP o Git. Cero nombres privados en 19 archivos escaneados. Fixtures y capturas enteramente sintéticos. Ninguna fórmula empresarial cargada, ninguna base empresarial abierta.

## Validación real

verify EXIT 0: 557 casos, 551 PASS, seis TODO históricos y cero fallos; tres chequeos TypeScript, lint, formato, build completo y auditoría de distribución PASS (2.093 archivos, 69 paquetes runtime y cero privados). E2E completo local EXIT 0: 46/46 PASS, cero fallos, cancelados, omitidos o TODO; duración 998.557 ms. E2E propio dirigido PASS. SQLite migración desde 0003, integridad/FK, 17 líneas, CAS entre conexiones, replay, rollback tardío y backup/restore PASS. Tras las pruebas locales solo cambió el párrafo documental de base; el código es idéntico y ambas CI verificaron el SHA final exacto.

Revisión independiente: 8/8 pruebas propias PASS. Cuatro P2 SQLite originales reparados (JSON/columna de cabecera CAS, afinidad INTEGER fraccionaria, identidad JSON de fórmula, publicación incompleta/total discordante). Sin P0–P2 abiertos confirmados. Revisión visual independiente de 8 PNG, 1440/390 claro/oscuro: sin P0–P2; P3 opcional localizar fecha ISO. 390 px es emulación, no móvil físico ni auditoría WCAG integral.

Los intentos previos se conservan: prueba HTTP necesitaba renovar sesión tras cambio de rol; primer verify tuvo checksums cambiados durante construcción y tres expectativas de inventario técnico antiguas. Se corrigieron y repitieron. Primer E2E utilizó distribución anterior al checksum final; reconstruido antes de la pasada aprobada. No se ocultan fallos ni se atribuye éxito a los intentos fallidos.

CI push y pull_request: success sobre SHA `57b2b21df26fecf17c7934b4f1b9cebaf0169d53`, IDs/jobs/logs en ci.json y logs adjuntos. Push run 42627261319 / job 129194119008 y pull_request run 42627309743 / job 129194290294: ambos completed/success. Logs remotos: 557 casos generales (551 PASS, seis TODO, cero fallos) y 46/46 E2E en cada CI.

## Entrega y límites

Matriz 44/44 APROBADO; son controles técnicos de esta implementación, no aprobación humana de recetas ni operación empresarial. Se entregan únicamente estos cuatro archivos oficiales bajo 03_REPORTES/04_EVIDENCIAS/05_BITACORA. ZIP con 46 entradas; 45/45 hashes verificados. SHA256 ZIP `66fb6e0127b9ccc64c521fbd465e5e5612581984e2cc4b7f04f8cdd8493679b9`.

Se mantiene el PR en borrador. No merge, deploy, bases reales, carga de recetas comerciales, sustituciones NQP26-25, consumos NQP26-28 ni reservas. Preparación futura debe usar formula_id inmutable; esta tarea no implementa ese flujo. Revisar primero técnicamente en ChatGPT y obtener aprobación expresa del usuario antes de integrar.
