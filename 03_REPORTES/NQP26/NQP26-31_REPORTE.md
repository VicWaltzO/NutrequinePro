# NQP26-31 — Reporte de implementación

Estado: COMPLETADA EN EL ALCANCE AJUSTADO POR EL USUARIO; VALIDACIÓN TÉCNICA Y AMBAS CI APROBADAS. Pendiente revisión técnica posterior de ChatGPT y autorización expresa de integración.

## Base, autorización y aislamiento

PR #43 integrado, head e742281d1c8cc6cc2e2c9887aaf27a79e214cb64 y merge/main 9725ded4aabc0505e95cb3f61249f9ce7c45278d, verificados en GitHub y mediante fetch antes de crear worktree. El preflight inicial se detuvo por falta de permiso acreditado. El usuario respondió «Autorización permitida» a la solicitud específica de confirmar esa integración, lo que permitió reanudar. Es confirmación posterior: no se inventa autorización previa al merge. Historial del bloqueo preservado dentro del ZIP.

Worktree independiente: C:/Users/vicve/.codex/worktrees/nqp26-31-costo-real/Nutrequine Pro. Rama codex/nqp26-31-costo-real. Checkout original y cambios previos preservados. Diagnóstico técnico archivado antes del primer cambio funcional en DIAGNOSTICO_PREVIO.md.

Commit final: 3082d9dabbcfcfebfa3ac73cd64e45e4d4f22b16. Push comprobado por igualdad HEAD/remoto y worktree limpio.
PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/44

## Decisiones de negocio expresas

La inspección encontró que los costos de envases y extras legacy referencian productions, no las jornadas nuevas. Asimismo, NQP32 permite conciliaciones posteriores al cierre sin definir congelación de costo definitivo. Se presentaron opciones concretas antes de programar semántica nueva. El usuario eligió:

1. «Sí, usar la conciliación confirmada» como fuente económica de macroinsumos, sin gasto/pago nuevo; servicio incluido una sola vez.
2. «Mostrar solo costo informativo variable». Por ello NO se congela costo definitivo; la vista cambia con la última conciliación confirmada sin cambiar costos históricos. A31-31 queda AJUSTADO_AUTORIZADO.
3. «Sí, registrar importes documentados por producto»: envases efectivamente consumidos y otros costos directos, con referencia y revisión; cero explícito y flete separado.

Los documentos del paquete se leyeron como especificación, no como permiso de fusión/despliegue. Se leyeron ficha oficial completa, reglas R37–R42 y fronteras, AGENTS y fuentes pertinentes.

## Resultado y composición

Por línea-producto se suman: microinsumos históricos exactos atribuidos por núcleos vinculados + macros de última conciliación confirmada + servicio S/250/t encargada + envases y otros directos documentados. El snapshot NQP32 ya contiene el servicio; el cálculo separa sus componentes y lo incorpora una sola vez.

Los microinsumos usan ISSUE/confirmación NQP28 y sus fracciones originales; no usan precio actual ni costo manual legacy del núcleo. Sustituciones y mezclas conservan fórmulas y proporciones efectivas. No se vuelven a consumir existencias.

Los documentos de envases/extras reemplazan su aportación anterior en la vista, con historial auditable; no se acumulan versiones. No se suman expenses y productionCosts ni se adivinan vínculos legacy. Las referencias y la revisión humana no verifican automáticamente la autenticidad de comprobantes externos.

El divisor son sacos completos reales de cada producto; no se mezclan costos entre Potripregnant, Nutrelin e Hi-Performance. La merma normal se absorbe en ese divisor sin pérdida monetaria adicional. Cero sacos mantiene total conocido y unitario indefinido; se conserva el contrato NQP30 que admite cierre cero solo para plan menor de 25 kg. Faltante permanece desconocido y no se transforma en cero.

Fracciones BigInt para suma/división; redondeo a céntimos solo al presentar, con total y unitario exactos consultables. Sumas agregadas válidas mayores al límite individual no rompen la vista. Sin promedios, costo de ventas, NQP33/34 ni reservas I14–I19.

## Criterios oficiales

| Criterio | Verificación |
|---|---|
| Microinsumos según consumo exacto | Confirmaciones/ISSUE históricos, pruebas 10+10 y 4+6, comparaciones racionales |
| Costo separado por producto | Integración con tres líneas y referencias documentales propias |
| Divisor real, no teórico de 40 | Casos 40, 39, 38 y 0; C/39 y D/38 por separado |
| Preservar periodos cerrados | Igualdad de cierres, ISSUE, ventas, costos, gastos y movimientos históricos; lectura variable sin recosteo |

