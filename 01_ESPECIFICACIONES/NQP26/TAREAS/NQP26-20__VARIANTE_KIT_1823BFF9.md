# NQP26-20 · Catálogo de microinsumos y saldo inicial real

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 7 • Microinsumos  
**Área:** Microinsumos e inventario  
**Referencias principales:** R06, R07, R08, R32, R52  
**Depende de:** NQP26-01  
**Rama sugerida:** `codex/nqp26-20-catalogo-de-microinsumos-y-s` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Crear o adaptar catálogo de insumos independientes, cantidades físicas en kg y un almacén de micros; cargar saldo real sin suponer tara fija.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-20_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Inventario soporta los 17 ingredientes y nuevos sin identidades inventadas.
- [ ] Colina/biocolina fichas separadas.
- [ ] Saldo inicial fechado y trazable, basado en cantidad real o estimada.
- [ ] Precio inicial conocido, sin registros automáticos de caducidad.
- [ ] No se asume un peso fijo por saquito de núcleo.

## Pruebas obligatorias orientativas

- [ ] Validación de cantidades decimales y unidades.
- [ ] Alta, edición e inventario inicial con datos inventados.

## Notas particulares

Dosis reales solo se registran cuando haya receta autorizada; la tarea puede cerrarse con funcionalidad sin datos reales.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-20_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
