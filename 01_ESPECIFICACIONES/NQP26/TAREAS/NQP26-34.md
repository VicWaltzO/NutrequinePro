# NQP26-34 · Rectificación segura de núcleos abiertos y cerrados

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 12 • Correcciones  
**Área:** Producción y auditoría  
**Referencias principales:** R46, R47, R48  
**Depende de:** NQP26-25, NQP26-28, NQP26-31  
**Rama sugerida:** `codex/nqp26-34-rectificacion-segura-de-nucl` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Permitir corregir errores ordinarios mientras está abierta la orden y rectificar órdenes cerradas mediante compensaciones auditables.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-34_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Corregir 20→18 devuelve diferencia si aún es legal.
- [ ] Cierre con venta no reescribe costos/movimientos históricos.
- [ ] Cambios conservan antes/después, autor, motivo y fecha.
- [ ] Operario y administrador pueden corregir bajo permisos validados.
- [ ] Nunca retornar stock negativo o saldo imposible.

## Pruebas obligatorias orientativas

- [ ] Pruebas de compensación, orden vendida, reintento y reversión.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-34_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
