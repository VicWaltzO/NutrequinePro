# NQP26-24 · Dos fórmulas de núcleos, activas e históricas

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 9 • Fórmulas y preparación  
**Área:** Formulaciones micro  
**Referencias principales:** Contrato transversal / QA general  
**Depende de:** NQP26-20  
**Rama sugerida:** `codex/nqp26-24-dos-formulas-de-nucleos-acti` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Mantener una fórmula rosada y otra compartida amarillo/verde, con versiones, consumo por kg/núcleo y acceso separado al historial.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-24_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Se soportan dos fórmulas activas, historial inmutable.
- [ ] Dosis kg por núcleo exacta sin redondeos prematuros.
- [ ] Reemplazos generan nueva versión, no cambian producción pasada.
- [ ] Vista normal lista solo activas; historial es consultable.

## Pruebas obligatorias orientativas

- [ ] Unitarias de fórmula, versionado y dosis decimal.
- [ ] E2E de historial y uso de versión antigua.

## Notas particulares

No confundir con cuatro fórmulas de MACROS ya existentes; deben conservarse sin reescritura.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-24_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
