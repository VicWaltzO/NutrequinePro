# NQP26-04 · Motor transaccional de venta con reservas y faltantes

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 2 • Integridad comercial  
**Área:** Ventas e inventario  
**Referencias principales:** LOG-03, R19, R21, R22, R26  
**Depende de:** NQP26-01, NQP26-06  
**Rama sugerida:** `codex/nqp26-04-motor-transaccional-de-venta` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Registrar ventas normales y pendientes sin inventario negativo, separando unidades disponibles, comprometidas y faltantes. Mantener el comportamiento financiero existente.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-04_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] 35 disponibles, 40 pedidos → 35 comprometidos y 5 pendientes.
- [ ] Dos pedidos simultáneos no comprometen la misma unidad.
- [ ] Stock suficiente no genera pendiente.
- [ ] Venta pendiente admite adelanto, pago parcial y crédito.
- [ ] Reintentar una escritura no duplica movimiento, pago ni reserva.
- [ ] Aclarar en documento cómo conviven el descuento al registrar y la reserva parcial.

## Pruebas obligatorias orientativas

- [ ] Integración de API y persistencia con concurrencia.
- [ ] Pruebas de ventas normales, pendientes, anulación y no negativos.

## Notas particulares

No extrapolar la semántica histórica de «venta futura» sin inspección; el estado de entrega es independiente.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-04_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
