# NQP26-39 — ORDEN DE EJECUCIÓN PARA CODEX

**Tarea oficial:** `Kit/02_TAREAS/NQP26-39.md` — Mostrar fórmulas de macroinsumos activas e historial separado. **Prioridad:** P2; **Fase:** 13.  
**Plan complementario:** `56 controles A39-01…A39-56` incluidos. La ficha oficial prevalece.

## 0. Entrada y estado real de GitHub

1. Consultar GitHub + `origin/main`; PR #51 y el comentario Codex final del SHA `bc0fde250e224140f4f5aa38581a92d2ddd79817`.
2. El PR #51 figuraba **OPEN, merged=false y draft=false** al revisar. **No efectuar merge:** si continúa sin integrar, realizar únicamente diagnóstico y detener cambios funcionales con `BLOQUEADO_BASE_NO_INTEGRADA` para preservar continuidad de ramas. La revisión técnica de ChatGPT no es autorización de integración.
3. Una vez integrada por autorización humana, registrar el merge SHA real de main, crear worktree independiente y leer `AGENTS.md`, `app/AGENTS.md`, ficha original NQP39, R40 y el pasaje empresarial que indica cuatro fórmulas macro maestras con historial separado.
4. Registrar diagnóstico *antes* de editar, identificando lo que ya funciona y qué debe modificarse.

## 1. Objetivo comercial exacto

**Mostrar exclusivamente las fórmulas macro ACTIVAS en la vista principal de Producción > Fórmulas; trasladar versiones INACTIVAS/HISTÓRICAS a una sección de historial consultable, sin alterar el versionado existente.**

Contrato actual confirmado en el código:
- `app/features/produccion/components/ProductionsView.tsx` incluye todas las fórmulas activas e históricas mezcladas y abre las activas automáticamente.
- `app/features/produccion/domain/commands.mjs::formulaSave` crea versiones nuevas, desactiva anterior y establece `valid_to`.
- `app/features/produccion/domain/production-snapshots.mjs::buildProductionProduct` almacena `formula_id` y `formula_snapshot` del lote confirmado.
- `app/features/produccion/components/FormulaForm.tsx` permite crear versión, no editar destructivamente versiones anteriores.

## 2. Implementación mínima

- Separar visualmente `state.formulas.filter(f => f.is_active)` de `state.formulas.filter(f => !f.is_active)`.
- Reutilizar el render de ingredientes, medidas y total; considerar componente común sin crear proyección de persistencia alternativa.
- Mostrar en el historial producto, versión, `valid_from`, `valid_to` cuando exista, y detalle de dosis/total; historial de SOLO lectura.
- Conservar el permiso actual de edición/creación establecido en la matriz NQP37; no deducir que un operador está prohibido si la política vigente le concede `FORMULA_SAVE`. VIEWER nunca debe escribir.
- Mantener cuatro fórmulas macro maestras y sus versiones, sin confundirlas con las dos familias de núcleos de microinsumos.
- Si hace falta UX para historial, utilizar tabs o `details` nativos accesibles, con foco/teclado y diseño sobrio.
- No cambiar fórmulas ni la lógica del cobro real/teórico del molino (R40), costos históricos, ventas, movimientos, compras, reservas ni migraciones.
- Conservar `BASE`, CascoPlus+ y presentaciones no formulables, sin mostrar falsos macroinsumos.

## 3. Validación obligatoria

1. Ejecutar regresión sobre las cuatro fórmulas maestras originales y dos nuevas versiones sintéticas del mismo producto, preservando unicidad activa por producto.
2. Comprobar que una producción histórica mantiene idénticos `formula_id`, snapshots, costos y rendimientos al navegar o editar la versión activa.
3. Probar historial accesible (roles, vacío, filtros, nombres, pesos, teclado, móvil 390px y escritorio 1440px, claro/oscuro); E2E visual y funcional.
4. Proteger referencias corporativas sin borrar golden históricos indiscriminadamente: documentar cualquier diferencia legítima.
5. Ejecutar `npm.cmd run verify` y `npm.cmd run test:e2e` completos sobre el build final; repetir correcciones y pruebas hasta resolver fallos, sin número fijo de ciclos. No ocultar tests/errores ni debilitar ESLint.
6. Revisión independiente sin contexto y nuevas pruebas propias; corregir hallazgos P0–P2, siempre con pruebas nuevas/repetidas.
7. Sincronizar únicamente cuando pruebas estén verdes y no existan datos privados; revisar CI de push y PR en el SHA final, incluida revisión Codex cuando corresponda.

## 4. Gobernanza y entregables

Crear los cuatro entregables oficiales:
- `03_REPORTES/NQP26-39_REPORTE.md`
- `03_REPORTES/NQP26-39_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-39_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-39_ORDEN_CODEX.md`

Carpeta base: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

Evidencias ZIP con MANIFEST SHA-256, hashes contrastados y datos sintéticos solamente. Crear PR independiente **en borrador**; no fusionar, desplegar, registrar datos empresariales reales ni iniciar NQP26-40. Tras CI y code review, entregar a revisión técnica ChatGPT; la integración requiere autorización humana expresa.

### Regla de trabajo

Mantener pruebas, revisión independiente y control humano de integración, **sin límite predefinido de ciclos correctivos**. No invocar procedimientos anteriores ya descartados.

## Bitácora de ejecución


## Cierre remoto oficial

SHA final: `08078788bbe439666da5ac7bff8faccc32447bdb`. PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/52. Rama sincronizada y SHA cotejado con origin.

CI push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/45119566160 — success. CI pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/45119593089 — success. Revisión Codex solicitada sobre este SHA: https://github.com/VicWaltzO/NutrequinePro/pull/52#issuecomment-7092673498. Estado observado: completed; recibo: no encontró problemas mayores. https://github.com/VicWaltzO/NutrequinePro/pull/52#issuecomment-7092701186. Metadatos has_any_findings/has_unresolved_findings: null; comentarios inline: 0.

Los 56 controles se trazan en la matriz; los logs completos, acta independiente, fuentes modificadas y capturas sintéticas están en el ZIP con MANIFEST.sha256. CRC y todos los hashes de contenido verificados al generar. No se declara aprobación humana ni se fusionó o desplegó. La integración requiere revisión técnica posterior de ChatGPT y autorización humana expresa.

Validación local y ciclos: véase reporte y CICLOS.md en ZIP. Orden cumplida sin fusión, despliegue ni uso de bases empresariales.
