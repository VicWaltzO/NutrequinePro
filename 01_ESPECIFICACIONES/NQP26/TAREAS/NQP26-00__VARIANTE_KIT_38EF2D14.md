# NQP26-00 · Fotografía del repositorio y decisión de punto de partida

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 0 • Preparación  
**Área:** Gobierno  
**Referencias principales:** Contrato transversal / QA general  
**Depende de:** Ninguna  
**Rama sugerida:** `codex/nqp26-00-fotografia-del-repositorio-y` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Verificar el estado verdadero de main, ramas, PR, documentos AGENTS.md, esquema, migraciones, pruebas y diferencias frente a los dos textos adjuntos. No implementar negocio en este paso.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-00_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Anotar SHA de la rama base, fecha, Node y comandos reales del repositorio.
- [ ] Listar PR abiertos/cerrados y trabajos ya integrados sin duplicarlos.
- [ ] Dibujar mapa actual de módulos, movimientos, pagos, reservas y costos.
- [ ] Detectar conflictos y decisiones abiertas, especialmente descuento al registrar versus reservas y stock comercial de frascos.
- [ ] Crear matriz requisito → archivos comprobados → pruebas → tarea propuesta.

## Pruebas obligatorias orientativas

- [ ] Ejecutar suite base tal como permita el proyecto, sin reinterpretar fallos.
- [ ] Verificar que el árbol de trabajo se encuentre limpio o aislar cambios locales existentes.

## Notas particulares

No confundir el ZIP antiguo mencionado en R53 con main actualizado. Mantener T00–T12 fuera de esta nueva numeración.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/NQP26-00_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
