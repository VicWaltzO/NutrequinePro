# NQP26-28 — Reporte de implementación para revisión

Fecha de cierre del autor: 2026-11-10T10:33:43-05:00 (America/Bogota). Dictamen del autor: **LISTO PARA REVISIÓN TÉCNICA POSTERIOR**, no aprobación de ChatGPT ni autorización de integración.

PR borrador: https://github.com/VicWaltzO/NutrequinePro/pull/39. SHA final: `b7a4c7b6bf7730c15f0f45c9bd0b04ac2405d6dd`. Base final main: `8fd535e7f692329a39e142820c1fa63e8101d71d`; base inicial: `5eb39d99a40e1b07191cba181863592383d0bcfc`. PR independiente hacia main tras fusión externa de38. Diagnóstico previo: `fd952a789dcd940d70f833bcdc9acda1b6e0ba6c` (2026-11-10 08:53:14 -05:00).

## Diagnóstico previo y fuentes

PR38 estaba OPEN/DRAFT al iniciar, cabeza5eb39d99 y main733fe15c. La reconsulta antes del push encontró su fusión externa el2026-11-10 09:54:17 -05:00 en8fd535e7. Se actualizó origin/main y se rebasó únicamente la rama propia antes del primer push. Ambas bases tienen árbol idéntico4e38e6e3a5485887a60175215e38f78b21fa1d27; el rebase conservó el árbol completo de la tarea97e8f69836975e21c2e1619c8101cd1204a7d15e. El diagnóstico originalfd952a7 se recreó como533c4981 y se conserva su patch anterior al código. El PR final es independiente hacia main. Se aisló el desarrollo en nqp26-28-worktree; no se tocaron los cambios previos del checkout inicial ni se fusionó PR38 desde esta tarea. La ficha oficial y copia Kit son idénticas por SHA256. Se cotejaron orden, matriz53, revisión27, AGENTS raíz/app, fuenteA (integridad histórica), fuenteB R33/34/42/43, contratos y código23/24/26/27 y SQL0000–0006. El ZIP de evidencias conserva hashes y extractos, no recetas privadas.

El diagnóstico completo, registrado antes del primer cambio funcional/SQL, está en `source/app/docs/actualizacion-seguridad/NQP26-28.md` y en el patch del commit diagnóstico. Identificó: preparaciones inmutables PENDING con formula_id histórico; política privada exacta; asignación exclusiva sin consumo; liberación solo por reversals; libro en gramos enteros con costos racionales/carry; eventos persistentes de recepción que no podían falsificarse para ISSUE; CAS/batch y replay global existentes. Riesgos previos: pérdida de0.01g, sobreconsumo, reserva fantasma, reversión incompatible, costo histórico reescrito y fallos tardíos. Reversión técnica prevista: respaldo/restauración completa compatible, nunca borrar consumos.

## Resultado y precisión

ADMIN/OPERATOR confirman núcleos realmente terminados, positivos y ≤plan. Se valida fórmula histórica publicada con autorización privada exacta, asignación completa vigente, saldos y revisión; todas las líneas y auditoría se persisten en un batch CAS. `20→12` consume dosis×12, liquida toda la asignación y libera la parte no usada, cierra definitivamente y exige orden nueva para8. No crea suborden automática, mercancía de núcleos, sacos, gasto ni reservas comerciales.

La extensión exacta usa `quantity_hundredths` entero canónico al primer ISSUE nuevo (v2), con límite físico1e12g y equivalencia100 unidades/g. Los libros v1 y sus snapshots anteriores reconstruyen el mismo JSON sin recosteo. `quantity_grams` de v2 es solo proyección de presentación: toda aritmética física posterior y toda conversión de recepciones enteras operan sobre centésimas. Promedio/kg usa100000 unidades; costo de salida usa proporción racional BigInt. No se redondea ni trunca stock. Sobrerango y mayor precisión rechazan íntegramente.

Costo total/unitario exacto y promedio aplicado se congelan en registros inmutables. Cada libro conserva el carry de NQP23; posted_cost_cents agrega los céntimos registrados por esos carries y puede diferir de redondear aisladamente un lote. S/ en pantalla es presentación, con racional exacto desplegable. Costo desconocido null bloquea; cero explícito no se confunde con null. Compras posteriores no cambian costos cerrados; flete sigue independiente y no se capitaliza.

Migración0007 aditiva: micro_confirmations y micro_issues con FK/UNIQUE/CHECK/triggers. Conserva intenciones y recetas; separa liquidación de reversión. No reescribe0000–0006 ni falsea receipt_line_id. La aplicación reconstruye libros y coteja costos racionales antes de persistir, evitando SQLite REAL para dinero. SQL refuerza saldo exacto, prefijo inmutable, metadatos, dosis, actor, evento, liquidación completa y piso de otras asignaciones. Replay canónico por actor/operación/payload; IDs/revisiones no colisionan entre RECEIPT e ISSUE. GET no escribe. Reversión posterior al consumo, doble cierre y doble ISSUE rechazan.

## Validación observada

