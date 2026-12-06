# NQP26-29 — Orden para Codex (PREPARADA, NO AUTORIZA INICIO)

**Proyecto:** NutrequinePro. **Prioridad de ficha maestra:** P1.  
**Objetivo documentado:** **orden única de jornada con tres productos diferenciados**.  
**Fuente de negocio verificada:** R54 de `NUTREQUINEPRO_ACTUALIZACION_OPERATIVA_54_PREGUNTAS_Y_RESPUESTAS_2026-10-24`: una orden con **Potripregnant, Nutrelin e Hi-Performance**, conservando **cantidades, fórmulas, consumos, costos y merma por producto**.  
**Dependencia oficial directa:** NQP26-28. **Dependencia procedimental de ejecución NQP26 AUTO:** revisión y aceptación + integración de PR #40 (NQP25) antes de empezar.  
**Matriz adjunta:** 50 controles **complementarios propuestos**, todos `PENDIENTE`. **No sustituye la ficha `Kit/02_TAREAS/NQP26-29.md`**, que no se adjuntó completa aquí.

## 0. GATE OBLIGATORIO ANTES DE CODIFICAR

1. **No ejecutar esta orden inmediatamente** si PR #40 sigue abierto. Primera acción: verificar status de PR #40, SHA exacto y último `main`.
2. Exigir trazabilidad de **revisión técnica ChatGPT**, **aprobación expresa del usuario** y **merge autorizado** de NQP25. Si falta cualquiera: `BLOQUEADO_AUTORIZACION`, conservar estado y NO iniciar trabajo sobre NQP29.
3. Leer AGENTS raíz/app, `Kit/02_TAREAS/NQP26-29.md` original, PLAN_MAESTRO, R54, contratos reales NQP28/25, `app/features/produccion/`, inventario, fórmulas, costos, permisos y SQLite. Si la ficha está ausente, reportar `BLOQUEADO_FICHA` y no suplirla con inferencias.
4. Verificar que el worktree pertenece a **Nutrequine Pro** y no a otro proyecto. Registrar ruta canónica, repo remoto, branch y SHA antes de cualquier cambio. El incidente de traslado RUS-30 en NQP25 obliga esta comprobación preventiva.
5. Redactar **diagnóstico previo** con arquitectura actual de jornadas/órdenes/preparaciones/lotes, contradicciones, riesgos, propuesta de tablas/comandos, interfaces y rollback. Este diagnóstico debe existir antes del primer cambio funcional.

## 1. OBJETIVO Y MODELO ESPERADO (SUJETO A FICHA OFICIAL)

La empresa registra una **única orden de producción de jornada** para los tres alimentos comerciales cuando se producen en una misma jornada. Cada producto conserva su propia cantidad, versión de **fórmula macro**, microfórmula/familia aplicable, insumos efectivamente consumidos, costo asignado y merma. **No aplanar las tres líneas en una mezcla genérica**.

- Identificar productos por IDs de catálogo realmente vigentes. `Nutrelin`, `Nutrelin Adulto` y `Hi-Performance` deben cotejarse con denominaciones existentes: no fabricar IDs ni renombrar registros históricos.
- NQP25 permite dos preparaciones de núcleo vinculadas por referencia 10+10. Ese vínculo **no es todavía una orden comercial de jornada**. Integrarlo por referencias estables sin duplicar ISSUE ni alterar cierres NQP28.
- Si hay dos familias de núcleos (Rosado y Verde/Amarillo), respetar versiones y registros independientes aunque dos alimentos utilicen la misma familia.
- Definir una cabecera de jornada y líneas separadas **solo si el código/ficha requieren nuevo modelo**; evitar crear un segundo circuito de producción paralelo a los registros existentes.
- Contemplar estados planificado/confirmado/pendiente con semántica ajustada al código real. No convertir una planificación en stock terminado.

## 2. LIMITACIONES Y DEPENDENCIAS FUTURAS

No implementar como efecto lateral:

