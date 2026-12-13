# NQP26-37 · Matriz de permisos y auditoría de operaciones sensibles

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 13 • Alertas  
**Área:** Seguridad funcional  
**Referencias principales:** R05, R48  
**Depende de:** NQP26-05, NQP26-25, NQP26-34, NQP26-35  
**Rama sugerida:** `codex/nqp26-37-matriz-de-permisos-y-auditor` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Validar en servidor roles y eventos auditados para sustituciones, correcciones, compras y reservas; ninguna pantalla permite saltarse protección.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-37_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Operario y administrador pueden ejecutar acciones acordadas y autorizadas.
- [ ] Rechazos no mutan BD, saldos, revisión ni auditoría de éxito.
- [ ] Historial muestra antes/después, autor y acciones.
- [ ] No registrar datos empresariales sensibles en GitHub.

## Pruebas obligatorias orientativas

- [ ] Matriz HTTP positiva/negativa y regresión de T01.
- [ ] Pruebas de doble envío e integridad transaccional.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-37_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
