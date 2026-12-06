# NQP26-22 · Compras multirrenglón y gasto único al contado

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 8 • Compras  
**Área:** Compras/Gastos/Stock  
**Referencias principales:** R29, R30, R31, R50  
**Depende de:** NQP26-21, NQP26-23  
**Rama sugerida:** `codex/nqp26-22-compras-multirrenglon-y-gast` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Una factura puede incluir varios microinsumos; guardar stock, valoración y un gasto ligado en una operación, con transporte independiente.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-22_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Una compra con n líneas produce un solo gasto de compra.
- [ ] El costo por artículo se conserva y el stock aumenta una sola vez.
- [ ] Todo al contado, sin cuentas por pagar nuevas.
- [ ] Flete registrado como gasto logístico separado.
- [ ] Transacción fallida revierte movimiento y gasto.

## Pruebas obligatorias orientativas

- [ ] Integración por factura multirrenglón y reintento.
- [ ] Pruebas de permisos, invalidaciones y duplicados.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-22_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
