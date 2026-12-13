# NQP26-17 — Orden de ejecución Codex · botón papelera rojo en Clientes

**Alcance:** UX solicitado: cambiar el texto «Eliminar» de la fila de **Clientes** por un botón de icono de papelera roja, compacto y accesible. **No cambiar la semántica de CUSTOMER_DELETE** ni reinterpretar «eliminar» como hard delete.

## Verificación previa obligatoria

1. Leer `NQP26-16_REVISION_TECNICA_CHATGPT.md` y `NQP26-17_MATRIZ.csv`, confirmar ficha oficial `Kit/02_TAREAS/NQP26-17.md` y requisitos UX originales. Revisar AGENTS raíz/app y fuente efectiva. Si el contrato real diverge, justificar y consultar antes de ampliar alcance; no inventar acciones.
2. `git fetch origin`; verificar live PR #28 **ya fusionado** en merge `87008eb8736a74211f5efefd0d798981460a9264` (dato de esta revisión, **reconsultar**), `origin/main` y ausencia de otras fusiones posteriores. Crear worktree limpio e independiente basado en `origin/main` real; conservar checkout original.
3. Diagnosticar `app/features/clientes/components/CustomerDirectory.tsx`, `CustomerDeleteForm.tsx`, contratos HTTP/roles, `globals.css`, `workspace.css`, iconos Lucide, tabla ordenable y modal. Identificar todos los consumidores y condiciones de la acción sin cambiar comportamiento.

## Implementación mínima

- En la columna de acciones **Clientes**, sustituir visualmente el botón «Eliminar» por `Trash2` de `lucide-react` (ya usado en `SaleLineEditor`). Mantener `onClick={() => open('customer-delete', x)}` idéntico; preferir `type="button"`, `className="icon-button danger"`/estilo mínimo existente, `aria-label={"Eliminar cliente " + x.name}` y `title` breve (el título no sustituye el `aria-label`). SVG `aria-hidden="true"`; no dejar texto visible adicional repetido.
- Confirmar que el color rojo utiliza `var(--danger)` existente (contraste y foco en claro/oscuro) y que el botón no excede/invade tabla ni queda demasiado pequeño. Preservar tamaño mínimo 40px escritorio/44px móvil; foco visible y navegación tab/Enter/Space.
- Mantener exactamente la comprobación de permiso `write` y, si el backend actualmente permite OPERATOR borrar clientes, **NO** inventar una nueva restricción sin autorización. Validar roles efectivos desde `assertCommandPermission` y `CUSTOMER_DELETE`.
- No alterar `CustomerDeleteForm.tsx` salvo un hallazgo demostrado y aprobado. El modal sigue con texto explicativo y pasos Cancelar/Eliminar de la lista; la acción no borra al abrir. Conservar borrado lógico, saldos, ventas, pagos, relaciones históricas y auditoría.
- No cambiar botones de Sedes, Productos, operaciones ni notas; no introducir deletions permanentes ni cambiar tabla ordenable/IDs/filas/hashes sin revisión individual.

## Pruebas y revisión independiente

- Ejecutar pruebas específicas: localizar una fila, comprobar botón con nombre accesible y SVG roja, no aparece «Eliminar» visible en la celda, click abre el modal correcto, cancelar no escribe ni modifica estado, confirmar usa exactamente el comando y el id original; comprobar persistencia de ventas, pagos, histórico y auditoría propia de baja lógica. Confirmar condiciones de rol y rechazo HTTP según permisos existentes; no dar por hecho ADMIN-only.
- Ejercitar teclado Tab→Enter/Space, foco post-cierre, 1440×1000 / 390×844, temas light/dark, desplazamiento horizontal de tabla, lectores sintéticos; screenshot solo con datos sintéticos. Probar botón fijo/foco/contraste; documentar límites de validación visual.
- Ejecutar `npm.cmd run verify`; después build final ejecutar `npm.cmd run test:e2e` secuencialmente. Mantener TODO I14–I19; no subir timeouts ni modificar capturas/golden sin diff razonado; conservar todo intento fallido.
- Solicitar code review independiente (inspeccionar diff y pruebas sin historial), corregir hallazgos P0–P2, repetir suites y capturas pertinentes. Cotejar estado GitHub/CI **del SHA final exacto**. PR nuevo en borrador, sin fusionar/desplegar.

## Gobernanza y organización — cuatro entregables con prefijo, tal como el ejemplo gráfico

