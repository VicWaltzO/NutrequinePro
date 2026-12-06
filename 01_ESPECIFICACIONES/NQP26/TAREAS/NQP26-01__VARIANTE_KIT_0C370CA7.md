# NQP26-01 · Diseño verificable de invariantes y pruebas de no regresión

**Estado:** Pendiente · **Prioridad:** P0 · **Fase:** 0 • Preparación  
**Área:** Contrato de dominio  
**Referencias principales:** Contrato transversal / QA general  
**Depende de:** NQP26-00  
**Rama sugerida:** `codex/nqp26-01-diseno-verificable-de-invari` (solo después de confirmar rama base real)

## Resultado esperado, en lenguaje de negocio

Especificar qué significa cada cantidad y en qué momento se registra: físico, comprometido, reservable, consumido, gasto y costo histórico. Probar estados antes de cambios de interfaz.

## Trabajo de Codex

1. Leer la fuente A y B indicada y examinar código efectivo de la rama elegida. No deducir implementación por la especificación.
2. Documentar antes de editar: comportamiento que ya existe, brecha concreta, archivos realmente afectados y riesgos de regresión.
3. Proponer solución mínima compatible con contratos, roles, historial, concurrencia y unidades del sistema.
4. Implementar exclusivamente este alcance; mantener cambios cruzados documentados y limitados.
5. Ejecutar controles del repositorio y dejar constancia de los comandos y resultados REALES.
6. Guardar el reporte local bajo `03_REPORTES/../../../03_REPORTES/NQP26/../../../03_REPORTES/NQP26/NQP26-01_REPORTE.md` y un resumen sin información privada en el repositorio, vinculados al PR o issue.
7. Abrir PR independiente hacia la base revisada, en borrador si procede; **NO fusionar**, no desplegar y no trabajar con datos empresariales reales.

## Criterios de aceptación

- [ ] Tabla de estados y transiciones sin ambigüedades.
- [ ] Reglas para reintentos, ediciones concurrentes y transacciones atómicas.
- [ ] Escenarios con datos sintéticos, respaldo y restauración en copia.
- [ ] Diferenciar unidades saco de 25/50 kg y frasco de 2,2 kg.
- [ ] Acreditar que no se reescriben documentos anteriores por cambios nuevos.

## Pruebas obligatorias orientativas

- [ ] Prueba inicial de invariantes en dominio/servidor.
- [ ] Ensayo de duplicación por reintentos y doble confirmación.

## Notas particulares

Documento conceptual: no imponer nuevas tablas cuando el sistema pueda derivar datos confiablemente.

## Registro por completar al terminar

- Diagnóstico / evidencia previa: **por completar**.
- Archivos modificados: **por completar**.
- Comandos, cantidad y resultado de pruebas: **por completar**.
- SHA base / SHA commit / PR: **por completar**.
- Reporte local: `03_REPORTES/../../../03_REPORTES/NQP26/../../../03_REPORTES/NQP26/NQP26-01_REPORTE.md`.
- Estado: **Pendiente** (solo pasar a «Completada» tras comprobar implementación, pruebas y reporte guardado).
