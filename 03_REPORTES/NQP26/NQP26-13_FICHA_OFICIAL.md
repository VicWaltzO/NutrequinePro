# NQP26-13 · Inventario de todos los selectores y su orden semántico

**Estado:** Completada (inventario documental, sin implementación A–Z) · **Prioridad:** P2 · **Fase:** 5 • UX transversal  
**Área:** Inventario UI  
**Referencias principales:** UX-07  
**Depende de:** NQP26-01  
**Rama sugerida:** `codex/nqp26-13-inventario-de-todos-los-sele` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Localizar selects nativos, combobox y menús nominales, incluidos los cargados dinámicamente; documentar las excepciones naturales.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/NQP26-13_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [x] Matriz módulo → selector → etiqueta → fuente → tipo de orden.
- [x] Identificar meses, horas, estados y prioridades que NO van A–Z.
- [x] Registrar selectores agrupados y la selección persistente.

## Pruebas obligatorias orientativas

- [x] Inspección de componentes en todos los módulos.
- [x] Sin alterar la selección del usuario.

## Notas particulares

El diseño técnico final se decide tras inspección. No crear tablas o APIs supuestas.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: DIAGNOSTICO, AST, conciliación y SSR107, con límites explícitos.
- Archivos modificados: seis documentos seguros NQP26-13 en app/docs/actualizacion-seguridad; entregables completos locales en03/04/05.
- Comandos, cantidad y resultado de pruebas: verify427PASS/6TODO/0FAIL; E2E36/36PASS; validación64x23/31declaraciones; CI PR y push success.
- SHA base / SHA commit / PR: fa6a7eadb95aca1d7fc6cd434c24854a76821ec0 / 9ee058311fa1a60da613bfc277bf9e24cd0364ee / https://github.com/VicWaltzO/NutrequinePro/pull/25.
- Reporte local: `03_REPORTES/NQP26-13_REPORTE.md`.
- Estado: **Completada documentalmente**; alcance inventario comprobado, sin implementación A–Z; matriz34/34, revisión independiente cerrada y CI propia del SHA final success.
