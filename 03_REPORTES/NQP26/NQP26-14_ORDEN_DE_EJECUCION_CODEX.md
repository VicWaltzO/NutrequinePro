# NQP26-14 — ORDEN DE EJECUCIÓN PARA CODEX

**Objetivo:** UX-07 global: A–Z automático por **etiqueta visible** en **41 contextos NOMINAL_AZ** y **dos AGRUPADO_AZ_INTERNO**, manteniendo 20 secuencias y un temporal. Tarea oficial: `Kit/02_TAREAS/NQP26-14.md`. **No fusionar, desplegar, cargar datos empresariales ni habilitar reservas.**

## 0. Ruta obligatoria

**Única raíz documental y de evidencia NQP26:**

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES`: diagnóstico, informe, matriz de aceptación, matriz de cobertura 64, contrato revisado, code review independiente y lista de archivos/impactos.
- `04_EVIDENCIAS`: logs, capturas, test fixtures, manifests, resultados de Chrome, evidencia de CI; no subir datos privados.
- `05_BITACORA`: base/final SHA, PR, CI, decisiones, hallazgos, correcciones y autorización.

**No crear** `C:\Users\vicve\Documents\ChatGPT\NQP26-14-entrega`. Si existen archivos históricos en destinos alternos, cotejar sus hashes y preservar los originales.

## 1. Secuencia de lectura (obligatoria)

1. `NQP26-13_REVISION_TECNICA_CHATGPT.md` y `NQP26-13_MATRIZ_REVISION_CHATGPT.csv`.
2. `NQP26-14_FICHA_OFICIAL.md` y `NQP26-13_UX07_REFERENCIA.md`.
3. `NQP26-13_INVENTARIO_SELECTORES.csv`, `NQP26-13_CONTRATO_NQP26-14.md`, `NQP26-13_CONCILIACION_FUENTES.md`, `NQP26-13_EXCLUSIONES.md`.
4. `NQP26-14_CONTRATO_FUNCIONAL.md`, matriz 64 y matriz aceptación NQP26-14.
5. AGENTS raíz y app; NQP26-01, NQP26-09/10/12; código actual y `git diff` de base.

Contrastar con código; una ficha o informe no sustituye a fuente viva. Leer las fuentes antes de editar. Documentar en `03_REPORTES/NQP26-14_DIAGNOSTICO.md` **brecha, arquitectura, mapas de consumidores, riesgos, test plan y estado GitHub inicial**.

## 2. Comprobar base real GitHub, no adivinar PR

En la última revisión, PR #25 está **OPEN/DRAFT, SHA `9ee058311fa1a60da613bfc277bf9e24cd0364ee`, seis documentos únicamente**, CI PR/push exitosa. **Reconsultar antes de comenzar**.

- Si #25 sigue abierto: crear **worktree independiente** desde la cabeza documental #25 y un **PR apilado en borrador cuyo base sea la rama de #25**, para que CI vea inventario/contrato sin duplicar documentos. Registrar dependencia, base SHA y plan de retarget tras integración autorizada de #25. No fusionar #25 ni #14.
- Si #25 ya está fusionado: crear worktree/branch independiente desde el `origin/main` actualizado; PR draft hacia main.
- Si hubo otros cambios en `main`: comparar fuentes y revisar deriva de los 64 contextos. No sobrescribir trabajo ajeno; no inventar número PR. Si no se puede conservar matriz/base sin conflicto, documentar **PARCIAL/BLOQUEADO**, en lugar de ocultarlo.

## 3. Implementar en etapas

**ETAPA A — núcleo puro:** crear función común estable `es-PE` (sensitivity base, numeric true), ordenando una copia de opciones por **texto visible**. Mantener IDs, originales y placeholder. Pruebas unitarias antes de modificar consumidores.

**ETAPA B — componente reutilizable:** soportar orden nominal **explícito por contexto** en `shared/ui/Select.tsx`, sin cambiar el orden de usos secuenciales. Strings `label(code)`, objetos `.name`. `OTHER` fijo último por excepción explícita. Pruebas de selects con alto, baja, refresh, carga y un valor seleccionado.

**ETAPA C — consumidores por módulos:** aplicar a las 41 filas NOMINAL_AZ: filtros globales, clientes/sedes, cobros, ventas, catálogo de productos, CostRows, gastos, producción, fórmulas, ajustes y configuración. Separar varias instancias del mismo componente según contextos listados; no dejar rutas sin prueba. Clasificar el delta y actualizar la matriz de cobertura de 64.

**ETAPA D — select nativo y agrupados:** `SaleForm` nativos y dos contextos agrupados (conservar orden de grupos y default principal), `SaleLineEditor` por fila, `FormulaForm` por fila, `CustomerSiteFields` lista filtrable de Check y `new:index`. Ningún `.sort` en arrays fuente. Revisión explícita de selecciones dependientes y pagos/stock.

**ETAPA E — negativas y regresión:** demostrar 20 secuencias y un temporal sin cambios; placeholders/OTHER/defaults; cargas reactivas; mapeo real de 64 contextos, teclado, roles, claro/oscuro, móvil, payload y ausencia de comandos por solo ordenar.

## 4. Matrices y evidencia obligatoria

- Completar `NQP26-14_MATRIZ_COBERTURA_64_SELECTORES.csv` para **cada ID**, con archivo final, transformación aplicada o excepción preservada, prueba, captura, estado y observaciones. **43/43** objetivos aprobados y **21/21** excepciones comprobadas, o registrar estados parciales sin inflar cobertura.
- Completar `NQP26-14_MATRIZ_ACEPTACION.csv` y `NQP26-14_REPORTE.md`; informar pruebas ejecutadas **en la versión exacta/commit**, no repetir contadores de 13 como si fueran nuevas pruebas.
- Solicitar **code review independiente sin contexto de implementación**. Exigir inspección efectiva de helpers, la semántica de etiquetas traducidas, 43/21 casos, `new:index`, defaults de fórmula, transformación de IDs/payload, agrupaciones y fixtures E2E; corregir P0–P2 y **volver a revisar**.
- Ejecutar pruebas dirigidas → `npm run verify` → E2E completo **después** del último build (no paralelizar tests que reconstruyan dist-node) → CI del SHA final. Conservar logs de fallos, descartes, benchmarks y causas no probadas. Los seis TODO I14–I19 deben mantenerse si todavía aplican.
- Capturas sintéticas 1440×1000 y 390×844 en claro/oscuro, sin privacidad expuesta; pruebas por teclado/foco. Comprobar valores ID seleccionados y los mensajes/consentimientos NQP26-09/10.

## 5. Entregables y límites de autoridad

Guardar bajo `03_REPORTES`: `NQP26-14_DIAGNOSTICO.md`, `NQP26-14_REPORTE.md`, `NQP26-14_MATRIZ_ACEPTACION.csv`, `NQP26-14_MATRIZ_COBERTURA_64_SELECTORES.csv`, `NQP26-14_REVISION_INDEPENDIENTE.md`, `NQP26-14_CONTRATO_EFECTIVO.md`. Registro en `05_BITACORA`. Evidencias en `04_EVIDENCIAS`.

Se exige PR **en borrador** y CI verde en su head final; sin fusionar ni desplegar, sin servidores externos ni datos de empresa. No habilitar reservas, cambiar reglas de cantidades/pagos, añadir API/migraciones, renombrar maestros ni manipular históricos. El responsable de implementación comunica únicamente que la tarea quedó lista para **revisión técnica de ChatGPT**, no aceptación automática.
