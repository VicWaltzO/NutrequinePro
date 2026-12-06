# NQP26-16 · Orden de ejecución para Codex — paquete compacto

**Objetivo oficial:** «Selector accesible de mes y año del balance PDF» (REPORTE-01); dependencia formal NQP26-01. **Principio:** solo cambiar el mecanismo de selección temporal, nunca los cálculos, el modelo ni el documento PDF.

## 0. Observación crítica antes de tocar código

El código vigente de `app/features/documentos/components/MonthlyBalanceExport.tsx` YA usa `input type="month"` con `min="1900-01"`; su valor inicial es `day().slice(0,7)` donde `day()` usa `America/Lima`, valida una expresión de año/mes y llama al PDF con ID `YYYY-MM`. El componente `monthRange()` y `balanceReport()` ya sirven el periodo correcto. **NO cambies código para sustituir un supuesto input de texto que ya no existe.** Primero demuestra si la implementación actual satisface el requisito de *elegir mes/año sin teclear* en navegadores objetivo y de *mostrar etiqueta legible en español*.

## 1. Preparación y gobernanza

1. Leer `REPORTE.md` y `MATRIZ.csv`, fuente oficial NQP26-16 y extracto REPORTE-01 de EVIDENCIAS.zip; luego `AGENTS.md`, `app/AGENTS.md`, `docs/documentos/README.md`, código efectivo y pruebas `document-reports.test.mjs` / `local-e2e/document-export.test.mjs`.
2. `git fetch origin`; cotejar SHA, CI y estado PR #27. Al último contraste: #27 OPEN/DRAFT en `312a4e45dc652769f49191252edc46ed8d38b2e6`, sin merge. NQP26-16 **no depende funcionalmente de 15**: crear su worktree desde `origin/main` actual (sin incorporar PR27 por inadvertencia). Si #27 se integra durante 16, analizar drift antes de publicar. No tocar el checkout ajeno.
3. Crear diagnóstico **previo**: qué hay realmente en browser desktop/móvil, soporte de `type=month`, salida de lectura de pantalla y etiqueta legible, meses inválidos, estados vacíos; screenshots/evidencias sintéticas.
4. Si el control nativo cumple **todos** los requisitos con pruebas reproducibles, documentar que NQP26-16 ya está satisfecha y que no corresponde introducir UI redundante. **No declarar completado solo por ver `type=month`**: falta probar selección sin teclear y nombre legible. Si no cumple, implementar la mínima mejora visible: etiqueta española `Octubre de 2026` y/o dos selects accesibles Mes + Año sin perder soporte de teclado/móvil, manteniendo `YYYY-MM` y rango.

## 2. Contrato inmutable

- No editar `GET /api/documents/balance/{YYYY-MM}.pdf`, PDFKit, modelos de balance, `monthRange`, cálculos `balanceSummary`, costos/ventas/caja ni nombres de PDF a menos que una prueba pruebe una regresión preexistente y se pida autorización explícita. No modificar reglas de datos ni el esquema.
- Reproducir **octubre 2026**: `2026-10-01` a `2026-10-31`; comparar el contenido semántico del balance anterior/actual para el mismo estado sintético y reloj. Si no existe reloj fijo, comparar modelo, texto/valores y metadatos relevantes, no exigir bytes idénticos de PDFs con timestamp variable. Nombre esperado: `NUTREQUINE_Balance_2026-10.pdf`.
- Otros casos: febrero 2024/2026, enero, diciembre, rango `1900-01`, valor vacío, `2026-00/13`, años no permitidos, mes sin movimientos, mes seleccionado sin cambiar filtros generales del Balance.
- No convertir la fecha civil de mes a UTC por accidente: preselección actual calculada con zona `America/Lima`, no `toISOString()` del navegador.
- Probar selección **por interacción UI** (click/touch/teclado), no solo `page.fill('2026-10')`. Playwright E2E debe demostrar la ausencia de escritura manual en al menos los navegadores soportados; si el picker nativo es inaccesible en una plataforma objetivo, registrar brecha y aplicar fallback mínimo razonado.
- Comprobar ADMIN/OPERATOR/VIEWER, rechazo a sesiones inválidas, HTTP 422 para mes inválido, sin mutación de estado/auditoría/stock al seleccionar/exportar, errores de descarga y reintento.

## 3. Validación y revisión

