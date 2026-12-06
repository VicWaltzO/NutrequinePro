# NQP26-21 · Corte histórico: compras previas y saldos sin doble conteo

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 7 • Microinsumos  
**Área:** Historificación  
**Referencias principales:** R07, R53  
**Depende de:** NQP26-20  
**Rama sugerida:** `codex/nqp26-21-corte-historico-compras-prev` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Permitir reconstruir compras y gastos faltantes ANTERIORES al corte y declarar stock físico actual una sola vez; sin reconstruir consumos pasados.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-21_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Compra anterior a corte no incrementa stock de arranque.
- [ ] No duplicar gastos ya presentes.
- [ ] Producciones y costos históricos quedan intactos.
- [ ] Mecanismo de corte identificable, auditable e idempotente.
- [ ] Ensayo de importar la misma compra dos veces no altera cifras.

## Pruebas obligatorias orientativas

- [ ] Integración de reconstrucción sintética antes/después de fecha corte.
- [ ] Ensayo respaldo-restauración sin pérdida histórica.

## Notas particulares

La decisión final de R53 es reconstrucción histórica selectiva, no la antigua opción A.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-21_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
