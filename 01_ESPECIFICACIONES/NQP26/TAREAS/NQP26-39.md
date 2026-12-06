# NQP26-39 · Mostrar fórmulas de macroinsumos activas e historial separado

**Estado:** Pendiente · **Prioridad:** P2 · **Fase:** 13 • Alertas  
**Área:** Historial de macros  
**Referencias principales:** R40  
**Depende de:** NQP26-01  
**Rama sugerida:** `codex/nqp26-39-mostrar-formulas-de-macroins` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Conservar el versionado macro existente y filtrar en la vista principal las activas, dejando versiones anteriores en un historial accesible.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-39_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Ninguna fórmula histórica se altera.
- [ ] Cada tipo mantiene su única versión activa según reglas actuales.
- [ ] La navegación al historial no afecta cálculos del molino.

## Pruebas obligatorias orientativas

- [ ] Regresión sobre cuatro fórmulas macro existentes.
- [ ] E2E de vista activa e historial.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-39_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
