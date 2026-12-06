# NQP26-26 · Preparaciones pendientes por faltantes, sin consumo ficticio

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 9 • Fórmulas y preparación  
**Área:** Órdenes de preparación  
**Referencias principales:** R10, R11, R28  
**Depende de:** NQP26-20, NQP26-24  
**Rama sugerida:** `codex/nqp26-26-preparaciones-pendientes-por` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Poder guardar la intención de preparar núcleos cuando falta materia prima sin confirmarla como terminada.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-26_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Orden en estado pendiente sin salida del inventario.
- [ ] Mostrar faltantes reales, cantidad y receta referenciada.
- [ ] Al ingresar compras se informa que puede reanudarse.
- [ ] Los núcleos ya realizados conservan fórmula aplicada.

## Pruebas obligatorias orientativas

- [ ] Transiciones pendiente/reanudación y ausencia de consumo falso.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-26_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
