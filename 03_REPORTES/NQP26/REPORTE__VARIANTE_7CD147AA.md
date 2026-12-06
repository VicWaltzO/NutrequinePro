# NQP26-16 · Resultado técnico para revisión de ChatGPT

Fecha: 1 de noviembre de 2026, America/Bogota. Dictamen: conforme en el alcance probado; sin P0–P2 abiertos en la revisión independiente. Pendiente revisión técnica posterior de ChatGPT. PR en borrador [#28](https://github.com/VicWaltzO/NutrequinePro/pull/28), sin integrar ni desplegar.

## Resultado y diagnóstico previo

Se conserva íntegro MonthlyBalanceExport.tsx y su control nativo type="month", min="1900-01", ISO interno y day() America/Lima. Chrome es-PE muestra «Octubre de 2026» y un selector visual. No se introdujo calendario, listas ni etiqueta redundantes.

Antes de modificar código se leyeron REPORTE.md, MATRIZ.csv, ORDEN_CODEX.md y las cuatro referencias dentro de EVIDENCIAS.zip; AGENTS raíz/app, instalación local, documentación y pruebas documentales. Las referencias adjuntas se contrastaron con el estado efectivo, sin tratar su estado histórico como autorización de integración. La orden compacta de rutas sustituye la ruta antigua de la ficha oficial.

GitHub reveló drift respecto del ZIP: PR #27 ya fusionado el 1/11/2026 a las 18:28:11Z, merge y origin/main **9bcd306e15301a4791754fdead3afaf53a28e265**. Se creó worktree independiente desde ese main; el checkout original y sus cambios ajenos se preservaron. La CI de ese main también se cotejó success (run 41336778967). No se realizó ninguna fusión en esta tarea.

Baseline Chrome: 1440×1000 y 390×844, móvil emulado con isMobile/hasTouch. Apertura mediante clic/toque; PageUp/PageDown y flechas/Enter seleccionan año y mes, pasando por 2025-10 y 2026-09 hasta 2026-10, sin fill ni escritura numérica del selector. Se verificó texto español, teclado, foco, claro/oscuro, tamaños táctiles y ausencia de overflow. El reloj 2026-11-01T02:00Z y zona del navegador Pacific/Kiritimati conservan octubre de Lima como valor inicial.

## Único ajuste funcional necesario

La nueva prueba inicial descubrió **P2: pérdida de foco tras descargar con teclado**, al deshabilitarse el botón por busy. DownloadPdfButton.tsx añade ref y efecto para restaurar el foco solo en balance, si el botón inició la descarga enfocado y activeElement continúa en body. Si el usuario se mueve al selector durante la descarga, conserva ese foco. Se reprodujeron éxito, error 503, reintento y respuesta demorada. No cambió el comportamiento de foco de los otros documentos.

Se versionan solo cuatro archivos de app: ese componente, dos pruebas y un resumen seguro en docs/actualizacion-seguridad. El diff de runtime es 10 inserciones/2 eliminaciones; ningún cambio en el selector, endpoint, esquema, dominio, modelo, renderizador, cálculos o nombre PDF. No se modificaron goldens para ocultar regresiones.

## PDF y contratos preservados

Octubre de 2026 conserva intervalo **2026-10-01 a 2026-10-31** y nombre **NUTREQUINE_Balance_2026-10.pdf**. El revisor independiente generó baseline/final con exactamente el mismo snapshot sintético y reloj 2026-10-22T17:00Z: modelo JSON normalizado, texto pdftotext -layout y pdfinfo idénticos, una página A4 de 24137 bytes. Ventas 301.06, cobros 300.05, costo 473.40, logística 50.00, resultado estimado -222.34, caja 250.05 y por cobrar 293.05 PEN. La única diferencia binaria es el trailer /ID de PDFKit: normalizar exclusivamente ese identificador produce igualdad de todos los bytes. Los hashes del dominio/render/summary permanecen idénticos.

Casos cubiertos: enero de 1900, febrero de 1900/2000/2024/2026/2100, octubre/diciembre de 2026, diciembre de 9999; vacío, meses 00/13, año 1899/0000/10000 y formatos/espacios inválidos. UI vacía suprime descarga; servidor devuelve 422 en los casos inválidos ejercitados. Mes sin movimientos produce PDF válido con ceros. Se mantienen filtros de pantalla independientes. ADMIN/OPERATOR/VIEWER activos exportan; sesión ausente o desactivada rechazada. Selección/descarga/reintento no emiten escrituras comerciales y conservan snapshot íntegro, revisión, auditoría e inventario; la preparación de fixtures sintéticos queda fuera de esa medición.

## Validación real

- npm ci: exit 0; Node 24.18.0, Chrome instalado, sin dependencias nuevas.
- Dirigida inicial: 1 FAIL por el P2 de foco; dirigida corregida: 1 PASS/ 0 FAIL. Evidencias de todos los intentos conservadas.
- npm run verify: exit 0, **503 tests / 497 PASS / 6 TODO / 0 FAIL**. Se conservan I14–I19. Tres TypeScript, lint, formato, build y auditoría de distribución aprobados: 2080 archivos, 69 paquetes, 0 privados, 0 retirados.
- npm run test:e2e: ejecutado secuencialmente DESPUÉS de verify/build, exit 0, **40/40 PASS**, 0 fallos/skip/cancel/TODO. Incluye documental y selector nuevo.
- git diff --cached --check y revisión de los cuatro archivos preparados: aprobados; sin credenciales, bases ni capturas versionadas.
- Revisor independiente /root/revision_independiente: 4 pruebas propias de contratos PASS, reproducciones UI propias desktop/mobile, hashes y comparación PDF; dictamen conforme sin P0–P2 abiertos. No se atribuyen al revisor las suites completas del autor ni una review formal de GitHub.
- Commit **85ba9e9b6fb4ff3d1fd380ea15d0acc172f7e78d**, rama codex/nqp26-16-selector-balance, push comprobado. CI sobre ese SHA exacto: [pull_request 41339800422](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41339800422), [push 41339767424](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41339767424), todas success. Main revalidado sin drift adicional.

## Límites y evidencias

Móvil emulado en Chrome, sin dispositivo físico Android/iOS. La apertura es clic/toque, la selección visual se confirma por teclas: **no se acredita selección exclusivamente táctil dentro del popup nativo**. Los clics de Playwright dentro del popup alcanzaban el DOM subyacente y no se usaron como prueba de selección. Computer Use no concluyente por interferencia/minimización de ventana; no se lo presenta como aprobado.

El árbol CDP acredita DateTime «Mes del PDF», valor 2026-10, spinbutton Mes con valuetext Octubre y año 2026 / mínimo 1900. No equivale a lector de pantalla físico ni auditoría WCAG completa. No se extrapola soporte a Safari/Firefox u otros locales.

EVIDENCIAS.zip contiene logs íntegros de intentos, diagnóstico previo, screenshots sintéticas, pruebas, estado GitHub/CI, diff, revisión independiente, modelo/texto/PDF baseline-final, manifiesto SHA256 y validación de integridad. Las etiquetas exploratorias «after click September» de baseline-year.log son un rótulo antiguo del script: los valores 2025-10 y la tecla PageUp son la evidencia efectiva; no se afirma clic interno exitoso.

Solo cuatro entregables finales bajo la raíz oficial: este REPORTE.md y MATRIZ.csv en 03_REPORTES/NQP26-16, EVIDENCIAS.zip en 04_EVIDENCIAS/NQP26-16 y ORDEN_CODEX.md en 05_BITACORA/NQP26-16. Los demás NQP26 se preservan. Sin datos reales, integración, despliegue ni activación de reservas empresariales.
