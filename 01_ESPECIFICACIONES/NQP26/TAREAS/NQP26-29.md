# NQP26-29 · Orden única de jornada con tres productos diferenciados

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 10 • Producción  
**Área:** Órdenes multi-producto  
**Referencias principales:** R54  
**Depende de:** NQP26-28  
**Rama sugerida:** `codex/nqp26-29-orden-unica-de-jornada-con-t` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Una sola orden permite Potripregnant, Nutrelin y Hi Performance a la vez, pero preserva fórmulas, pesos, costos y rendimientos por producto.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-29_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cabecera única por jornada con renglones independientes por producto.
- [ ] Cada línea conoce cantidad y fórmula aplicable.
- [ ] No fusionar consumos ni merma entre productos.
- [ ] Compatibilidad con órdenes antiguas de un solo producto.

## Pruebas obligatorias orientativas

- [ ] Integración de tres productos y retrocompatibilidad.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-29_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
