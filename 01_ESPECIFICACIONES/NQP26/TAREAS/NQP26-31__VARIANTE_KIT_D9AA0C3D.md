# NQP26-31 · Costo real unitario de núcleos, servicio y merma

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 11 • Costos  
**Área:** Costo de producción  
**Referencias principales:** R37, R42  
**Depende de:** NQP26-23, NQP26-28, NQP26-30, NQP26-32  
**Rama sugerida:** `codex/nqp26-31-costo-real-unitario-de-nucle` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Consolidar costos reales atribuibles a cada producto y repartirlos entre sus sacos enteros obtenidos, absorbiendo merma normal.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-31_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Costo de microinsumos calculado según consumo exacto.
- [ ] El costo de cada producto de orden conjunta es separado.
- [ ] Divisor es sacos completos realmente obtenidos, no teoría de 40.
- [ ] Costos de periodos cerrados se preservan.

## Pruebas obligatorias orientativas

- [ ] Unitarias de 39 sacos vs 40 teóricos, ausencia de división por cero.
- [ ] Integración de costo de tres productos.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-31_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
