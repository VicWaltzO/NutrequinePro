# NQP26-35 · Corregir compras sin duplicar gastos ni saldos

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 12 • Correcciones  
**Área:** Compras e inventario  
**Referencias principales:** R49  
**Depende de:** NQP26-22, NQP26-23  
**Rama sugerida:** `codex/nqp26-35-corregir-compras-sin-duplica` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Editar 25 kg→20 kg y precios de factura con reajuste auditable, protegiendo costos cerrados y el gasto vinculado.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-35_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cambiar línea modifica diferencia neta de inventario.
- [ ] Gasto del comprobante permanece único.
- [ ] Si salida posterior impide corrección directa, exigir rectificación compatible.
- [ ] Costos de transacciones cerradas no se reescriben.

## Pruebas obligatorias orientativas

- [ ] Integración compra usada parcialmente, ajuste imposible y doble reintento.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-35_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
