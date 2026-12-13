# NQP26-30 · Cierre del molino con sacos reales y merma estimada

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 10 • Producción  
**Área:** Ingreso a inventario comercial  
**Referencias principales:** R13, R14, R15, R16, R17, R18, R35, R36  
**Depende de:** NQP26-29  
**Rama sugerida:** `codex/nqp26-30-cierre-del-molino-con-sacos-` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

El molino comunica al final del lote sacos completos por producto; el sistema calcula rendimiento real y merma equivalente estimada.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-30_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] No crear entrada por sacos incompletos ni recepción parcial.
- [ ] 40 esperados, 39/38 reales: saldo comercial solo de completos.
- [ ] Merma en kg etiquetada estimación, no pesaje exacto.
- [ ] Molino es lugar de producción y almacenamiento; no traslado ficticio.
- [ ] Cierre duplicado no vuelve a ingresar sacos.

## Pruebas obligatorias orientativas

- [ ] Integración de cierre único, lotes con distintos rendimientos y reintentos.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-30_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
