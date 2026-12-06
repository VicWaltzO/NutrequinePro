# NQP26-40 · Auditoría final, documentación de GitHub y entrega local

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 14 • Cierre  
**Área:** QA y entrega  
**Referencias principales:** Contrato transversal / QA general  
**Depende de:** NQP26-03, NQP26-05, NQP26-07, NQP26-08, NQP26-10, NQP26-12, NQP26-14, NQP26-15, NQP26-16, NQP26-17, NQP26-18, NQP26-19, NQP26-21, NQP26-22, NQP26-25, NQP26-30, NQP26-31, NQP26-32, NQP26-33, NQP26-34, NQP26-35, NQP26-36, NQP26-37, NQP26-38, NQP26-39  
**Rama sugerida:** `codex/nqp26-40-auditoria-final-documentacio` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Comprobar el conjunto integrado y documentarlo para entrega al responsable externo sin tocar servidores, dominios o datos productivos.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-40_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cada requisito tiene tarea, prueba ejecutada o bloqueo explícito.
- [ ] Reportes locales por tarea y copia sanitizada en PR de GitHub.
- [ ] Sin datos privados en distribuciones, PR ni adjuntos.
- [ ] Pruebas integrales, E2E, tipos, lint, build, empaquetado y migraciones ensayadas en copia.
- [ ] No fusionar por cuenta propia ni declarar despliegue realizado.

## Pruebas obligatorias orientativas

- [ ] Pruebas de escenarios C01-C25 y R01-R54 aplicables.
- [ ] Revisión manual de pendientes, finanzas, inventario y roles.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-40_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
