# NQP26-19 — Orden de ejecución para Codex

**Objetivo exacto del maestro de tareas:** `Kit/02_TAREAS/NQP26-19.md`: «Botón + Nuevo en ventas para crear cliente». UX-08: cambiar «+ Crear cliente» por «+ Nuevo», con enmarcado sutil. **No renombrar la acción de alta de sede.**

## 1. Preflight estricto

1. Leer la presente orden, `NQP26-19_MATRIZ.csv`, la ficha oficial y fuente UX-08 dentro de `NUTREQUINEPRO_PLAN_CODEX_2026-10-24.zip` / documentos maestros locales, junto con `AGENTS.md` y `app/AGENTS.md`. Si faltan fuentes, consultarlas en la carpeta oficial; no inventar requisitos.
2. `git fetch origin`; verificar el estado actual de `main`, PR #29 y PR #30. A fecha de revisión: #29 **fusionado**, merge `351f8e9`; #30 **draft/open** apilado sobre la rama #29. **No fusionar ni retargetear #30 como efecto secundario de esta tarea.** Señalar al propietario que requiere conciliación de base.
3. Para NQP26-19, crear rama/worktree limpio preferentemente sobre `origin/main` si la implementación es independiente; verificar que `SaleForm.tsx` no necesite cambios de #30. Si cambió `main`, usar base real más reciente y registrar SHA. No apilar innecesariamente.
4. Antes de editar, identificar el botón actual en `app/features/ventas/components/SaleForm.tsx` y su estilo en `app/client/sale-form.css`; confirmar rutas y lógica real.

## 2. Implementación mínima y criterios

- El botón adyacente a selector **Cliente** debe mostrar icono existente `Plus` y texto visible `Nuevo`, resultando visualmente **+ Nuevo**, con `aria-label="Crear nuevo cliente"` exactamente.
- Conservar `type="button"`, `aria-expanded`, `aria-controls`, `disabled={busy}`, `onClick`/`toggleQuick('customer')` y flujo quick-create. No crear nuevo modal ni comando.
- **El botón de Sede destino conserva su denominación actual** («Crear sede») y su comportamiento. No aplicar aria-label de cliente a Sede.
- Aplicar **borde tenue** solo al nuevo botón de cliente, con tokens/estilos existentes, manteniendo diseño sobrio y móvil 390 px legible. Evitar CSS global agresivo o modificar otros controles. Si estilos existentes bastan, justificar ausencia de CSS extra; si no, regla scoped mínima.
- Conservar: detección/confirmación de duplicados, el comando `CUSTOMER_SAVE`, `_keep_open`, selección del ID devuelto, cancelación sin escritura, rutas de sede, estados ONE_TIME/LINK, valores de venta, historial, permisos y orden A–Z.
- Diferenciar los textos del botón disparador («Nuevo») de los del formulario («Nombre del nuevo cliente» / «Guardar cliente»), que no deben renombrarse.
- Prohibido backend, SQLite, migraciones, contratos de inventario/pagos/reservas o cambios históricos.

## 3. Regresión técnica

- E2E dirigida: abrir/cerrar panel nuevo con mouse, teclado y toque emulado, guardar cliente nuevo y verificar ID seleccionado, rechazos por duplicado, cancelación sin creación ni auditoría, no interferencia con acción **Crear sede**, respeto a permisos existentes, 1440×1000 y 390×844 claro/oscuro.
- Pruebas DOM del nombre accesible exacto y `aria-expanded`, foco, tabulación, ausencia de scroll horizontal inesperado y tamaño táctil. NO afirmar validación en smartphone físico ni WCAG integral si no se hizo.
- SSR/golden: identificar y justificar cada hash modificado; no regenerar masivamente.
- Ejecutar desde `app/` `npm.cmd run verify` y luego `npm.cmd run test:e2e` (secuenciales); conservar logs de intentos previos y seis TODO I14–I19. Revisar diff y privacidad.
- Revisión independiente, corregir hallazgos P0–P2, repetir validación; publicar PR draft y verificar CI del SHA final exacto, sin merge.

