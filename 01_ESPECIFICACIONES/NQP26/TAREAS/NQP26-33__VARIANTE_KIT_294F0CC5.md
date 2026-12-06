# NQP26-33 · Promedio ponderado de stock comercial coexistente

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 11 • Costos  
**Área:** Costeo por producto  
**Referencias principales:** R38  
**Depende de:** NQP26-05, NQP26-31  
**Rama sugerida:** `codex/nqp26-33-promedio-ponderado-de-stock-` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Cuando coexisten dos lotes de un mismo producto, calcular costo de salida por promedio ponderado conservando trazabilidad de origen.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-33_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] El promedio depende de cantidades y costos reales.
- [ ] No confundir unidades distintas al promediar.
- [ ] Venta, devolución y rectificación conservan costo histórico cuando corresponde.
- [ ] No se reetiquetan retrospectivamente lotes cerrados.

## Pruebas obligatorias orientativas

- [ ] Ejemplo de dos lotes con costo desigual y venta posterior.
- [ ] Regresión de notas de venta y balance.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-33_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
