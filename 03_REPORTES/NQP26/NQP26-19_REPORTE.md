# NQP26-19 — + Nuevo en Nueva venta

2026-11-02, America/Bogota. Implementación terminada; revisión independiente conforme. PR #31 en borrador, sin fusión ni despliegue. El cierre de CI se registra al final de este documento.

## Base y alcance

Fuentes consultadas: ficha oficial NQP26-19, UX-08, reglas B, orden y matriz adjuntas, AGENTS raíz/app, PRODUCT, DESIGN y brief de SaleForm. Al consultar GitHub, #29 y #30 ya estaban fusionados, a diferencia de la revisión adjunta: merge #29 351f8e9 (12:38:21 UTC); merge #30 c50e8e5 (12:47:15 UTC). Esta tarea no los modificó, fusionó ni cambió de base. Ver github-preflight.json.

Base real c50e8e5ab2fdb7de3ff5f1658afbddac263f5e12, cotejada tras fetch. Worktree limpio independiente C:/Users/vicve/.codex/worktrees/nqp26-19-nuevo-cliente/Nutrequine Pro; rama codex/nqp26-19-nuevo-cliente. No hay dependencia pendiente: cambios de #30 ya integrados y diff de rutas de venta contra su rama vacío. Checkout original con cambios ajenos preservado.

El disparador de cliente conserva Plus, muestra Nuevo y tiene nombre accesible exacto Crear nuevo cliente. Borde 1px con --border, padding compacto y hover de tokens existentes, sólo para esta acción. Mantiene type=button, busy, aria-expanded/controls, toggleQuick(customer), panel y formularios existentes. Crear sede conserva nombre y comportamiento. CUSTOMER_SAVE, _keep_open, ID seleccionado, revisión/confirmación de duplicados, orden nominal, principal y ONE_TIME/LINK conservados.

La revisión independiente detectó un P2 preexistente de foco BODY tras cancelar/guardar. Se corrigió únicamente para cliente mediante refs: cancelar enfoca el disparador; guardar el selector con ID correcto. Reproducción antes/después conservada. Dictamen final: cero P0–P2 abiertos. Duplicados 5/5, sedes 11/11 y 15 aserciones propias SSR PASS. No se atribuyen verify/E2E global del implementador al revisor.

Siete archivos versionados: SaleForm.tsx, sale-form.css, golden ui-corporate.json y cuatro E2E (customer-duplicates, nominal-order, sale-form y sale-new-customer). Sin backend, SQLite, migraciones, permisos, pagos, inventario, descuento, contabilidad, historial ni reservas. Diff completo: final-staged.diff.

## Validación real e incidencias

- Dominio/HTTP/navegación dirigidos: 13/13 PASS. Independientes: duplicados 5/5 y sedes 11/11 PASS.
- Dos npm.cmd run verify completos, exit 0: 503 total, 497 PASS, seis TODO I14–I19, cero fail/skip/cancel. Tres TypeScript, lint, formato, build y distribución: 2080 archivos, 69 paquetes, cero privados. La segunda ejecución incluye la corrección de foco. Lint y formato posteriores conformes; último localizador comprobado con Prettier.
- E2E dirigida inicial: 2/3 PASS; falla aserción global del ancho del formulario. El revisor confirmó footer existente con márgenes negativos; restituir el botón base conserva medidas. Región cliente y modal no desbordan en cuatro variantes. Se corrige la aserción a esas superficies.
- Segundo intento dirigido: localizador Cliente ambiguo en OPERATOR (filtro y modal); se limita al diálogo. Tercer intento NQP26-19: 1/1 PASS, cero fail/skip/cancel/TODO.
- npm.cmd run test:e2e completo secuencial tras build: 42 total, 41 PASS, un FAIL, cero skip/cancel/TODO. Único fallo: localizador antiguo Crear cliente en la prueba nominal. Se actualiza exclusivamente el nombre, conservando aserciones; repetición del archivo: 2/2 PASS. NQP26-19 pasó también dentro de la suite completa. No se presenta esta primera pasada local como un éxito íntegro.
- CI del mismo SHA confirmó verify y E2E completos; resultado remoto, métricas, jobs y runs registrados en el cierre final y ZIP.

SSR: 66 escenarios; sólo modal:sale cambia, otros 65 idénticos. Hash base fd653976939c8da1c159e4dd5d6faf20a0effd60df00b26d92fe8f583f058eac → 137eaf4518f12d7efdd2d2edf457f9fdd2cc8f755edaf0e4cf0920d040536c58. Revisor coteja fuentes y HTML completo de base; golden individual, sin regeneración masiva. Refs no producen atributos HTML.

## Accesibilidad y visual

Chrome instalado headless: escritorio 1440×1000 y móvil emulado 390×844, claro/oscuro, panel abierto/cerrado. Inspección visual directa de capturas sintéticas. Rol/nombre exacto, Plus aria-hidden, expanded/controls; Tab/Shift+Tab/Enter/Espacio, mouse/toque emulado, foco visible 2px y retorno al cancelar/guardar. Abrir/colapsar/cancelar sin escrituras ni auditoría; alta/ID y permisos ADMIN/OPERATOR/VIEWER comprobados. Tamaño botón 71,75×32px escritorio y 71,75×44px móvil. Región cliente y cuerpo del modal sin overflow; footer usa padding del modal y carrusel conserva scroll local preexistente. Crear sede intacto.

Límites: emulación y comprobación DOM/teclado, sin smartphone físico, lector físico ni certificación WCAG integral. JSON de medidas registra width del botón; viewports siguen bucle 1440/390 y nombres de captura. Intentos de exploración/rutas y avisos npm/bundler conservados en attempts-and-limits.md.

## Publicación, privacidad y entrega

Commit 0f497afbc79c4b617c9c6f98aec00066f20e5d8b, push comprobado con ls-remote y worktree limpio. PR https://github.com/VicWaltzO/NutrequinePro/pull/31 abierto en borrador sobre main. CI push 41453580828/job125304554424 y PR41453644913/job125304765490.

Sólo cuatro entregables oficiales: este reporte y NQP26-19_MATRIZ.csv en 03_REPORTES, NQP26-19_ORDEN_CODEX.md en 05_BITACORA, NQP26-19_EVIDENCIAS.zip en 04_EVIDENCIAS. Evidencias con logs, capturas sintéticas, dictamen/pruebas independientes y manifiesto SHA256. Hashes de los tres documentos en delivery-documents.json del ZIP; el ZIP no se auto-hashea. Resumen seguro en el PR, sin quinto documento.

Sólo fixtures sintéticos externos al código. Staged revisado y distribución sin credenciales, bases ni capturas versionadas. Sin datos empresariales reales, reservas activadas, fusión ni despliegue. Se conservan los seis TODO históricos.

## Cierre final comprobado

CI push 41453580828/job125304554424 y PR41453644913/job125304765490: ambas completed/success para HEAD 0f497afbc79c4b617c9c6f98aec00066f20e5d8b. Pasos verify y test:e2e success en ambas. Logs remotos completos cotejados: 503 total / 497 PASS / seis TODO / cero fail/skip/cancel; E2E 42/42 PASS, cero fail/skip/cancel/TODO. Evidencias ci-job-125304554424.log/json y ci-job-125304765490.log/json, más ci-runs-final.json. PR31 cotejado abierto, draft=true, merged=false, base main, siete archivos y SHA exacto (pr-final.json). Sin P0-P2 abiertos. Resultado final CONFORME; sin fusión ni despliegue.
