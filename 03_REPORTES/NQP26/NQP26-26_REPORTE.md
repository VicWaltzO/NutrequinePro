# NQP26-26 — Preparaciones pendientes por faltantes

**Implementado y validado para revisión. PR en borrador; pendiente revisión técnica posterior de ChatGPT y aprobación expresa del usuario.**

## Base y verificación previa

Fecha: 9 de noviembre de 2026, America/Bogota. GitHub confirmó PR #36 MERGED,
head 57b2b21df26fecf17c7934b4f1b9cebaf0169d53 y merge/main f1324e13b748e959ba32efa748de00232f148fb4.
Se actualizó origin/main y creó worktree independiente sobre ese merge, rama
codex/nqp26-26-preparaciones-pendientes. PR hacia main; no apilado porque36 ya
estaba fusionado. No se modificó36. Los cambios locales del checkout original
(AGENTS, demo y archivos externos) se preservaron.

Leídos AGENTS raíz/app, ficha oficial26, orden, matriz44, revisión24, fuentes
R10/R11/R12/R28, dependencias y contratos20/22/24 con código efectivo.
Orden respetada24→26→27→28→25; no se ejecutó25.

## Diagnóstico previo y diseño

microIngredients/Openings separan catálogo de macroinsumos. microPurchases/Lines
son hechos económicos anteriores al corte y no disponibilidad física.
microReceipts/Lines y microLedgers/ValuationEvents son entradas operativas22.
microFormulaHeads apunta a microFormulas/Lines publicadas inmutables24.
productions/productionProducts/productionCosts e inventoryMovements son historia
comercial distinta. El dispatcher y store existentes aportan sesión, CSRF,
replay, auditoría, transacciones y CAS global settings.revision.

Antes de editar se registró diagnóstico, brecha, archivos y riesgos en el contrato
público app/docs/actualizacion-seguridad/NQP26-26.md. Faltaba entidad de intención
pendiente y autorización comprobable de receta completa. Solución mínima:
microPreparations inmutable, una tabla nueva con FK a la fórmula publicada,
sin copiar dosis mutables ni reutilizar estados de producción comercial.

## Resultado y contrato

- ADMIN y OPERATOR pueden guardar intención; VIEWER consulta. Solo ADMIN continúa
  administrando fórmulas, compras y aperturas según contratos previos.
- MICRO_PREPARATION_CREATE recibe familia, formula_id activo publicado explícito,
  núcleos como cadena decimal hasta 2 decimales, fecha y expected_revision. Conserva
  autor/fecha del servidor, referencia de autorización y request_id. Estado PENDING.
- Rechaza borradores, receta inexistente/inactiva/otra familia, vacía, ingredientes
  inactivos y receta sin aprobación privada exacta. No se adoptan fórmulas nuevas.
- La configuración externa opcional micro_preparation_policies requiere ID de
  fórmula, familia, referencia de aprobación y conjunto exacto de PK/dosis en
  gramos. Compara todas las líneas; sin política bloquea. La fuente privada debe
  haber sido revisada por el responsable: publicar una receta parcial no acredita
  completitud. No se inventó listado empresarial ni se cargó política real.
- Dosis de microFormulaLines × centésimas de núcleo dan enteros en centésimas de
  gramo. Stock×100; no redondea 0.01 g a cero. UI conserva 5 decimales de kg.
- Si el libro tiene eventos aceptados, usa su saldo; de lo contrario apertura.
  Sin saldo registrado cuenta 0 con aviso explícito. Nunca suma apertura+libro ni
  compras documentales históricas.
- GET autenticado /api/micro-preparations evalúa fecha/revisión y artículos con
  identidad, requerido, disponible y faltante. UI consulta tras cambio de estado,
  recuperación de foco o Reevaluar materiales. No escribe al evaluar.
- Suficiencia MISSING muestra Pendiente por faltantes. POTENTIALLY_RESUMABLE solo
  informa que puede solicitar asignación futura. Todas las órdenes conservan
  PENDING: no existen núcleo terminado, reserva ni asignación por planificación.
- Dos órdenes pueden competir por el mismo saldo físico; aviso permanente indica
  saldo compartido y que no garantiza atención simultánea. No hay prioridad por
  antigüedad ni asignación automática después de compras.
- El editor congela ID/revisión al abrir; cambiar familia es explícito. Conserva
  request_id/payload ante resultado de red incierto aunque se reevalúe. Replay
  canónico recupera la orden; cuerpo distinto o actor distinto rechazan.

## Persistencia e historia

Migración 0005 aditiva: CHECK de familia/cantidad, FK fórmula, UNIQUE request_id,
triggers de identidad/estado/fecha/actor y no actualización/eliminación. Migraciones
0000–0004 intactas. Una transacción guarda cabecera, auditoría y revisión; guard
CAS y revisión esperada impiden pérdidas entre escritores. Prueba independiente
falla la última FK después de cabecera válida y comprueba rollback total.

Upgrade desde0004 conserva hashes de tablas existentes. Respaldo y restauración
de la base nueva y reversión por restauración del respaldo0004 ensayados en datos
sintéticos externos. El arranque sigue sin migrar ni crear bases automáticamente.
No se abrió base empresarial. Las comparaciones de TABLES protegidas conservan
ventas, productos, producciones/costos/formulaciones y movimientos existentes.
Guardar planificación no genera RECEIVE/ISSUE, gastos, cambios de costo promedio,
sacos, núcleos terminados ni consumo. La compra22 sí realiza su entrada y gasto
legítimos una vez; consultar los pendientes no los repite.

