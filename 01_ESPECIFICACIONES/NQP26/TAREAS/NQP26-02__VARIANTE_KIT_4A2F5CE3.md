# NQP26-02 · Un único renglón por producto compatible al pulsar tarjetas

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 1 • Ventas  
**Área:** Formulario ventas  
**Referencias principales:** VENTA-01  
**Depende de:** NQP26-01  
**Rama sugerida:** `codex/nqp26-02-un-unico-renglon-por-product` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Cada pulsación repetida añade una unidad a la misma línea compatible, sin multiplicar formularios.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-02_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cinco pulsaciones → una línea, cantidad 5.
- [ ] La edición manual de cantidad persiste al volver a pulsar.
- [ ] No sobrescribe precio ni peso unitario editados.
- [ ] Los frascos siguen siendo frascos, no sacos.
- [ ] El servidor impide duplicados accidentales incompatibles.

## Pruebas obligatorias orientativas

- [ ] Unitarias del componente y cálculo de totales.
- [ ] E2E en venta con sacos, CascoPlus+ y reapertura.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-02_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
