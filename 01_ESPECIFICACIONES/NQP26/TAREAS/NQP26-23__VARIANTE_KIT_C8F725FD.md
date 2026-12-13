# NQP26-23 · Costo promedio ponderado de cada microinsumo

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 8 • Compras  
**Área:** Valoración microinsumos  
**Referencias principales:** R08, R09  
**Depende de:** NQP26-20, NQP26-21  
**Rama sugerida:** `codex/nqp26-23-costo-promedio-ponderado-de-` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Valorar entradas y salidas por promedio ponderado móvil por ficha, sin reescribir los costos que ya quedaron cerrados.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-23_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cada entrada válida recalcula promedio ponderado sin perder precisión monetaria.
- [ ] Consumir registra costo aplicado en ese instante.
- [ ] No transferir automáticamente flete al costo de microinsumos.
- [ ] Corregir datos sin producir inventario de valor negativo.

## Pruebas obligatorias orientativas

- [ ] Ejemplo sintético de dos compras con precio diferente.
- [ ] Pruebas de redondeo e inmovilidad histórica.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-23_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
