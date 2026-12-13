# NQP26-27 — Asignación manual de microinsumos

Implementado y validado para revisión. Matriz 45/45 APROBADO. PR #38 ABIERTO/BORRADOR, sin fusionar. Pendiente revisión técnica posterior de ChatGPT y aprobación expresa del usuario. No autoriza uso empresarial ni despliegue.

Fecha de ejecución: 9 de noviembre de 2026, America/Bogota. Base origin/main 733fe15c307f8e02c07ae504619d850fa8cd908b; PR #37 confirmado MERGED por GitHub, fusionado2026-11-09T16:18:49Z. Se creó worktree independiente desde main actualizado; PR hacia main, no apilado. Checkout original con cambios ajenos preservado. Rama codex/nqp26-27-asignacion-manual; SHA final **5eb39d99a40e1b07191cba181863592383d0bcfc**. PR: [PR #38](https://github.com/VicWaltzO/NutrequinePro/pull/38).

## Fuentes y diagnóstico

Leídos AGENTS raíz/app, orden/matriz del ZIP y su revisión histórica 26; ficha oficial27 y fuentes A/B R11/R12, contratos 20/22/23/24/26, reporte 26 y seis TODO I14–I19. El estado histórico de 37 en el ZIP no se tomó como estado remoto. Contrato técnico documentado en app/docs/actualizacion-seguridad/NQP26-27.md y decisiones en preflight/decisions.md del ZIP. Firma técnica del contrato: Codex; no es aprobación empresarial del usuario. La inspección de GitHub, contratos y tablas fue previa al cambio; el resumen diagnóstico en el repositorio se consolidó después del primer borrador de dominio y antes de la UI. Esta es una desviación documental del orden solicitado, registrada para la revisión posterior.

26 guarda intención inmutable; 24 conserva dosis publicadas; 22 recibe mercancía; 23 valora. microLedgers.ledger con eventos prevalece sobre microOpenings, nunca se suman. Compras21 son documentales y no disponibilidad. La brecha era el compromiso exclusivo: se añadieron cabecera/líneas/reversión propias sin reutilizar reservas comerciales. Riesgos: doble compromiso, precisión, replay entre actores, snapshot obsoleto, fallo tardío y pérdida de respuesta.

Dependencias:26 intención → 24 receta histórica → 27 compromiso manual. 22 modifica físico mediante recepción; 27 solo modifica compromisos. 28 consumo y25 sustitución permanecen pendientes. No se generan salidas ISSUE, núcleos terminados, costos ni movimientos comerciales.

## Contrato implementado

ADMIN/OPERATOR eligen expresamente una orden pendiente y confirman con motivo. VIEWER consulta. Se asignan TODOS los ingredientes exactos o se rechaza toda la operación; no cantidades parciales, FIFO, prioridad por antigüedad ni asignación al comprar. La compra posterior solo permite reevaluar y elegir manualmente.

Físico=libro vigente o apertura; asignado=suma de líneas vigentes sin compensación; libre=físico−asignado. Se muestran separado en inventario y detalle de órdenes, además de requerido, asignado propio y faltante. El caso independiente 20 g/15 g/5 g y UI 25 g/20 g/5 g comprueban la distinción. POTENTIALLY_RESUMABLE es informativo; ASSIGNED es compromiso efectivo y sigue sin consumir.

Requeridos en centésimas de gramo enteras, dosis×centésimas de núcleo; UI 5 decimales de kg. La frontera 0.01 g no desaparece. formula_id, dosis, autorización original y núcleos planificados no cambian ante una nueva receta activa. Se exige política privada exacta válida para la identidad histórica y catálogo activo, sin recetas empresariales incluidas.

La ficha 27 exige reversión: MICRO_ASSIGNMENT_REVERSE crea compensación completa inmutable con autor/fecha/motivo/request_id y libera todos los renglones. No borra, edita ni cancela la intención 26; reasignar exige nueva decisión. Puede liberar con política ya retirada. Antes de implementar consumo 28 deberá bloquearse reversión de compromisos consumidos; no se anticipa consumo en 27.

## Persistencia, seguridad e historia

Migración 0006 aditiva con tres tablas, FKs, UNIQUE, CHECK, identidades/dosis exactas y triggers contra mutación/destrucción y sobrerreserva.0000–0005 y sus hashes permanecen intactos. Sesión real, CSRF, permisos, request_id global en estas operaciones, replay canónico por actor/payload, revisión esperada y CAS settings.revision dentro del batch. El mismo snapshot de saldos queda validado al confirmar; fallo tardío revierte cabecera, líneas, auditoría y revisión. Reintento de respuesta perdida conserva ID y payload; un replay después de reversión no reactiva el compromiso.

