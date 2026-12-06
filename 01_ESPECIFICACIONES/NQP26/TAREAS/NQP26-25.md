# NQP26-25 · Sustitución aprobada de ingredientes y consumo mixto

**Estado:** Pendiente · **Prioridad:** P1 · **Fase:** 9 • Fórmulas y preparación  
**Área:** Sustituciones  
**Referencias principales:** R01, R02, R03, R04, R05, R28, R52  
**Depende de:** NQP26-24, NQP26-28  
**Rama sugerida:** `codex/nqp26-25-sustitucion-aprobada-de-ingr` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Una tanda puede registrar primeros núcleos con un insumo y siguientes con otro, actualizando las dos fórmulas futuras solo con dosis aprobadas.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-25_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Registro exacto por grupo: 10 colina + 10 biocolina, sin combinarlos como ficha única.
- [ ] Versiones futuras de ambas fórmulas con dosis propias aprobadas.
- [ ] Orden pendiente solicita confirmación para adoptar fórmula nueva.
- [ ] Orden concluida no cambia consumos.
- [ ] Operario y administrador autorizados; auditoría de autor y motivo.

## Pruebas obligatorias orientativas

- [ ] Integración de 10+10, sustitución sobre orden abierta y cerrada.
- [ ] Rechazo a dosis no aprobadas o permiso inválido.

## Notas particulares

La sustitución NO implica equivalencia automática por kilo entre formulaciones comerciales.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-25_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
