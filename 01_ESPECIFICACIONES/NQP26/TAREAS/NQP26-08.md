# NQP26-08 · Aviso global de pedidos pendientes por producto y unidad

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 3 • Alertas  
**Área:** Banner global ventas  
**Referencias principales:** ALERTA-01, R20  
**Depende de:** NQP26-05  
**Rama sugerida:** `codex/nqp26-08-aviso-global-de-pedidos-pend` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Franja persistente con pedidos pendientes y faltantes netos: sacos fabricables separados de frascos por abastecer.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-08_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] No duplicar reservas en el conteo.
- [ ] Varios pedidos se agrupan en un aviso.
- [ ] CascoPlus+ aparece en frascos, fuera de sacos por fabricar.
- [ ] Permanece al navegar y recargar, desaparece al cubrir.
- [ ] No bloquea botones ni carece de etiqueta textual.

## Pruebas obligatorias orientativas

- [ ] Unitarias de agregación y unidades físicas.
- [ ] E2E navegación/recarga y actualización después de entrada.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-08_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