- `npm.cmd run verify`: EXIT0;607 casos,601 PASS,6 TODO históricos I14–I19,0 FAIL. Tres TypeScript, lint, formato, build y auditoría de distribución PASS:2104 archivos,69 paquetes,0 privados.
- `npm.cmd run test:e2e` después del build final: EXIT0;49/49 PASS,0 FAIL/SKIP. Chrome instalado; viewport móvil390 emulado y escritorio1440, claro/oscuro. Ocho capturas del flujo nuevo y verificación visual del autor. No certificación WCAG ni dispositivo físico.
- Pruebas nuevas de dominio/SQLite/HTTP:17 renglones;20→12; nueva8;0.01g/0.5g/1g; núcleos decimales; límites; costo desconocido; precio antes/después; fórmula nueva sin adopción; snapshots comerciales/históricos no vacíos; replay por actor/payload; fallo última línea/auditoría;401/403/422/409 y CSRF.
- Revisión independiente automatizada:11/11 pruebas propias PASS,0 FAIL; oráculo racional/carry, v1→v2, dos conexiones y dos procesos, SQL directo, rollback y costos históricos. Seis hallazgos iniciales cerrados: dosP1 de integridad y cuatroP2 de UI/recuperación. Acta y hashes incluidos; no equivale a revisión técnica humana posterior.
- Upgrade desde0006 y respaldo/restauración sintéticos: hashes de todas las tablas actuales y del respaldo0006 coinciden con sus restauraciones; FK e integrity_check aprobados. Solo hashes/informes en evidencia, no bases ni credenciales.
- Matriz:53/53 criterios técnicos con evidencia por ID. A28-32 se prueba desde la invariante: no se puede sobreasignar; una orden sin compromiso no confirma; dos procesos compiten mediante CAS. Dos asignaciones válidas ya tienen respaldo físico y no se exige artificialmente stock libre adicional para consumir el propio compromiso.

CI sobre el SHA final exacto:
- https://github.com/VicWaltzO/NutrequinePro/actions/runs/42842299965/job/129920419100 — completed/success; SHA b7a4c7b6bf7730c15f0f45c9bd0b04ac2405d6dd
- https://github.com/VicWaltzO/NutrequinePro/actions/runs/42842198932/job/129920065434 — completed/success; SHA b7a4c7b6bf7730c15f0f45c9bd0b04ac2405d6dd

Se cotejó además árbol del merge ref de prueba de GitHub frente a HEAD, sin fusionar ramas ni cambiar referencias ajenas. Detalles de runs/jobs/logs en ci/ y final-state.json.

## Hallazgos, intentos fallidos y desviaciones

La primera revisión halló aceptación de saldo canónico y costo agregado adulterados en persistState (dosP1): corregidos mediante validación reconstruida/racional y guardas SQL. Halló mensaje reanudable en cierre y foco perdido (dosP2): corregidos y corroborados por E2E. El E2E inicial expuso desmontaje del formulario después de perder respuesta y recibir GET de orden ya liquidada; una segunda revisión detectó la variante GET también fallido (dosP2). Se conserva asignación local para mantener el formulario y última evaluación válida cuando falla refresh; reintento mantiene payload/request_id/revisión y enfoca resultado al éxito. El E2E final aborta ambas respuestas y coteja replay==lost.

Primer verify:602 casos,593 PASS,3 FAIL,6 TODO; fallos de pruebas antiguas por conteos42/43 y arnés histórico sin tablas nuevas. Se actualizaron a44/45 y se preservó la prueba de adopción. Primera prueba HTTP usó firma incorrecta de provisión en el arnés y se corrigió. Se corrigió también BigInt literal incompatible en TS y una declaración const agrupada detectada por lint. Los logs disponibles incluyen intentos fallidos; los dos logs iniciales del revisor no persistieron, por lo que su acta conserva los resultados sin inventar archivos ausentes.

El proveedor create_worktree rechazó argumentos; se usó git worktree independiente sin cambiar checkout inicial. La CLI gh no estaba instalada: consultas/publicación mediante conector, sincronización mediante Git. Hubo token_revoked transitorio del conector, recuperado antes de publicar. Los permisos de ejecución cambiaron durante la tarea; los comandos sobre el worktree externo continuaron mediante revisión automática. No hay aprobación automática rechazada pendiente. Estas incidencias no autorizan integración.

## Entrega y límites

Exactamente cuatro NQP26-28_ en las carpetas oficiales: reporte y matriz en03_REPORTES, ZIP en04_EVIDENCIAS y orden/bitácora en05_BITACORA. El ZIP incluye fuentes/diff, diagnóstico previo, entradas, logs, revisión, capturas sintéticas, recuperación, CI y manifest.csv con SHA256 de todas las entradas salvo el propio manifiesto.

No se fusionó, desplegó, usaron bases empresariales reales ni se activaron reservas de ventas. NQP25/NQP29, costos finales de molino/sacos/merma y correcciones posteriores quedan fuera. No se publicaron datos ni recetas privadas. La implementación queda pendiente de revisión técnica posterior de ChatGPT y aprobación expresa del usuario.
