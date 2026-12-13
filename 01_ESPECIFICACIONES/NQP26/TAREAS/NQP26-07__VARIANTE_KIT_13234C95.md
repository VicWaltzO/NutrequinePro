# NQP26-07 · Simplificar bloque Entrega sin confundir disponibilidad

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 3 • Flujo de venta  
**Área:** Ventas UI  
**Referencias principales:** LOG-02  
**Depende de:** NQP26-05, NQP26-06  
**Rama sugerida:** `codex/nqp26-07-simplificar-bloque-entrega-s` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Separar cabecera de fechas, información de entrega, avisos de existencias y vínculo a lote sin destruir funciones existentes.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-07_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] No se exige marcar «venta futura» para guardar pendiente.
- [ ] Se distingue pendiente por stock, lista por stock y entregada.
- [ ] No se presume entrega física.
- [ ] Vínculo de lote histórico conserva su comportamiento.
- [ ] Vista compacta y accesible en móvil.

## Pruebas obligatorias orientativas

- [ ] E2E de venta sin stock, estados, lote y pago.
- [ ] Revisión visual local escritorio/móvil.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-07_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
