# NQP26-38 · Alertas globales minimalistas, agrupadas y apilables

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 13 • Alertas  
**Área:** Sistema transversal  
**Referencias principales:** ALERTA-01, R20, R51  
**Depende de:** NQP26-08, NQP26-36  
**Rama sugerida:** `codex/nqp26-38-alertas-globales-minimalista` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Coordinar franjas globales de pedidos de venta y de microinsumos por categoría, agrupando incidencias del mismo tipo sin superponerlas.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-38_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Ocho micros bajo mínimo: una franja, ocho detalles.
- [ ] Pendientes de venta se presentan en categoría distinta.
- [ ] Varias categorías apilables sin bloquear controles.
- [ ] Persistencia al navegar o recargar y desaparición al resolver.

## Pruebas obligatorias orientativas

- [ ] E2E de coexistencia y resolución de avisos.
- [ ] Accesibilidad y pruebas móvil.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-38_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
