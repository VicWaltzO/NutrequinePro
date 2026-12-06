# NQP26-10 · ORDEN DE EJECUCIÓN PARA CODEX
**Área:** Clientes / Ventas · **Prioridad:** P1 · **Objetivo:** sede no vinculada, uso puntual o asociación explícita.
**Fuentes normativas:** `Kit/02_TAREAS/NQP26-10.md`, UX-03 del backlog operativo, `AGENTS.md` de raíz/app, estado efectivo de GitHub y contratos de permisos/T03/ventas/históricos. **No suponer que un campo o migración exista.**

## Precondiciones innegociables
1. Leer revisión NQP26-09, esta orden y matriz. Consultar GitHub otra vez, sin confiar en SHAs fechados: #21 era abierto/draft con cabeza `63ac43a` en la consulta; #20 (indexación 08) también abierto/draft y **no depende de 10**. Si #21 no está fusionado, crear 10 desde su cabeza en **rama apilada y PR dirigido a la rama de 09**; si #21 ya está fusionado, basar rama nueva en `origin/main`. NO fusionar nada automáticamente.
2. Worktree independiente. Preservar archivos ajenos y directorios de datos. Sin datos empresariales, despliegue o activación de reservas. No alterar costos, stock, pagos ni historial de ventas.
3. Inspeccionar `app/features/ventas/domain/commands.mjs` (SALE_SAVE enlaza automáticamente ahora), `app/features/clientes/domain/sites.mjs`, `app/features/ventas/components/SaleForm.tsx`, `app/features/ventas/hooks/useSaleFormState.ts`, `app/shared/types/forms.ts`, `app/lib/master-command-contracts.mjs` (verificar si aplica a SALE_SAVE), `app/shared/domain/permissions.mjs`, validación en servidor, persistencia y pruebas existentes. Leer UX-03 completo. Documentar diagnóstico antes de editar.

## Regla comercial indispensable
La venta **siempre guarda el destino real `site_id`**. La relación habitual `customerSites` se modifica **solo** si existe selección explícita y confirmada de «Vincular sede». «Solo esta venta» es operación válida, no vincula ni reactiva sedes. Cambiar desplegable nunca escribe en la ficha del cliente. No duplicar relaciones ni cambiar sedes de ventas previas.

## Modelo de estados a diseñar (ratificar o mejorar después del diagnóstico)
- **Sede ya vinculada activa:** selección ordinaria, sin advertencia ni nuevas asociaciones.
- **Sede ajena o vínculo inactivo:** aviso contextual con nombre del cliente/sede; opción conservadora predeterminada «Solo esta venta». Alternativa «Vincular sede» exige confirmación de intención y validación de servidor; no debe producirse por omisión de un campo de clientes antiguos.
- **Cambio de cliente o sede:** invalidar cualquier aprobación de vinculación previa y reevaluar desde el estado vigente. Si la selección es ahora habitual, retirar aviso.
- **Borrador:** guardar destino sin crear relación. Si se opta por conservar intención de vincular hasta confirmar, documentar y probar su semántica; nunca efectuar el vínculo por un borrador ni por selección de UI. Al confirmar, reevaluar vínculo/permiso antes de mutar.
- **Prueba de concurrencia:** si otro operador vincula primero, evitar fila duplicada; si desactiva sede/cliente o retira vínculo, la validación server no debe permitir asociación indebida.
- **Permisos:** conservar ADMIN y OPERATOR para SALE_SAVE cuando proceda; decisión explícita y documentada sobre quién puede asociar una sede. No ampliar capacidades de VIEWER ni eludir bloqueos de maestro/role.

## Implementación mínima y contratos
A. Diseñar un contrato aditivo del comando `SALE_SAVE` para intención explícita de vínculo (nombre concreto decidido tras inspección: p.ej. `site_link_mode: 'ONE_TIME' | 'LINK'` y confirmación booleana si se requiere). **No basta** con un checkbox frontend: el servidor es autoridad. Validar tipos/valores y rechazar flags inválidos/forjados; ausencia de indicador en llamadas antiguas debe adoptar opción segura sin vínculos nuevos.
B. Cambiar en dominio el enlace automático existente: moverlo a una función idempotente que solo active/cree asociación al confirmar petición de vínculo, reusando un vínculo inactivo sin duplicarlo, sin sobreescribir `is_default` vigente ni ficha de cliente. Una `site_id` seleccionada en venta puntual **no genera ningún customerSites**. Conservar ventas históricas intactas.
C. Realizar todas las operaciones de venta, pago/stock (según modo legacy) y asociación dentro de la **misma transacción SQLite y revisión**, de modo que error de venta/pago/stock invalide el vínculo. T03: replay idéntico no duplica, distinto payload con mismo `request_id` devuelve 409 sin modificaciones.
D. UX minimalista: sugerencia de sede habitual existente, selector que permite otras sedes activas, aviso perceptible junto a selección y dos opciones inequívocas. Mantener foco, texto en claro/oscuro, lectura por teclado, sin modales invasivos. Si se usa optgroup «Sedes del cliente» y «Otras sedes», preservar orden alfabético dentro de cada grupo; NQP26-13/14 aún abordarán todos los selectores globalmente.
E. Al crear sede rápidamente, **crear la ficha sede no equivale a vincularla al cliente**. La elección posterior sigue el mismo aviso/consentimiento. La creación rápida de cliente (09) y los mensajes de homónimos deben conservarse.
F. No habilitar `partialReservations` para satisfacer pruebas. Probar flujo ordinario real y también invariantes de la composición aislada si el cambio toca el handler común.

## Pruebas que deben pasar
Usar `NQP26-10_MATRIZ_ACEPTACION.csv` como contrato: iniciar escenarios como PENDIENTE, añadir referencias exactas de tests/evidencia y marcar APROBADO solo tras correrlos. Como mínimos: dominio memoria/SQLite, HTTP/rol/carrera/replay/rollback, UI 1440/390 claro/oscuro, E2E ordinaria, persistencia tras reinicio, coexistencia con NQP26-09, producción/stock/contabilidad sin diffs inesperados.
- Ejecutar `npm run verify` (o variante existente en Windows), verificación de tres TypeScript, lint, formato, build, distribución y E2E completo. Mantener seis TODO I14–I19, no convertir TODO en aprobados. No sumar dirigidas al total general.
- Revisar visualmente diffs y capturas, actualizar solo las huellas HTML justificadas tras comparación. No aumentar timeouts ni editar fixtures para ocultar fallos.
- Revisor Codex **independiente**, con contexto de requisitos y diff pero no de implementación. Priorizar defectos P0–P2; corregir y repetir tests. Revisar que el frontend no pueda forzar enlace por defecto, ni habilitar reservas.

## Entregables
- `03_REPORTES/NQP26-10_DIAGNOSTICO.md`, `NQP26-10_REPORTE.md`, matriz final CSV; `04_EVIDENCIAS/NQP26-10_*`; bitácora con base/head/SHA/PR/workflow.
- Resumen sin datos privados en `app/docs/actualizacion-seguridad/` sujeto a AGENTS.
- Rama y PR **borrador**, no fusionar ni desplegar; registrar explícitamente los casos parciales y las dependencias.
- Reportar el SHA funcional y el SHA final separadamente, los resultados de la CI sobre el SHA final, y los límites del nuevo contrato para clientes externos.