1. Pruebas nuevas dirigidas (de unidad y Chrome). Capturas emuladas 1440×1000 y 390×844, claro/oscuro; foco, nombre accesible, lector de pantalla mediante árbol accesible si disponible, sin afirmar auditoría WCAG completa.
2. Ejecutar `npm.cmd run verify` seguido *después del build* y secuencialmente de `npm.cmd run test:e2e`, documentando todos los intentos reales, 6 TODO I14–I19 si siguen vigentes y fallos no concluyentes sin borrar evidencias.
3. Revisor independiente que inspeccione implementación, comparación de PDF y las pruebas; resolver P0–P2 y revalidar; distinguir sus ejecuciones de las del autor.
4. Completar filas A16 de `MATRIZ.csv` con evidencia precisa y dictamen. Verificar GitHub/CI sobre SHA final. PR en borrador hacia la rama base autorizada, sin fusionar; si resulta no-op, documentar por qué y **no crear un PR funcional vacío** por cumplir un número.

## 4. Entrega compacta y rutas

Raíz única:
`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

Archivos finales de NQP26-16 **solo cuatro**:
- `03_REPORTES/NQP26-16/REPORTE.md`: diagnóstico, resultado técnico, revisiones y decisión no-op o delta.
- `03_REPORTES/NQP26-16/MATRIZ.csv`: controles de aceptación y evidencia.
- `05_BITACORA/NQP26-16/ORDEN_CODEX.md`: orden inicial, commits, decisiones y estado real.
- `04_EVIDENCIAS/NQP26-16/EVIDENCIAS.zip`: logs íntegros, screenshots, comparación semántica de PDF, review independiente, hash/manifiesto y pruebas.

Se puede conservar el resumen seguro de repositorio en `app/docs/actualizacion-seguridad/` si AGENTS lo exige, pero no duplicar los documentos completos públicos o en carpetas arbitrarias. **No trabajar con datos reales, no fusionar, no desplegar ni habilitar reservas empresariales.**

## 5. PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-16 según esta orden, la ficha oficial y REPORTE-01. Verifica GitHub/main y PR27 sin fusionarlos. Diagnostica primero `MonthlyBalanceExport.tsx`: ya contiene `input type=month` y `day()` Lima; no implementes por inercia una solución que ya existe. Reproduce en Chrome escritorio y móvil selección real por clic/touch sin escribir YYYY-MM y verifica etiqueta legible en español y teclado/accesibilidad. Si ya cumple todo, cierra no-op con pruebas; si no, corrige exclusivamente selector/etiqueta con componente mínimo, conservando el contrato `YYYY-MM`, el PDF y sus cifras. Compara octubre 2026 con baseline del PDF para igual estado/reloj, prueba meses inválidos, vacío, bisiestos, cero movimientos, 3 roles, 422 y ausencia de escrituras. Ejecuta verify completo + E2E secuencial, revisión independiente, CI del SHA final, y completa matriz. Entrega solo REPORTE.md, MATRIZ.csv, ORDEN_CODEX.md, EVIDENCIAS.zip bajo la raíz oficial 03/04/05. PR draft solo si corresponde, no merge/despliegue/datos reales/reservas. Queda pendiente revisión técnica de ChatGPT.


---

# Bitácora efectiva de ejecución

- 1/11/2026 America/Bogota: lectura del paquete y reglas; GitHub/main/PR #27 contrastados antes del código. PR #27 ya fusionado; base 9bcd306. Checkout original preservado.
- Worktree independiente nqp26-16-selector-balance; rama codex/nqp26-16-selector-balance.
- Baseline: nativo month y español funcionan en Chrome desktop/mobile emulado. No sustitución del selector. Limitaciones y fallos exploratorios descritos en REPORTE y logs, sin ocultarlos.
- Dirigida inicial descubre pérdida de foco P2 tras descarga. Ajuste exclusivo de accesibilidad del botón de balance; éxito/error/reintento/no-robo reproducidos independientemente.
- Verify exit 0: 497 PASS + 6 TODO, 0 FAIL; E2E posterior y secuencial exit 0: 40/40 PASS. Sin modificación de goldens ni contratos PDF.
- Revisión independiente propia: 4 pruebas de contratos PASS y dos variantes UI; PDF semánticamente idéntico, bytes iguales salvo /ID. Sin P0–P2 abiertos.
- Revisión staged de solo cuatro archivos app y git diff --cached --check aprobados. Commit 85ba9e9b6fb4ff3d1fd380ea15d0acc172f7e78d; push comprobado.
- PR draft #28 https://github.com/VicWaltzO/NutrequinePro/pull/28. CI exacta: 41339800422 pull_request success; 41339767424 push success. Main permanece 9bcd306. No merge/despliegue/reservas/datos reales.
- Entrega local exactamente cuatro archivos en 03/04/05; evidencias originales comprimidas con SHA256. Preparado para revisión técnica posterior de ChatGPT; no equivale a autorización de integración.

Integridad final: 157 archivos de evidencia cotejados desde el ZIP con SHA256. SHA256 de EVIDENCIAS.zip: 72c941472f67f6c9876b7a7167036ba50434f92946c3cb0d9307fe6454096c96.
