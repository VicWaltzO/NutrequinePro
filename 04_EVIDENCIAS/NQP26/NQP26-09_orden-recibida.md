# ORDEN DE EJECUCIÓN CODEX · NQP26-09

**Tema:** UX-02 · Advertencia perceptible de clientes homónimos/duplicados

**Prioridad del plan maestro:** P1 · **Depende de:** NQP26-01 (ya integrada). **No depende de NQP26-08.**

**Ámbito autorizado:** desarrollo y pruebas locales con datos sintéticos, documentación, commits y PR en borrador. **Prohibido fusionar, desplegar o operar bases reales.**

## 0. Inspección previa obligatoria

1. Leer `app/AGENTS.md` y las reglas aplicables; cotejar `origin/main`, estado de PR #19 y ramas existentes, sin asumir que PR19 ya fue fusionado. Crear worktree y rama **independiente desde `main` actual**, p. ej. `codex/nqp26-09-clientes-homonimos`.
2. Leer tarea fuente `Kit/02_TAREAS/NQP26-09.md` y UX-02 de `Kit/01_FUENTES/A_BACKLOG_UX_LOGISTICA_v1.1.md`, y revisar contratos de 01/T03. Conservar la semántica del cliente y su historial.
3. Inspeccionar archivos efectivos, no solo los previstos: `app/client/admin/SimpleForm.tsx`, `app/features/clientes/components/CustomerFields.tsx`, `app/features/ventas/components/SaleForm.tsx` (creación rápida), `app/shared/domain/core.mjs` (`normalize`), `app/features/configuracion/domain/commands.mjs` (`customerSave`), `app/lib/master-command-contracts.mjs`, `app/lib/application-store.mjs`, `app/lib/persistence.mjs`, UI de la ficha de cliente, tipos y tests. Documentar el diagnóstico con rutas existentes y riesgos.

## 1. Contrato de negocio

- Detección durante escritura, **junto al campo Nombre**, de candidatos de coincidencia exacta normalizada y semejanza aproximada. Mostrar sus nombres reales y un acceso de consulta cuando la ruta UI lo permita de forma segura; no inventar personas ni fusionar clientes.
- Normalización de comparación: mayúsculas/minúsculas, acentos, espacios repetidos y puntuación pertinente, sin alterar el nombre original persistido. Diseñar la similitud de forma **determinista, explicable y con falsos positivos controlados**. Distinguir etiquetas «mismo nombre normalizado» de «nombre similar».
- Confirmación explícita «Confirmo que es un cliente diferente con nombre similar», sin premarcar, antes de guardar cuando exista advertencia. La selección de nombre nuevo reinicia la confirmación si cambian candidatos o el nombre. Excluir el mismo `id` durante una edición; no excluir otro homónimo solo por compartir datos.
- **Servidor como autoridad:** nunca aceptar una operación que requiera confirmación si `confirm_duplicate !== true`. Comprobar de nuevo los candidatos en el estado transaccional actualizado y rechazar sin efectos cuando aparezcan nuevos candidatos no reconocidos o el formulario tenga información obsoleta. La validación debe cubrir la edición y la creación rápida por venta, no solo SimpleForm.
- El cliente puede ser homónimo legítimo. La confirmación no convierte dos fichas en una, no reescribe sus nombres originales, no altera sedes ni ventas históricas y no cambia restricciones de permisos.
- Mantener `request_id` / replay T03, revisión optimista y rollback SQL. En carrera de dos operadores, el segundo debe ver una respuesta explícita y reconciliar su confirmación, nunca guardar silenciosamente un duplicado imprevisto.

## 2. Plan técnico mínimo

