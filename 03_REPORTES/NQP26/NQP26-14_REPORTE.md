# NQP26-14 · Informe técnico final

Fecha: 1 de noviembre de 2026 · America/Bogota.

**Implementación y validación completadas; preparada para revisión técnica posterior de ChatGPT.** Matriz de cobertura: **64/64** contextos comprobados, **43 objetivos A–Z** y **21 excepciones**. Matriz de aceptación: **43/43 controles aprobados en el alcance de implementación y evidencia**. Esto no concede aprobación empresarial ni autorización de integración o despliegue.

[PR #26 en borrador](https://github.com/VicWaltzO/NutrequinePro/pull/26) · SHA final **87045d8be85dce589f160de6235e326619fc0979**. Push y ls-remote cotejados; worktree limpio. Un commit, 23 archivos de app, 1159 inserciones y 42 eliminaciones. Sin fusión ni despliegue.

## Resultado funcional

La utilidad pura `shared/lib/nominal-order.mjs` centraliza `Intl.Collator('es-PE', {sensitivity:'base', numeric:true})`. Ordena una copia por etiqueta visible y desempata por texto NFC/minúsculas, ID estable y posición fuente. Los objetos originales y sus IDs permanecen intactos. `Select` exige opt-in `order="nominal"`; la política predeterminada sigue siendo `preserve`. Strings usan la misma traducción `label(code)` del render; objetos, `name`. Placeholders quedan fuera de la lista nominal; OTHER sigue fijo al final únicamente en PaymentFields y CostRows. CompanyFields no incorpora OTHER.

Los 41 contextos nominales y dos agrupados reutilizan ese núcleo. SaleForm conserva Sedes del cliente antes de Otras sedes, principal y consentimiento ONE_TIME/LINK. SaleLineEditor ordena solo las opciones de cada línea, preservando tarjetas, índices y pedidos. CustomerSiteFields genera new:index sobre la fuente original y después ordena la proyección por nombre sin el sufijo visual; el fallback de principal y new_sites no cambian. La búsqueda filtra antes de ordenar y conserva consulta/checks/vínculos.

FormulaForm ordena producto e ingredientes sin cambiar el primer producto/ingrediente fuente usado como default, ni filas, dosis o versiones. Añade nombre accesible Insumo N por fila. Los filtros de activos/deuda/lotes, unidades BAG/BOTTLE/UNIT y dependencias BOTTLE/FIXED/DIRECT_STOCK permanecen intactos. Veinte secuencias de negocio y el único mes cronológico se preservan. No se modifican APIs, esquema, migraciones, comandos autoritativos, reglas comerciales, históricos ni reservas.

Los archivos funcionales afectan RecordFilters; CustomerSiteFields; PaymentForm/PaymentFields; CompanyFields/ProductFields; ExpenseFields; InventoryAdjustmentFields; CostRows/FormulaForm; SaleForm/SaleLineEditor/sale-sites; Select y utilidad/declaración. Se añaden tres archivos de pruebas, se actualiza el golden de forma controlada y se corrigen dos preparaciones de pruebas existentes. Lista exacta y diff en 05_BITACORA/NQP26-14_ARCHIVOS_MODIFICADOS.txt y 04_EVIDENCIAS/NQP26-14/full-final.patch.

## Base, aislamiento y fuentes

La revisión recibida conservaba el estado histórico OPEN/DRAFT de PR25. La consulta viva inicial confirmó PR25 fusionado y origin/main **46bf47e92c9d89539073b5112b0bb0acc4817432**. El último fetch siguió mostrando ese mismo SHA, sin deriva. Se creó worktree gestionado independiente `C:/Users/vicve/.codex/worktrees/nqp26-14-orden-az/Nutrequine Pro`, rama `codex/nqp26-14-orden-az-automatico-en-todos`, desde main actualizado. Los cambios previos del checkout original no se tocaron.

Las 16 fuentes extraídas coinciden por SHA-256 con el ZIP original preservado. El inventario del ZIP coincide campo por campo con la base: 64 filas y 23 atributos. No se modifican informes históricos. Toda la entrega se centraliza en la raíz oficial `C:/Users/vicve/Documents/ChatGPT/Nutrequine Pro/Actualizacion_2026-10-24_Codex`: informes/matrices/revisión en 03_REPORTES, evidencia en 04_EVIDENCIAS/NQP26-14 y decisiones/SHA/trazabilidad en 05_BITACORA. Outputs del worktree y TEMP/TMP de las suites apuntan a esa evidencia. Git solo incluye los 23 archivos seguros de app; no logs, capturas, bases ni configuración privada.

## Verificación local final

Árbol verificado y commit coincidentes: **8617eeed57b4c893305862c0207fd6326ab5d90c**. No se modificó fuente después de verificarlo.

| Control | Resultado real final | Evidencia |
| --- | --- | --- |
| `npm.cmd run verify` | exit0; 502 casos, **496 PASS**, seis TODO I14–I19, **0 FAIL/skip/cancel**; tests 561362.834 ms | verify-04.log y verify-04-exit.txt |
| TypeScript | check, check:node y check:client correctos | verify-04.log |
| Lint, formato y build | correctos | verify-04.log |
| Auditoría de distribución | 2080 archivos, 69 paquetes runtime, cero privados/retirados | verify-04.log |
| `npm.cmd run test:e2e` | secuencial después del build final; Chrome; **38/38 PASS**, cero fallos/omitidos/cancelados/TODO; 1152896.5801 ms | e2e-full-03.log y exit.txt |
| Integración del inventario | 64 IDs, 43 objetivos y 21 excepciones; 31 declaraciones consumidoras AST | nominal-contexts.test.mjs; verify-04.log |
| Golden | 66 escenarios, 20 hashes modificados; igualdad canónica salvo orden de opciones y aria-label Insumo N | golden-proof.json y script reproducible |

Las pruebas del núcleo/Select cubren números naturales, tildes/caso, copia congelada, identidad, empates/determinismo, traducciones, OTHER/placeholders, vacíos, altas/edición/refresh y selección por ID. La integración monta consumidores y contenedores reales: nueva/draft/correct, alta/edición/ficha y producción/reapertura/conciliación; compara estado de dominio íntegro antes/después de render. Chrome comprueba grupos/principal, alta rápida, nombre editado y refresh de state, búsqueda/checks, retirada y reajuste new:index, payload y persistencia de venta/cliente/fórmula, recarga, cambio de producto y dosis/ingredientes, teclado/foco, 1440/390, claro/oscuro y ADMIN/OPERATOR/VIEWER según permisos. Incluye estados, entrega, condición, roles, movimiento, confirmación y políticas de producto como negativas semánticas. Solo abrir/elegir opciones no cambia revisión ni auditoría del estado HTTP.

## Revisión independiente y correcciones

Revisor sin historial de implementación inspeccionó código y pruebas, ejecutó **69/69** unitarias/SSR y **4/4** dirigidas propias, y reprodujo golden **66/20**. Detectó dos P2 de cobertura: mapping collections/contenedores y faltantes interactivos de roles/cambio de fórmula/negativos. Ambos se corrigieron y revisaron de nuevo. Dictamen final: **sin P0–P2 identificados abiertos**. El revisor leyó los logs finales Chrome y comprobó ambos checks CI; distingue esas lecturas de sus ejecuciones propias. No se presenta como GitHub Review formal ni aprobación empresarial.

Se conservan todos los intentos fallidos. Verify01 detuvo lint por ternario anidado; se sustituyó por condiciones equivalentes y se repitieron las suites. Full01 terminó 37/38: una fecha fija 2026-11-01 del fixture ya no quedaba después de las rectificaciones del reloj servidor. El test ahora calcula el día siguiente al máximo de las fuentes de actividad, con la zona horaria del consumidor, manteniendo sus aserciones. Full02 terminó 37/38: el panel no cerró tras un gesto CDP; la misma prueba pasó aislada. Se agregaron precondiciones observables de foco, fin de transición y hit-test del punto inicial antes del mismo gesto y la misma aserción inert. **La posición/listener históricos del intento fallido no se midieron; no se da su causa exacta por demostrada.** El caso definitivo pasó aislado y dentro de full03 completo. No se aumentaron timeouts, retiraron aserciones ni modificó runtime para acomodar fixtures. Otros fallos iniciales de preparación (BOM/VM/montajes/campos condicionales) y sus correcciones están detallados en la bitácora.

## CI del SHA final

Ambas ejecuciones están **completed/success** y asociadas a **87045d8be85dce589f160de6235e326619fc0979**, confirmado por conector y revisión independiente:

- [Run 41303172389](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41303172389), job124838156512: verify y E2E success; **496 PASS + seis TODO, 0 FAIL; E2E38/38**. Tests 33843.360597 ms; E2E237960.173251 ms.
- [Run 41303132796](https://github.com/VicWaltzO/NutrequinePro/actions/runs/41303132796), job124838036977: verify y E2E success; **496 PASS + seis TODO, 0 FAIL; E2E38/38**. Tests 46652.376512 ms; E2E290003.484509 ms.

Los logs completos, pasos, metadatos y resultados parseados se guardan en CI_PR26_JOB.log, CI_SECOND_JOB.log, CI_FINAL.json, CI_RESULTS.json y NQP26-14_CI_REVISION_INDEPENDIENTE.json. Sin omitidos ni cancelados en ambas CI. Avisos no bloqueantes: acciones checkout/setup-node v4 con transición Node20→24 y aviso ubuntu-latest26. No son fallos de la aplicación ni motivo para cambiar workflows en esta tarea.

## Límites y entrega

SSR usa hooks inertes y estados de interfaz preparados en memoria: acredita presentación contextual, no interacción ni permisos. Los 64 IDs no representan todas las combinaciones posibles rol/estado/catálogo, ni hay captura individual de cada ID; Chrome/capturas son representativos por consumidor. El barrido AST cubre total y archivos de select/Select, no toda futura tecnología de selección. Se inspeccionaron cuatro capturas finales de venta a 1440×1000 y 390×844 claro/oscuro, con foco visible y sin desbordamiento horizontal; contenido bajo pliegue sigue en body desplazable. El popup nativo cerrado no muestra opciones: su orden se valida en DOM/selección/payload. No hay auditoría WCAG completa, lector de pantalla ni dispositivo físico. Se conserva el fallback histórico de FormulaForm anterior al filtro fabricable y las seis TODO fuera de alcance.

Paquete local de revisión: `04_EVIDENCIAS/NQP26-14_ENTREGA_REVISION_CHATGPT_87045d8.zip`; manifiesto y SHA-256 en 05_BITACORA.

Entregables: este informe, ambas matrices completadas, revisión independiente, diagnóstico, contrato efectivo, validación visual, ficha completada, cierre JSON, manifiestos y paquete de revisión en la carpeta oficial. El PR permanece **OPEN/DRAFT, merged=false**, base main y head final cotejados. **Sin datos empresariales reales, activación de reservas, fusión, despliegue ni aprobación automática.** La revisión técnica posterior de ChatGPT y la decisión humana quedan pendientes.