## 4. Cuatro entregables finales — rutas planas con prefijo

Raíz única: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES\NQP26-19_REPORTE.md`: resultados reales, incidencias, límites, PR y SHA.
- `03_REPORTES\NQP26-19_MATRIZ.csv`: 30 controles con estados sustentados y referencias de evidencia.
- `05_BITACORA\NQP26-19_ORDEN_CODEX.md`: esta orden, decisiones y trazabilidad efectiva.
- `04_EVIDENCIAS\NQP26-19_EVIDENCIAS.zip`: pruebas, log, capturas sintéticas, revisión independiente, manifiesto SHA256.

Preservar reportes originales, evitar nombres genéricos y carpetas alternativas. En Git solo incluir código, pruebas y resumen seguro pertinente. **Nada de PR merge, despliegue, base empresarial real o reservas activadas.**

## 5. PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-19 según esta orden y su matriz. Antes, verifica `origin/main`, PR #29 (fusionado) y PR #30 (aún apilado según última revisión), y trabaja en worktree aislado sin tocar esas PR. Implementa exclusivamente la acción `+ Nuevo` junto a selector Cliente de Venta con `aria-label="Crear nuevo cliente"` y borde sutil; no renombres `Crear sede`, ni cambies formularios/contratos. Prueba alta rápida, duplicados, cancelación, selección, permisos, teclado, móvil emulado, temas y cero escrituras inesperadas. Ejecuta verify, E2E y code review independiente; corrige P0–P2. Publica PR draft con CI verde del SHA final sin fusionar. Entrega cuatro archivos prefijados NQP26-19_ en las carpetas oficiales. Sin datos reales, despliegues ni reservas.

## Bitácora efectiva — 2026-11-02 America/Bogota

La orden original anterior se conserva como fuente. Preflight constató #29 y #30 ya fusionados; no se alteraron. Base vigente c50e8e5ab2fdb7de3ff5f1658afbddac263f5e12. Rama/worktree independiente codex/nqp26-19-nuevo-cliente, diagnóstico/fuentes en preflight.md y official-sources.json. La disposición expresa del usuario de cuatro archivos oficiales prevalece sobre ruta genérica de app/AGENTS.md; resumen seguro en PR, sin quinto documento.

Se implementó sólo etiqueta/nombre accesible/borde del cliente. Revisión independiente detectó P2 foco, reproducido y corregido mediante refs, revalidado por el revisor; sin P0-P2 abiertos. Se conservan fallos de prueba de geometría global, locator OPERATOR ambiguo y locator nominal antiguo. Dos verify exit0; dirigidas PASS; E2E local global 41/42, corregido y repetido archivo nominal 2/2 PASS. CI final exacta se coteja antes de entregar. No ocultar intentos ni atribuir éxito local completo a pasada fallida.

Commit sincronizado 0f497afbc79c4b617c9c6f98aec00066f20e5d8b; PR #31 draft/main. CI push41453580828/job125304554424, PR41453644913/job125304765490. Documentación en cuatro NQP26-19_ oficiales; manifiestos dentro del ZIP. Sólo sintéticos; sin merge, despliegue, datos reales ni reservas. REPORTE/MATRIZ contienen resultados y límites.

## Cierre final comprobado

CI push 41453580828/job125304554424 y PR41453644913/job125304765490: ambas completed/success para HEAD 0f497afbc79c4b617c9c6f98aec00066f20e5d8b. Pasos verify y test:e2e success en ambas. Logs remotos completos cotejados: 503 total / 497 PASS / seis TODO / cero fail/skip/cancel; E2E 42/42 PASS, cero fail/skip/cancel/TODO. Evidencias ci-job-125304554424.log/json y ci-job-125304765490.log/json, más ci-runs-final.json. PR31 cotejado abierto, draft=true, merged=false, base main, siete archivos y SHA exacto (pr-final.json). Sin P0-P2 abiertos. Resultado final CONFORME; sin fusión ni despliegue.
