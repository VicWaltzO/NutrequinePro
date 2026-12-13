# NQP26-36 · Dos clases de alertas de microinsumos

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 13 • Alertas  
**Área:** Umbral y órdenes  
**Referencias principales:** R44, R45  
**Depende de:** NQP26-20, NQP26-24, NQP26-26  
**Rama sugerida:** `codex/nqp26-36-dos-clases-de-alertas-de-mic` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Avisar tanto mínimos preventivos para 20 núcleos como insumos faltantes concretos de órdenes pendientes.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-36_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Mínimo por ingrediente activo = 20 × mayor dosis entre las dos fórmulas.
- [ ] No vigilar preventivamente sustitutos inactivos agotados como si siguieran activos.
- [ ] Faltantes por orden usan versión específica de fórmula.
- [ ] Al comprar o confirmar se actualizan avisos.

## Pruebas obligatorias orientativas

- [ ] Unitarias máximo por ingrediente, sustitución y órdenes incompletas.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-36_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
