# NQP26-17 — Papelera roja en Clientes

Fecha: 2026-11-01, America/Bogota. Estado: COMPLETADA en el alcance probado, con límites de móvil emulado y árbol accesible sintético.

## Resultado y alcance

Se sustituyó únicamente el texto visible «Eliminar» de la tabla de Clientes por
`Trash2` de `lucide-react`, delineado rojo y de 18 px. El botón conserva exactamente
`onClick={() => open("customer-delete", x)}` y el guard `write`. Tiene `type="button"`,
nombre accesible «Eliminar cliente {nombre}», tooltip y SVG `aria-hidden="true"`.
Reutiliza `icon-button danger` y los tokens existentes; una regla específica aplica
`--danger-soft` al hover. Editar, Sedes y los demás módulos permanecen iguales.

No se modificó CustomerDeleteForm, ModalHost, API, SQLite, migraciones, permisos,
reglas de negocio, ordenamiento, IDs, filas o enlaces. La acción confirma antes de
ejecutar y mantiene la baja lógica, ventas, pagos, relaciones, saldos e historial.
No hubo fusión, despliegue, utilización de datos empresariales reales ni activación
de reservas. Los seis TODO I14–I19 se conservan.

## Base y diagnóstico previo

- PR #28 consultado en GitHub: fusionado el 2026-11-01T19:16:02Z, merge
  `87008eb8736a74211f5efefd0d798981460a9264`.
- `git fetch origin` y log confirmaron `origin/main` en ese SHA, sin posteriores
  commits al iniciar. Comprobación final: `87008eb8736a74211f5efefd0d798981460a9264`, confirmado por API y `git ls-remote`; sin nuevas fusiones observadas..
- Worktree independiente:
  `C:\Users\vicve\.codex\worktrees\nqp26-17-trash-clientes\Nutrequine Pro`.
  Rama: `codex/nqp26-17-papelera-clientes`. El checkout original y sus cambios
  ajenos fueron preservados.
- Fuentes: AGENTS raíz/app, ficha oficial `02_TAREAS/NQP26-17.md`, UX-04 de A,
  reglas B, revisión NQP26-16, orden y matriz adjuntas, código efectivo de main.
  La ficha está directamente bajo la raíz oficial; no se inventó una carpeta Kit.
- Antes: botón `text-button danger`; el estilo posterior de `text-button`
  sobrescribía el rojo. La tabla ya era SortableTable, con última columna no
  ordenable y desempate estable. Se preservó íntegramente.
- `assertCommandPermission` permite CUSTOMER_DELETE a ADMIN/OPERATOR y rechaza
  VIEWER. `write` deriva de `actor.role !== "VIEWER"`. No se impuso ADMIN-only.
- `customerDelete` marca `is_active=false`, `deleted_at`, `deleted_by`, `updated_at`
  y registra corrección/auditoría. No elimina en cascada.

## Cambios versionados

1. `app/features/clientes/components/CustomerDirectory.tsx`: import Trash2 y botón.
2. `app/client/workspace.css`: hover específico del botón.
3. `app/tests/local-e2e/customer-delete-icon.test.mjs`: regresión orientada al flujo.
4. `app/docs/actualizacion-seguridad/NQP26-17_RESUMEN_REPOSITORIO.md`: resumen seguro.
5. `app/tests/fixtures/ui-corporate.json`: dos huellas SSR, revisadas individualmente.

## Validación

`npm.cmd run verify`: exit 0. 503 pruebas: 497 PASS, seis TODO I14–I19, cero fallos/skip/cancel. Tres chequeos TypeScript, lint sin advertencias, formato, build completo y auditoría de distribución aprobados. Distribución: 2080 archivos, 69 paquetes de runtime, cero archivos privados y cero paquetes retirados. Log final `NQP26-17-verify-attempt2.log`; primera ejecución fallida conservada. La fase de tests duró 822080,4078 ms.

`npm.cmd run test:e2e`, secuencial después del build final de verify, Chrome: exit 0; 41/41 PASS, cero fallos, omisiones, cancelaciones o TODO. Duración 882918,9948 ms. Log completo `NQP26-17-e2e-final-attempt1.log`. La prueba específica volvió a pasar dentro de esta batería con capturas nuevas revisadas.

La prueba específica pasó antes de la batería final. Comprueba cliente con ventas,
pagos y deuda y cliente sin actividad; cancelación/Escape sin comando, revisión ni
auditoría nueva; confirmación con CUSTOMER_DELETE y exactamente el ID original;
persistencia tras recarga; igualdad de todas las entidades salvo las esperadas de
baja; igualdad de saldos y conservación de auditoría previa. ADMIN confirma por
interfaz; OPERATOR conserva botón y recibe 200 por HTTP; VIEWER carece de botón y
recibe 403, sin alterar estado. La batería general conserva los controles de
autenticación, revocación y permisos.

