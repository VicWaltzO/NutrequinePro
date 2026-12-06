# NQP26-10 · Elección de sede ajena con vinculación optativa

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 4 • Datos maestros  
**Área:** Clientes/Ventas  
**Referencias principales:** UX-03  
**Depende de:** NQP26-09  
**Rama sugerida:** `codex/nqp26-10-eleccion-de-sede-ajena-con-v` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Permitir seleccionar una sede no habitual y ofrecer vincularla para el futuro o usarla solo en esa venta.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-10_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] «Solo esta venta» no altera fichas de cliente.
- [ ] «Vincular sede» requiere confirmación real.
- [ ] El servidor valida permisos y no duplica relación.
- [ ] Históricos conservan sede con que se registraron.

## Pruebas obligatorias orientativas

- [ ] Unitarias de selector/contexto.
- [ ] Integración de vinculación y venta aislada.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-10_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
