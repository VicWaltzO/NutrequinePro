# NQP26-32 · Cobro teórico y real del molino: ajustes por diferencia

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 11 • Costos  
**Área:** Producción/cobros molino  
**Referencias principales:** R39, R40, R41  
**Depende de:** NQP26-29  
**Rama sugerida:** `codex/nqp26-32-cobro-teorico-y-real-del-mol` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Preservar la funcionalidad existente; «Cobro real» empieza como copia editable del teórico y registra importes reales de macros y servicio.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-32_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] S/250 por tonelada encargada según regla comercial, no por sacos obtenidos.
- [ ] Cobro real precargado con valores teóricos.
- [ ] Operador cambia solo celdas diferentes, sin un tercer modo.
- [ ] Ingresos y gastos reales no se multiplican por reprocesos.

## Pruebas obligatorias orientativas

- [ ] Unitarias con diferencias de cantidad y precio.
- [ ] Regresión de formularios y cálculos actuales.

## Notas particulares

No reescribir el módulo si ya cumple. Registrar evidencia de comportamiento previamente existente.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-32_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
