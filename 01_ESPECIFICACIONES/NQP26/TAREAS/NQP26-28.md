# NQP26-28 · Confirmación de núcleos reales y descuento de 17 consumos

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 10 • Producción  
**Área:** Consumo de micros  
**Referencias principales:** R33, R34, R42, R43  
**Depende de:** NQP26-23, NQP26-24, NQP26-26, NQP26-27  
**Rama sugerida:** `codex/nqp26-28-confirmacion-de-nucleos-real` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Al confirmar se deducen automáticamente dosis aprobadas × cantidad realmente terminada; sin hoja de dosificación ni 17 casillas por núcleo.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-28_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Orden plan 20 y ejecuta 12: consume 12 y cierra; 8 extras en orden nueva.
- [ ] Consumo registrado una sola vez aun tras reintento.
- [ ] Costo de núcleo actualizado con mezcla real y promedio vigente.
- [ ] No hay inventario comercial permanente de núcleos intermedios.
- [ ] No generar PDF de dosificación ni exigir pesaje por saquito.

## Pruebas obligatorias orientativas

- [ ] Unitarias de dosis pequeñas, cantidades decimales y costos.
- [ ] Integración confirmar/reintentar/corregir y conservar históricos.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-28_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
