# NQP26-18 · Descuento de núcleos mostrado solo como casilla

**Estado:** Pendiente · **Prioridad:** P3 · **Fase:** 6 • Acabados  
**Área:** Núcleos UI  
**Referencias principales:** UX-05  
**Depende de:** NQP26-28  
**Rama sugerida:** `codex/nqp26-18-descuento-de-nucleos-mostrad` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Conservar etiqueta de columna y ocultar texto repetido por fila sin alterar el descuento real.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-18_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] En «Descuento S/» queda solo checkbox visible.
- [ ] Cada casilla tiene nombre accesible específico.
- [ ] Importes y registro conservados idénticos.

## Pruebas obligatorias orientativas

- [ ] Regresión visual y unitarias de descuento.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-18_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
