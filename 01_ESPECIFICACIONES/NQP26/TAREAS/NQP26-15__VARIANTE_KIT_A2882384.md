# NQP26-15 · Trasladar catálogo Productos a Inventario con alta y edición

**Estado:** Pendiente · **Prioridad:** P2 · **Fase:** 5 • Catálogo  
**Área:** Inventario/Configuración  
**Referencias principales:** UX-06  
**Depende de:** NQP26-01  
**Rama sugerida:** `codex/nqp26-15-trasladar-catalogo-productos` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Usar el mismo catálogo al moverlo de Configuración a Inventario; habilitar creación/edición con validación y autorización real.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-15_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Inventario contiene Stock actual | Movimientos | Productos.
- [ ] Productos nuevos y existentes muestran unidad, modalidad e imagen vigente.
- [ ] 25 kg, BASE 50 kg, CascoPlus+ frasco 2,2 kg conservados.
- [ ] Editar precio no reescribe ventas antiguas.
- [ ] No crear catálogo paralelo ni borrar relaciones históricas.

## Pruebas obligatorias orientativas

- [ ] API/contratos de catálogo, permisos y snapshot de venta.
- [ ] E2E alta/edición y navegación.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-15_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
