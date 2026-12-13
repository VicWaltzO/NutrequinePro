# NQP26-06 · Guardar fecha de entrega sin sobrescribir cambios manuales

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 2 • Integridad comercial  
**Área:** Fecha comercial y API  
**Referencias principales:** LOG-01, R25  
**Depende de:** NQP26-01  
**Rama sugerida:** `codex/nqp26-06-guardar-fecha-de-entrega-sin` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

La fecha de entrega copia la fecha de venta inicialmente y se guarda como dato independiente para ordenar las reservas.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-06_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] En venta nueva ambas fechas coinciden.
- [ ] Cambio de fecha de venta solo sincroniza si entrega no fue editada.
- [ ] Reabrir conserva fechas reales.
- [ ] Fecha válida comprobada en servidor, con tratamiento explícito de anomalías históricas.
- [ ] Cambiar fecha futura reordena solo lo legalmente redistribuible.

## Pruebas obligatorias orientativas

- [ ] Unitarias del formulario y serialización de fechas.
- [ ] Integración de persistencia y prioridad determinista.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-06_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