## Archivos y persistencia

13 archivos de la tarea en el commit: nuevo módulo mill-cost.mjs y sus declaraciones; detalle/formulario; integración en JourneysView y modal; handler y guardas de store; tests focales/independientes/E2E; resumen sanitizado app/docs/actualizacion-seguridad/NQP26-31.md. Diff completo archivado.

MILL_COST_INPUT usa correcciones y auditoría existentes, CAS, transacción SQLite y replay estricto por actor/payload. Guardas validan historial e importación. Sin nueva migración; 0000–0010 idénticas. final_cost_cents permanece null; no se alteran MILL_CLOSE ni sus movimientos. No crea gastos, pagos, asientos ni inventario. ADMIN/OPERATOR registran, VIEWER consulta, sin GET con escrituras. La integridad de aplicación/importación no protege frente a edición de bytes SQLite por un administrador externo.

## Validación real

- Baseline de dependencias: 27/27; npm ci en worktree con Node 24.18.
- Focales de la tarea: 11/11, más 4/4 independientes.
- SQLite sintética en disco: replay y colisiones actor/payload, CAS dos conexiones y dos procesos, rollback SQL tardío/auditoría, importación e inmutabilidad, backup y restore equivalentes, integrity_check y foreign_key_check.
- HTTP real: sesión, CSRF, 401/403/422/409, ADMIN/OPERATOR/VIEWER, reintento y GET sin mutación.
- npm run verify completo: 672 pruebas; 666 PASS, 0 FAIL y 6 TODO históricos I14–I19. Tipos raíz/Node/cliente, lint, formato, build y check:distribution aprobados; 0 archivos privados en distribución.
- npm run test:e2e global después de build: 54/54 PASS, 0 FAIL, 0 omisiones. Chrome local, datos sintéticos; 1440/390 claro/oscuro. Incluye cierre, conciliación variable posterior, 40/39/38/0, pérdida de respuesta, replay y dependencias históricas.
- Detector de UI: []; revisión visual independiente ship sobre 17 capturas reales, con pendiente/cero, fuentes y comienzo/final del formulario. No móvil físico ni auditoría WCAG integral; contraste no medido.
- Revisados diff, exclusiones y formato final del único resumen documental actualizado tras verify. Logs iniciales y fallidos conservados, sin afirmar que fueron ejecuciones aprobadas.

## Revisión independiente y límite AUTO

Revisor /root/independent_review iniciado sin contexto: diff completo y pruebas propias. Único P2: agregado que excedía el límite individual y rompía la vista. Corregido y comprobado mediante comparaciones racionales exactas. Sin P0–P2 pendientes observados. La primera revisión visual pidió ampliar capturas, sin defecto demostrado; veredicto final ship. Documenter independiente confirmó preservar PRODUCT.md/DESIGN.md sin nuevos tokens o estilos globales. Sidecar stale preexistente fuera de alcance.

Cómputo conservador: DOS lotes de corrección automática: (1) snapshot inicial nulo para replay SQLite; (2) lint y agregado BigInt/P2 independiente. Recapturas solo de evidencia. No tercer lote funcional ni autorización extrapolada.

## CI remotas

SHA exigido: 3082d9dabbcfcfebfa3ac73cd64e45e4d4f22b16.
Push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43586543868
Pull request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43586569776
Ambas ejecuciones finalizaron success sobre el SHA final exacto. Los pasos verify y test:e2e aprobaron en ambas; sus extractos de logs confirman 672 pruebas / 666 PASS / 0 FAIL / 6 TODO y E2E 54/54, sin omisiones. Metadatos de ejecuciones/jobs y extractos de logs archivados en CI_FINAL.json. PR #44 confirmado abierto, draft=true, merged=false y head igual al SHA final. Sin nuevos commits tras esas CI.

## Entrega y límites

Exactamente cuatro archivos NQP26-31_ en 03_REPORTES/04_EVIDENCIAS/05_BITACORA. Matriz: 61 controles complementarios, no sustituyen los 4 oficiales. Evidencias: fuentes, autorización, diagnóstico previo, decisiones, logs, revisión, capturas sintéticas, hashes de migraciones y diff; manifiesto SHA-256 verificable. El ZIP y datos locales no se publican en Git.

Sin merge, despliegue, datos empresariales reales, reservas ni anticipación NQP33/34. Integración pendiente de revisión técnica posterior y autorización humana expresa.