## Validación efectiva

| Control | Resultado |
|---|---|
| Matriz oficial | 44/44 APROBADO, con evidencia por control |
| verify local |572 casos, 566 PASS,6 TODO históricos,0 FAIL; EXIT0 |
| TypeScript/lint/formato | Tres TypeScript, lint y format:check PASS |
| Build/distribución | Build final de verify PASS; auditoría distribución PASS, sin privados |
| E2E completo |47 PASS,0 fallos/skip/TODO; EXIT0, después del build final |
| Revisión independiente |8/8 pruebas propias PASS;2 P2 corregidos y cerrados; sin P0–P2 abiertos |
| UI |1440 y 390 emulado, claro/oscuro, teclado/foco,8 capturas; detector sin hallazgos |
| HTTP |401/403/422, CSRF, sesión/actor, roles, replay200 y conflicto409 |
| SQLite |CAS 2 conexiones, FK tardía, inmutabilidad, upgrade/backup/restore/rollback sintéticos |

E2E incluye guardar 20 núcleos con faltantes, dos órdenes compitiendo, compra posterior,
reevaluación sin consumir/asignar, recarga, roles y respuesta perdida tras commit
del servidor: reintento con idéntico payload/request_id y una sola orden.
Unitarias incluyen dos familias, suficientes/parciales/sin saldo, dosis mínima,
fracciones con oráculo entero, histórico 25 kg vs apertura 5 kg y versión posterior.

Revisión independiente realizada por otro agente con pruebas nuevas. Encontró
P2 de rango al convertir saldos grandes (corregido hasta 1e14 centésimas exactas) y
P2 de duplicación por reintento UI tras reevaluación (ID local/snapshot y E2E
adversarial). Acta, código y logs incluidos. No equivale a revisión humana final.

Intentos previos conservados/documentados: tipos de StoreOptions/JS y dependencia
node:fs trasladada a shared; Primer verify:572casos/563PASS/3FAIL/6 TODO; expectativas históricas de
conteo SQL, selector fijo y puerto0000 actualizadas sin reducir comprobaciones.
E2E inicial falló por localizador ambiguo de dos
cantidades iguales, corregido acotando la primera orden. Un intento E2E dirigido paralelo a las pruebas no inició: node-backend rehace
dist-node sin public-client; diagnosticado ENOENT y repetido secuencialmente
después del build final. Otro intento E2E detectó un campo equivocado en la propia aserción del evento
(events[0].type en lugar de events[0].input.type, contrato23); se corrigió
la prueba y se esperó el ocultamiento natural del toast para capturas estables.
El dirigido final y la repetición global pasaron. No se redujo cobertura
ni ampliaron timeouts para aprobar. Véase attempts.md y logs en ZIP.

## GitHub y CI sobre SHA final

Commit: **fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce**. PR **https://github.com/VicWaltzO/NutrequinePro/pull/37**, OPEN/DRAFT, merged=false.
Push confirmado y worktree limpio. Diff y fuentes del commit incluidos en ZIP.
Ambas CI verificadas sobre el SHA completo final, con pasos verify y E2E success.
En cada CI:572 casos/566 PASS/6 TODO/0 FAIL; E2E47/47 PASS,0 fallos/skip/TODO:

- pull_request: https://github.com/VicWaltzO/NutrequinePro/actions/runs/42639571653 · success · SHA fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce
- push: https://github.com/VicWaltzO/NutrequinePro/actions/runs/42639513355 · success · SHA fe3e4beb84ca2dfcfa61c6a4c61dea770b56e1ce

## Alcance y límites pendientes

Sin NQP26-27, NQP26-28, NQP26-25 ni NQP26-29; sin reserva empresarial I14–I19, merge o despliegue.
Aviso global R10 transversal diferido a 36/38; advertencia local implementada.
No smartphone físico ni certificación WCAG integral. Suficiencia es evaluación
de saldo, nunca garantía ni autorización de consumo. Política real y recetas
completas siguen pendientes de aprobación privada; no se habilitó uso empresarial.
Impeccable detectó sidecar de DESIGN.md desactualizado; no se amplió esta tarea
para regenerarlo (comando document disponible para revisión posterior).

## Entrega exacta

1. 03_REPORTES/NQP26-26_REPORTE.md (este archivo).
2. 03_REPORTES/NQP26-26_MATRIZ.csv.
3. 04_EVIDENCIAS/NQP26-26_EVIDENCIAS.zip.
4. 05_BITACORA/NQP26-26_ORDEN_CODEX.md.

ZIP con fuentes de código, contrato, pruebas, logs locales/CI, capturas,
acta independiente, fuentes26 recibidas y respaldos exclusivamente sintéticos;
MANIFEST_SHA256.json verifica todas las otras entradas y no se auto-hashea.
Conservados originales24. Esta entrega no autoriza fusionar, desplegar ni operar
con datos reales; pendiente revisión técnica posterior de ChatGPT y aprobación
expresa del usuario.