Corrección de apertura no puede dejar físico inferior a lo asignado. Los flujos de compras/valoración se conservan: recepción repetida no duplica mercancía y ninguna compra asigna automáticamente. Tablas protegidas comparadas byte a byte en pruebas. No cambios de compras/gastos, macros, ventas, producción/costos ni terminados por asignar o liberar. Se mantienen literalmente los seis TODO históricos y deshabilitadas las reservas de ventas en operación; son controles distintos del compromiso micro.

Upgrade sintético desde 0005, respaldo previo y posterior, restauración exacta e integridad/FKs verificados. Reversión de esquema por restaurar copia previa en destino privado nuevo y usar versión anterior, no down migration destructiva. Arranque no migra ni crea datos. Exclusivamente bases/recetas/cuentas sintéticas externas; sin bases empresariales ni credenciales reales.

## Validación efectiva

| Control | Resultado |
|---|---|
| verify completo | EXIT 0; 588 tests, 582 PASS, 6 TODO históricos, 0 FAIL/skip/cancel |
| Tipos/lint/formato/build/distribución | Tres TypeScript, ESLint, Prettier, build y auditoría PASS; distribución de 2100 archivos/69 paquetes/cero privados; logs exactos en ZIP |
| E2E completo tras build final |48/48 PASS, 0 FAIL/skip/cancel/TODO |
| Pruebas propias asignación |6/6 PASS: dominio, dos procesos SQLite, HTTP, upgrade, rollback, replay y recuperación |
| Revisión independiente |10/10 PASS propias de otro agente, más 1/1 externo con dos OPERATOR distintos sin cambiar SHA; dos P2 de foco corregidos y corroborados por E2E del implementador |
| Competencia |Operador elige B; A rechaza, físico intacto; dos conexiones y dos procesos, un ganador |
| Red/reintentos |Respuesta POST perdida, reconsulta, mismo ID/payload y un único compromiso; actor/payload distinto rechazan |
| Visual |Capturas 1440/390 claro/oscuro; teclado/foco, ocupado, feedback y sin overflow de página |
| CI push |completed/success, SHA 5eb39d99a40e1b07191cba181863592383d0bcfc, run 42755014085 |
| CI PR |completed/success, SHA 5eb39d99a40e1b07191cba181863592383d0bcfc, run 42755050528 |

La CI de PR está asociada al head final y usa el merge ref de prueba de GitHub; su árbol se cotejó idéntico al árbol de la cabeza final (ci/pr-test-tree.json). Solo se hizo fetch de lectura; no se ejecutó ninguna fusión.

[CI de push](https://github.com/VicWaltzO/NutrequinePro/actions/runs/42755014085)
[CI de PR](https://github.com/VicWaltzO/NutrequinePro/actions/runs/42755050528)

La revisión independiente es de otro agente, con casos propios y acta; no es una revisión humana GitHub ni la revisión técnica posterior de ChatGPT. Sin P0–P2 conocidos abiertos en el alcance revisado. Móvil emulado, sin dispositivo físico ni certificación WCAG integral.

## Intentos conservados y correcciones

Primer build detectó ciclo de imports UI; se extrajeron tipos/formato a preparation-view.ts y el build posterior pasa. Primer E2E no tenía Chromium de Playwright y se seleccionó Chrome instalado. E2E adversarial detectó recuperación de foco antes del render y competencia de foco entre A/B: dos P2 corregidos con efectos separados. Otro intento falló por selector de prueba que incluía alerta en diálogo oculto; se acotó al rol alert. El arnés de dos procesos tuvo un error de escape en su script, corregido con String.raw y control de cierre. No se ocultaron esos logs.

Primer verify:588 tests/581 PASS/1 FAIL/6 TODO por arnés de adopción 0000 que intentaba consultar tablas nuevas ausentes. Se actualizó exclusivamente su compatibilidad de tablas, preservando comparaciones históricas. Segundo verify pasó 582 pruebas pero se detuvo en formato de tests/node-sqlite.test.mjs; se normalizó ese archivo y format: check pasa. Tercer verify completo pasa. No se redujeron controles ni se activaron TODO, y no se hicieron pushes con errores conocidos.

## Entrega y gobernanza

Exactamente cuatro archivos NQP26-27_ en 03_REPORTES, 04_EVIDENCIAS y05_BITACORA; todos los logs, capturas, acta independiente, código de pruebas, respaldo/restauración sintéticos, CI y manifiesto SHA-256 están dentro del ZIP. Copias internas de reporte/matriz/orden iguales a las externas. El manifiesto no se auto-hashea; el SHA del ZIP se calcula tras empaquetar y se informa al cierre de validación. El resumen contractual público permanece dentro del código según ficha.

Commit descriptivo sincronizado y cabeza remota cotejada con SHA final; PR en borrador. No merge, despliegue, ISSUE, costo de núcleo, cantidades terminadas, NQP26-28/NQP26-25 ni reservas comerciales. Pendiente revisión técnica de ChatGPT y aprobación expresa del usuario.