Raíz: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`.

1. `03_REPORTES\NQP26-17_REPORTE.md` — diagnóstico, cambios, pruebas, revisión independiente, resultados/limitaciones.
2. `03_REPORTES\NQP26-17_MATRIZ.csv` — controles con evidencias/estados, no todos APROBADO si quedan límites.
3. `05_BITACORA\NQP26-17_ORDEN_CODEX.md` — orden ejecutada y bitácora de decisions/commit/CI, identificadores reales.
4. `04_EVIDENCIAS\NQP26-17_EVIDENCIAS.zip` — logs completos, test, screenshots sintéticas, patch, code review, SHA256 y manifiesto.

**Nombre obligatorio con prefijo de tarea**, archivos directamente reconocibles en cada carpeta; no repetir `REPORTE.md` / `MATRIZ.csv` ambiguos ni llenar 03_REPORTES de archivos derivados. Preservar históricos: si ya existe un archivo con el mismo nombre, comparar SHA256 y versionar/conciliar sin sobrescribir en silencio.

No usar datos empresariales reales; no hacer migraciones ni desplegar; no habilitar reservas; no fusionar PR ni alterar `main`.

## PROMPT DE EJECUCIÓN PARA CODEX

Ejecuta NQP26-17 usando esta orden y la matriz adjunta. Verifica primero en GitHub el PR #28 fusionado, `origin/main` actual y la ficha oficial. Cambia exclusivamente el botón «Eliminar» en la tabla de Clientes a icono rojo de papelera (`Trash2`) con accesibilidad completa, conservando el modal y el borrado lógico existente. Prueba identidad y permisos reales, cancelar/confirmar, histórico intacto, teclado, foco, móvil emulado y temas. Ejecuta verify y E2E completos, revisión independiente, CI del SHA final; corrige P0–P2; crea PR draft sin merge. Entrega **cuatro archivos prefijados NQP26-17** en 03_REPORTES/04_EVIDENCIAS/05_BITACORA bajo la ruta oficial. Sin datos reales, despliegue, reservas ni modificación de reglas de negocio.


## Bitácora de ejecución real

- 2026-11-01: leídos paquete, revisión NQP26-16, orden, matriz, ficha oficial, fuentes A/B y AGENTS; diagnóstico sobre fuente efectiva.
- GitHub confirmó PR #28 fusionado y origin/main 87008eb8736a74211f5efefd0d798981460a9264. Se creó worktree gestionado independiente; el checkout original quedó preservado.
- Se cambió solo el disparador de Clientes y su hover específico. Modal, write, onClick, baja lógica, contratos, tabla y roles efectivos intactos.
- Se ejecutó regresión específica. Tres fallos de preparación/medición de la prueba se corrigieron sin cambiar producción ni timeouts; logs conservados. Cuarto intento PASS.
- Revisión independiente sin historial: 63/63 pruebas propias, SSR, diff y contratos; sin P0–P2. Acta completa en evidencias.
- Primer verify: fallo único de hash HTML por cambio autorizado. Se reprodujeron los 66 goldens de base, se revisaron individualmente los dos deltas ADMIN/OPERATOR y el revisor independiente los aprobó; solo esos dos hashes actualizados, otros 64 intactos.
- Verify final PASS: 497 aprobadas, seis TODO, cero fallos, tipos/lint/formato/build/distribución correctos. E2E posterior secuencial PASS: 41/41. Capturas finales sintéticas revisadas en ambas dimensiones y temas.
- Commit descriptivo e4ec9a26f8620339f54fb8fd482e60b9f7122372, cinco archivos seguros. Push correcto, remoto cotejado por ls-remote. Sin capturas, logs ni datos locales en Git.
- PR #29 creado el 2026-11-01T20:26:45Z en borrador hacia main, sin merge ni despliegue. CI de push/PR consultada por SHA exacto.
- Entrega final: cuatro archivos prefijados directamente en 03_REPORTES/04_EVIDENCIAS/05_BITACORA; guardia contra sobrescritura, históricos preservados, ZIP con manifiesto y comprobación de todos sus hashes.
- Sin datos empresariales reales, migraciones operativas ni activación de reservas.

SHA final: `e4ec9a26f8620339f54fb8fd482e60b9f7122372`. PR: [#29](https://github.com/VicWaltzO/NutrequinePro/pull/29).

CI del SHA exacto `e4ec9a26f8620339f54fb8fd482e60b9f7122372`: [push 41346844339](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41346844339) y [PR 41346885781](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41346885781), ambas completed/success. Jobs 124968390822 y 124968522222: verify y E2E success. Logs remotos completos cotejados: 503 tests / 497 PASS / seis TODO / cero fallos; E2E 41/41 PASS, cero fallos. PR #29 confirmado abierto, draft=true, merged=false, head SHA exacto y base 87008eb.

SHA256 del ZIP: `e4c061ead87d03a1a483f9b3936fe6a69996070953fa667d17dfba962a2a93b0`.
