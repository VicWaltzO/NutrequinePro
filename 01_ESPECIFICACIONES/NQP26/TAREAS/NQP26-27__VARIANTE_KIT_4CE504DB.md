# NQP26-27 · Asignación manual de insumos a órdenes pendientes

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 9 • Fórmulas y preparación  
**Área:** Reserva microinsumos  
**Referencias principales:** R11, R12  
**Depende de:** NQP26-26  
**Rama sugerida:** `codex/nqp26-27-asignacion-manual-de-insumos` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Si la compra no alcanza para varias órdenes pendientes, el operador decide qué orden atender, diferenciando reservar de consumir.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-27_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] No asignación automática por antigüedad de micros.
- [ ] Asignación manual no consume material aún.
- [ ] No comprometer dos veces los mismos kg.
- [ ] Revertir asignación libera existencia reservable y conserva auditoría.

## Pruebas obligatorias orientativas

- [ ] Integración con dos órdenes que compiten por el mismo microinsumo.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-27_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