- **NQP26-30:** cierre físico de molino, sacos realmente obtenidos y merma final.
- **NQP26-31:** costo real final unitario con servicio/sacos/merma.
- **NQP26-32:** ajustes de cobro del molino.
- **NQP26-34/35:** rectificaciones históricas y compras.
- Reservas comerciales I14–I19, despliegue, migraciones empresariales o publicación de recetas reales.

Las decisiones de negocio abiertas (unicidad absoluta de orden por fecha, obligatoriedad exacta de tres líneas cuando solo se fabrica parte, y vínculo producción-molino) **no están establecidas inequívocamente en R54**: confirmar ficha oficial y solicitar autorización si requieren interpretación funcional. Nunca inventar pesos, costos, costos compartidos o fechas.

## 3. SEGURIDAD, PERSISTENCIA Y PRUEBAS

- Transacción SQLite atómica, integridad referencial, historial inmutable, CAS, idempotencia, auditoría y permisos HTTP reales. Toda nueva migración debe ser aditiva respecto de 0000–0008, probada en copias sintéticas y restauración.
- Oráculos: jornada con tres productos de cantidades diferentes; dos grupos 10+10 vinculados desde NQP25; parcial de una línea sin cierre total; un microinsumo escaso no genera consumo ficticio; rechazo de duplicación de referencia o doble ISSUE; nueva versión de fórmula no reescribe jornada anterior; rollback ante fallo último ítem.
- Verificar preservación de stock comercial, movimientos, ventas, cobros, gastos, costos y reservas empresariales ajenos. Los costos deben permanecer diferenciados, sin aplicar anticipadamente prorrateos de NQP31.
- Ejecutar `npm.cmd run verify`, build final, `npm.cmd run test:e2e` y revisión **independiente** con pruebas propias. Corregir hallazgos P0–P2; NQP26 AUTO admite máximo **dos ciclos automáticos** de corrección por fallo de pruebas; detener ante tercero o decisión funcional no autorizada.
- Confirmar CI de push y PR sobre SHA final, no únicamente verde en una rama anterior.

## 4. DOCUMENTACIÓN EXACTA

Ruta raíz: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

1. `03_REPORTES\NQP26-29_REPORTE.md` — diagnóstico, decisiones, implementación, pruebas, review y dictamen de autor.
2. `03_REPORTES\NQP26-29_MATRIZ.csv` — cobertura real de la ficha y de los 50 controles complementarios, sin marcar pendiente como aprobado.
3. `04_EVIDENCIAS\NQP26-29_EVIDENCIAS.zip` — código/diff, logs, pruebas, capturas, review y manifiesto SHA-256, sin datos sensibles.
4. `05_BITACORA\NQP26-29_ORDEN_CODEX.md` — orden, commits, decisiones y variaciones.

**Estado final previsto:** PR borrador, sin merge ni despliegue, pendiente de revisión técnica ChatGPT y aprobación humana. Nunca modificar PR ajeno ni desplegar.

## PROMPT DE EJECUCIÓN PARA CODEX

> **NQP26-29 (EJECUCIÓN CONDICIONAL).** Antes de iniciar, verifica PR #40 y `main` en GitHub. **Si #40 no tiene aprobación humana e integración autorizada, DETENTE (`BLOQUEADO_AUTORIZACION`) y no toques código.** Verifica que estás en el proyecto Nutrequine Pro; lee la ficha oficial NQP29, R54 y AGENTS, y redacta diagnóstico PREVIO. Diseña una única orden de jornada con Potripregnant, Nutrelin e Hi-Performance en líneas independientes de cantidades, recetas, consumos, costos y merma; integra preparaciones mixtas 10+10 de NQP25 por referencias sin convertirlas en una sola receta ni duplicar ISSUE. Respeta NQP28: cierres y costos históricos inmutables. No implementar cierre molino NQP30, costos finales NQP31, cobros NQP32, reservas I14–I19 ni datos reales. Completa los controles **de la ficha oficial** y la matriz complementaria de 50 controles, verify, E2E, SQLite sintético, code review independiente, dos ciclos automáticos máximo de corrección y CI final. Entrega cuatro NQP26-29_ oficiales, PR draft, **SIN merge ni deploy**. Si la fuente oficial o una decisión de negocio falta, detente y documenta; no inventes reglas.
