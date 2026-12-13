# NQP26-12 · Ordenamiento tipado y accesible en todas las tablas

**Estado:** Pendiente · **Prioridad:** P2 · **Fase:** 5 • UX transversal  
**Área:** Tablas de todos los módulos  
**Referencias principales:** UX-01  
**Depende de:** NQP26-11  
**Rama sugerida:** `codex/nqp26-12-ordenamiento-tipado-y-accesi` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Orden ascendente/descendente coherente en el conjunto completo filtrado, con comparación adecuada al valor real y no al texto formateado.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-12_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cubrir cada tabla elegible de la matriz, sin excepción silenciosa.
- [ ] Dinero, cantidades, fechas, estados y tildes comparan correctamente.
- [ ] No ordenar solo la página descargada.
- [ ] Nulos y empates resueltos de modo estable.
- [ ] Encabezado usa aria-sort y teclado; columnas de acción sin orden ficticio.

## Pruebas obligatorias orientativas

- [ ] Unitarias de collator/nulos/monedas/fechas/estados.
- [ ] E2E por módulo, filtros, paginación y accesibilidad.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-12_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