Accesibilidad y presentación: Tab desde Editar al icono; Enter y Espacio abren el
modal; Cancelar y Escape devuelven el foco al invocador existente. Click y toque
emulado abren sin escribir. Nombres y SVG comprobados en árbol accesible sintético.
Foco global de 2 px visible; tamaños medidos 40×40 px escritorio y 44×44 px móvil.
Contraste de icono/superficie: claro 6,48:1, oscuro 8,97:1. Capturas de foco y modal
en 1440×1000 y 390×844, claro/oscuro, inspeccionadas visualmente. La tabla móvil
conserva desplazamiento horizontal interno y los botones caben en la celda; no hay
desbordamiento del documento. La última columna continúa sin botón de ordenación.

Límites: Chrome en Windows; móvil con viewport y toque emulados. No se afirma
prueba en dispositivo físico, Safari/Firefox ni auditoría WCAG integral con lector
de pantalla físico. El nombre accesible contextual conserva el nombre del cliente;
los homónimos siguen el comportamiento e identidad de registro existentes.

## Intentos y revisión independiente

Se conservaron todos los logs. Intento específico 1: fallo del fixture por no
reenviar request_id al escenario idempotente; corregido en prueba. Intento 2:
medición durante transición de tema; se espera el color final. Intento 3: esperaba
barra lateral visible tras recarga móvil; se espera attached, coherente con el
menú oculto existente. Intento 4: PASS. Ningún fallo requirió modificar negocio,
elevar timeouts. Primer verify integral: 503 tests / 496 PASS / un fallo de referencia HTML / seis TODO. Se revisaron individualmente y por revisor independiente ADMIN:customers y OPERATOR:customers; solo cambia el disparador y el resto del HTML es byte-idéntico. Se actualizaron esas dos huellas; los otros 64 escenarios permanecen idénticos. La prueba SSR específica y la segunda ejecución completa de verify pasaron.

Revisor independiente sin historial del chat: `/root/revision_independiente`.
Inspeccionó diff, estilos, contratos, permisos, modal, E2E y resumen; ejecutó 63/63
pruebas de negocio/aceptación, SSR propio y diff check. Acta y logs completos
incluidos en ZIP. Sin hallazgos P0–P2 abiertos. Su revisión de navegador/suite/CI
fue limitada; se complementa con la validación de integración aquí documentada.

## GitHub y CI del SHA final

Commit completo: `e4ec9a26f8620339f54fb8fd482e60b9f7122372`.
PR: [#29](https://github.com/VicWaltzO/NutrequinePro/pull/29). Estado final comprobado: borrador, abierto y no fusionado.
Push: Correcto, rama `codex/nqp26-17-papelera-clientes`; el SHA remoto coincide exactamente con el commit local y el worktree está limpio..

CI del SHA exacto `e4ec9a26f8620339f54fb8fd482e60b9f7122372`: [push 41346844339](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41346844339) y [PR 41346885781](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41346885781), ambas completed/success. Jobs 124968390822 y 124968522222: verify y E2E success. Logs remotos completos cotejados: 503 tests / 497 PASS / seis TODO / cero fallos; E2E 41/41 PASS, cero fallos. PR #29 confirmado abierto, draft=true, merged=false, head SHA exacto y base 87008eb.

## Entrega y conservación

Solo cuatro entregables prefijados bajo
`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`:

- `03_REPORTES/NQP26-17_REPORTE.md`.
- `03_REPORTES/NQP26-17_MATRIZ.csv`.
- `05_BITACORA/NQP26-17_ORDEN_CODEX.md`.
- `04_EVIDENCIAS/NQP26-17_EVIDENCIAS.zip`.

El ZIP incluye logs locales/remotos, resultados, capturas exclusivamente sintéticas,
parche final, acta independiente, manifiesto y SHA256 por archivo. No incluye bases,
configuración privada ni credenciales. No se incorporaron capturas ni entregables
locales a Git. No existían estos cuatro nombres al empezar; se comprobó antes de
escribir y se conservaron los históricos. SHA256 del ZIP: `e4c061ead87d03a1a483f9b3936fe6a69996070953fa667d17dfba962a2a93b0`.
Los paquetes de distribución binarios generados por integración se omiten por
redundancia; se conservan sus hashes y los logs completos de las pruebas.