1. **Matcher puro de dominio**, compartido por server y UI; separar normalización de nombre para búsqueda del `normalize` general si ese cambio pudiera causar regresiones en productos/sedes. Documentar criterio aproximado (p. ej. pequeñas erratas, orden de tokens) y frontera de falsos positivos; no dependencias externas sin justificación.
2. **Ubicación visual:** actualmente `SimpleForm` renderiza `input("name", "Nombre")` antes de `CustomerFields`, y la casilla aparece al final de `CustomerFields`, después de sedes. Mover/insertar la advertencia justo bajo el campo sin duplicar controles ni perjudicar otras variantes del formulario. Debe ser perceptible antes de hacer scroll, clara en 390/1440px, teclado/foco y accesibilidad (`aria-describedby`/`role=status` según semántica, no avisos repetitivos intrusivos).
3. **Creación rápida:** `SaleForm` contiene otro control de duplicidad. Usar el mismo matcher y contrato de confirmación o documentar por qué no es posible; no hacer que `SimpleForm` sea seguro y la creación rápida lo eluda.
4. **Backend:** `CUSTOMER_SAVE` comprueba coincidencias exactas y similares sobre el mismo estado clonado de la operación; la confirmación boolean estricta y la revalidación de concurrencia deben operar antes de mutaciones. No bloquear automáticamente homónimos confirmados.
5. Preservar identificación/RUC y cualquier campo contable, vínculos cliente-sede, búsquedas, registro de actividad, auditoría y operaciones de datos maestros anteriores.
6. No crear tablas, migraciones, permisos ni rutas nuevas salvo demostración de necesidad. Si se precisa un identificador de candidatos reconocidos o versión de revisión, diseñar payload aditivo y prueba de compatibilidad con clientes existentes; documentar por qué no alcanza la revisión optimista.

## 3. Pruebas y aceptación

La matriz CSV adjunta tiene **24 escenarios iniciales, todos pendientes**. Como mínimo probar:

- exactitud con acentos, mayúsculas, espacios y puntuación; normalización no destructiva; casos cercanos y negativos razonables;
- creación / edición propia / edición ajena / inactivos / múltiples candidatos;
- confirmación ausente, falsa, inválida, verdadera y cambio de nombre tras confirmar;
- creación rápida desde Ventas frente a formulario Clientes;
- carrerras entre dos conexiones SQLite, por dos actores HTTP, revisión obsoleta/reintento, replay T03, rollback y auditoría sin escrituras parciales;
- navegación accesible, claro/oscuro, 390/1440, reporte de diferencias UI, E2E ordinarias;
- regresiones completas `verify`, `test:e2e`, CI en SHA final. Mantener los `todo` y demás resultados según evidencia actual, **sin inventar cifras anticipadas**.

## 4. Gobierno de entrega

1. Antes de cambiar código: `NQP26-09_DIAGNOSTICO.md` y matriz con métodos, riesgos y escenarios; tests rojos cuando corresponda.
2. Documentar los comandos de pruebas, salidas, fallos anteriores y correcciones. Los logs y capturas sintéticas van a `04_EVIDENCIAS`; no se añaden bases ni secretos al PR.
3. Guardar `03_REPORTES/NQP26-09_REPORTE.md`, la matriz final y entrada en `05_BITACORA/REGISTRO_TAREAS.csv`; versionar resumen seguro en `app/docs/actualizacion-seguridad/` según `AGENTS.md`.
4. Commit y push de rama separada; abrir PR **DRAFT** hacia base verificada. No fusionar. Solicitar a un Codex **sin contexto de implementación** revisión de todos los archivos y riesgos P0–P2; corregir defectos y ejecutar pruebas de nuevo.
5. Entregar al responsable: informe, matriz, decisión de normalización/matcher y resultado de revisión independiente. Reservas empresariales siguen deshabilitadas; NQP26-09 no modifica su activación.

## Criterio de aceptación

Una coincidencia debe ser notable bajo Nombre; la decisión de crear un homónimo debe ser explícita, consciente y auditada. Ninguna carrera puede permitir una duplicación accidental silenciosa. Tampoco deben rechazarse automáticamente personas distintas con nombres semejantes.
