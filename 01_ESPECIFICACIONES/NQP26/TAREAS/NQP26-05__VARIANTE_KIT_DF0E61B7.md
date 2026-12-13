# NQP26-05 · Reposición automática, prioridad de entrega y liberación

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 2 • Integridad comercial  
**Área:** Inventario comprometido  
**Referencias principales:** LOG-03, R23, R24, R27  
**Depende de:** NQP26-04  
**Rama sugerida:** `codex/nqp26-05-reposicion-automatica-priori` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Al ingresar producto terminado o mercancía directa, cubrir faltantes por fecha de entrega y desempate estable; liberar reservas tras anulación o disminución.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-05_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Orden: menor fecha de entrega, luego registro, luego ID.
- [ ] Entrada de seis unidades atiende primero pedido prioritario sin quitar reservas firmes.
- [ ] Pedido totalmente cubierto pasa a listo por stock, no entregado.
- [ ] Frascos de ingreso directo jamás se cuentan como sacos a producir.
- [ ] Editar o reabrir no duplica asignaciones.
- [ ] Cancelar redistribuye solo unidades liberables.

## Pruebas obligatorias orientativas

- [ ] Pruebas de prioridad con fecha igual, cancelación y reintentos.
- [ ] Integración de entrada por molino e ingreso directo.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-05_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
