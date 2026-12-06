# NQP26-14 · Orden A–Z automático en todos los desplegables nominales

**Estado:** Pendiente · **Prioridad:** P2 · **Fase:** 5 • UX transversal  
**Área:** Selectores de todos los módulos  
**Referencias principales:** UX-07  
**Depende de:** NQP26-13  
**Rama sugerida:** `codex/nqp26-14-orden-az-automatico-en-todos` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Aplicar utilidad reutilizable es-PE por etiqueta visible, preservando placeholders, grupos y valores seleccionados.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-14_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Cobertura completa de matriz de selectores nominales.
- [ ] Producto 2 antes de Producto 10.
- [ ] Carga asíncrona y edición incorporan opciones en orden.
- [ ] Meses y estados lógicos conservan secuencia.
- [ ] IDs enviados al servidor nunca cambian por reordenar.

## Pruebas obligatorias orientativas

- [ ] Unitarias de Intl.Collator y agrupaciones.
- [ ] E2E con teclado, edición, recargas y navegación móvil.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-14_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
