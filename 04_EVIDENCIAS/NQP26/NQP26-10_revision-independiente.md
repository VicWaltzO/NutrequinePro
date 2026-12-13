# NQP26-10 · Revisión independiente

Fecha: 2026-10-30. Worktree revisado: `C:/Users/vicve/.codex/worktrees/nqp26-10-sede-optativa/Nutrequine Pro`; rama `codex/nqp26-10-sede-optativa`; base indicada y contrastada con diagnóstico: origin/main a28daf0. Revisión de cambios todavía sin commit; no certifica un SHA final.

## Resultado

Sin hallazgos P0–P2 confirmados en el diff revisado. Esto no sustituye la verificación completa, la evaluación visual de capturas ni CI.

## Alcance y evidencia

Se leyeron AGENTS.md raíz/app, orden de ejecución, diagrama y matriz de aceptación; se revisaron los archivos modificados y nuevos del dominio, contrato, hook, formulario, CSS y pruebas. Se contrastó el camino con permisos, executeCommand, application-store, persistencia, validación de maestros y edición de sedes del cliente.

- El payload sin intención adopta ONE_TIME; LINK exige confirm y confirm_site_link booleanos true. La validación precede cualquier mutación.
- La venta conserva site_id separado de customerSites. Los borradores no vinculan; LINK en borrador se rechaza. Se reutiliza vínculo inactivo y se conserva is_default.
- Asociación, venta y auditoría pasan por el mismo estado clonado y batch SQLite con revisión optimista. El conflicto exige reintento sobre estado actualizado. Replay conserva chequeo de permiso y equivalencia de payload.
- ADMIN/OPERATOR conservan las capacidades existentes; VIEWER se bloquea antes de replay. No se alteraron opciones de activación de reservas.
- Cambiar cliente/sede invalida aceptación; el hook reevalúa además cambios del estado vigente para el vínculo seleccionado. La creación rápida solo escribe SITE_SAVE.
- La prueba E2E nueva fue revisada estáticamente: flujo ordinario puntual y LINK, selección/reset, creación rápida, persistencia tras reinicio, teclado y capturas 1440/390 claro/oscuro.

Ejecución independiente desde app/: `node --test tests/sale-site-link.test.mjs tests/sale-site-link-http.test.mjs`: **10 pruebas, 10 PASS, 0 fallos, 0 omitidas, 0 TODO**, duración 19.316 s. Incluye memoria y SQLite disco, HTTP con dos sesiones/servidores, falsos flags, permisos, revisión/reintento, replay, rollback SQL y composición aislada de reservas. Estos resultados dirigidos no se suman al total general de verify.

`git diff --check`: sin errores.

## Límites al momento de este informe

Pendiente cerrar delta tras últimas ediciones, capturas y ejecución E2E/verify del agente principal. El revisor no ejecutó suites completas ni inspeccionó visualmente todavía las cuatro capturas. Tampoco certifica gobernanza del PR o CI sobre SHA final. No se editaron archivos de aplicación, no se hicieron commits ni pushes como parte de esta revisión.

## Delta independiente 2026-10-30 (segunda revisión)

Revisados SSR `tests/sale-site-ui.test.mjs`, ampliación de carrera/revisión y rollback integral en `sale-site-link.test.mjs`, y regla CSS que fija el radio a 18 px. Sin hallazgos P0–P2 adicionales. La carrera construye resultado válido, desactiva sede por otra conexión y comprueba rechazo del batch obsoleto; el rollback inyecta error SQL después de una venta que habría generado pago y salida de stock.

Ejecución independiente: `node --test tests/sale-site-link.test.mjs tests/sale-site-ui.test.mjs`: **10/10 PASS**, 0 fallos/omitidas/TODO, 3.677 s. Es una segunda selección dirigida que solapa la anterior; no son 20 casos distintos ni se suman a verify.

Inspeccionadas visualmente las cuatro capturas de UI-02 en `app/outputs/frontend-08/2026-10-30T14-19-50-800Z-c0d9b340/`: `sale-site-1440-light.png`, `sale-site-1440-dark.png`, `sale-site-390-light.png`, `sale-site-390-dark.png`. Los radios tienen tamaño coherente; opciones, ayuda y confirmación se leen en ambos temas y anchos, sin desbordamiento horizontal nuevo visible. En móvil las capturas están desplazadas hacia la confirmación enfocada y no muestran el texto completo del aviso simultáneamente; no constituyen por sí solas evidencia visual completa del aviso móvil. La ejecución E2E verifica que el aviso está presente y contiene nombres antes de guardar.

Se revisó registro de cambio de huella HTML: un escenario modal:sale. La justificación de optgroup/orden coincide con el diff del selector. El JSON de evidencias contiene hashes, no el HTML comparado, por lo que la comparación de HTML completa queda atribuida al agente principal.

Límites restantes: no se ejecutaron suites completas por el revisor, no se certifica aún CI o SHA final. Los resultados finales de verify/E2E los informa el agente principal. No hay cambios de aplicación efectuados por este revisor.

## Cierre visual independiente (capturas finales compiladas)

Se inspeccionaron directamente las cuatro evidencias finales `04_EVIDENCIAS/NQP26-10_final_sede-1440-light.png`, `NQP26-10_final_sede-1440-dark.png`, `NQP26-10_final_sede-390-light.png` y `NQP26-10_final_sede-390-dark.png`. En las cuatro se leen juntos aviso nominal, opciones, significado de uso y confirmación. En 390 px el aviso completo y la confirmación están visibles, por encima del pie fijo y sin superposición. Queda cerrada la limitación visual específica de UI-02. Sin hallazgos P0–P2 nuevos.

El agente principal informa verify-02 completo con salida 0 (380 PASS, seis TODO y cero fallos), tres comprobaciones TypeScript, lint, formato, build y auditoría de distribución; e informa E2E D10 compilado aprobado. Estos resultados son del agente principal, no ejecuciones de este revisor. E2E completo y CI/SHA final se documentan por separado; no se atribuyen aprobaciones no observadas aquí.
