# NQP26-38 — ORDEN TÉCNICA PARA CODEX

**Título oficial:** Alertas globales minimalistas, agrupadas y apilables. **Prioridad P1**, fase 13.  
**Fuentes obligatorias:** ficha oficial `NQP26-38_FICHA_OFICIAL.md` (en ZIP de evidencias), R20, R51 y ALERTA-01 del kit.  
**Matriz complementaria:** `NQP26-38_MATRIZ.csv`, **53 controles** en estado PENDIENTE.

## 0. Puerta de autorización / GitHub

1. Consultar estado vivo de PR #50, `origin/main`, SHA head y última revisión Codex. En revisión ChatGPT, PR #50 figura **MERGED** en `6c75d44b66971bb38be36b420935aa9f93684fbb` y Code Review Codex `completed` sin hallazgos. Corroborar otra vez.
2. Esta orden **no autoriza merge ni despliegue** de NQP38. Crear worktree separado desde main actualizado, sin tocar datos reales ni el checkout anterior.
3. Leer `AGENTS.md`, `app/AGENTS.md`, la ficha oficial, `A_BACKLOG_UX_LOGISTICA_v1.1.md` (ALERTA-01), `B_REGLAS_OPERATIVAS_R01_R54.md` (R20/R51), y código real.
4. Diagnóstico documentado antes de editar, con mapa: `pendingStock(state)` → `PendingStockBanner` global (`AdminWorkspace`) y `microAlerts(s,authorized,orders)` → `/api/micro-preparations` → `MicroPreparations` local.

## 1. Objetivo y reglas

- **Ventas:** una sola franja con pedidos pendientes de cobertura y detalle por producto y presentación; reutilizar `pendingStock(state)`; conservar enlaces a pedidos, distinción de sacos por producir frente a frascos por abastecer y prioridad.
- **Microinsumos:** una sola franja minimalista de microinsumos bajo mínimo (por ejemplo, 8 bajos = «8 microinsumos requieren reposición»), desplegable con 8 elementos. Reutilizar el cálculo NQP36 y su GET protegido; la fórmula no debe copiarse ni exponerse fuera de contratos actuales.
- **Apilamiento:** categorías distintas (ventas, micros) aparecen simultáneamente, separadas y sin obstruir controles. No crear una franja por ingrediente ni por pedido.
- **Persistencia:** recalcular con fuentes reales tras navegar/recargar/operar; eliminar avisos al cubrir; mantener revisión y sesión válidas; prevenir respuestas asíncronas atrasadas.
- **Por orden:** las advertencias específicas de preparaciones permanecen donde corresponden; no mezclarlas en el resumen global preventivo salvo decisión empresarial adicional.

## 2. Contratos y alcance excluido

- NQP36: `microPhysicalStock`/`microAlerts`, unidades 0.01g, fórmula publicada activa autorizada; falta de saldo/apertura/fórmula se comunica como desconocido, no como suficiente.
- NQP08: `PendingStockBanner` ya es global, y `pendingStock` agrupa faltantes de ventas. No duplicar agregadores ni sumar pesos/unidades incompatibles.
- Mantener permisos NQP37, CSRF, sesión y GET sin mutación. Si se cambia una API, justificar y protegerla; preferir reutilización sin endpoints/tablas nuevas.
- I14–I19 reservas parciales siguen TODO/deshabilitadas. No habilitar funcionalidades escondidas para hacer aparecer avisos ni alterar ventas, stock, costos, gastos, fórmulas, auditorías, cierres o migraciones.
- No adelantar NQP39 ni NQP40; no regenerar sidecar Impeccable salvo decisión expresa o afectación directa.

## 3. Validaciones obligatorias

- Acreditar cada control de la matriz con evidencia real; especificar no aplicables con motivo y aprobación si procede.
- Pruebas de unidad e integración: 8 microinsumos bajos, combinación con ventas, resolución, 7 sacos, múltiples ventas por presentación, CascoPlus+ en frascos, órdenes históricas de preparación sin mezclarlas.
- Lecturas sin escritura y actualización en mismo cliente y tras recarga; roles ADMIN/OPERATOR/VIEWER; sesión expirada y GET fallido; mecanismos de prevención de alerta obsoleta.
- E2E accesibles para móvil 390px/escritorio 1440px, claro/oscuro, teclado/foco, expansión/contracción, contraste y sin superposición.
- Ejecutar verify completo (TypeScript/lint/formato/build/distribución), E2E global sobre build final, pruebas SQLite/HTTP si aplican y revisión independiente **sin contexto previo**. No exceder **2 ciclos automáticos** de correcciones; P0–P2 pendientes ⇒ bloquear.
- Confirmar CI **push y pull_request** en el SHA final (no únicamente un log local ni un SHA anterior). Los temporales perdidos no son evidencia.

## 4. Entrega exacta y gobernanza

Generar exactamente 4 archivos oficiales bajo `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`:

- `03_REPORTES/NQP26-38_REPORTE.md`
- `03_REPORTES/NQP26-38_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-38_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-38_ORDEN_CODEX.md`

Publicar PR **en borrador**, con code review independiente, reporte/bitácora y manifiesto SHA-256. **NO fusionar, NO desplegar, NO usar bases empresariales reales**. Revisión técnica posterior de ChatGPT y autorización humana expresa necesarias.

## 5. Definición de completado

No dar NQP38 por completada solo con UI estética o con un `verify` verde: deben coexistir y funcionar ambas categorías globales, agruparse correctamente, desaparecer al resolverse y preservar accesibilidad/permisos/historial. Adjuntar evidencias sintéticas.

## Bitácora de recuperación y cierre

Última autorización humana: «Autorizo más ciclos, los necesarios para completar la tarea 38». Sustituye el límite anterior para completar exclusivamente NQP26-38. No autoriza merge, despliegue, datos empresariales reales ni NQP39/40.

- Base 6c75d44b66971bb38be36b420935aa9f93684fbb; entrada bloqueada 26a1c8e preservada. Checkout ajeno intacto.
- Dos bloqueos iniciales corregidos: 66 golden históricos sin cambios, aislamiento exacto con pruebas negativas; lint cero advertencias y efecto con secuencia/active/abort/cleanup conservados.
- L12 corregido solo en pruebas: observación/activación en una tarea del navegador, backend 401 tras revocación, comprobaciones anteriores conservadas. Dos ordenaciones reales deterministas aprobadas: detección proactiva y refresco.
- verify completo nuevo PASS: 776 tests, 770 PASS, 0 FAIL, 6 TODO históricos. TypeScript, lint, formato, build y distribución PASS. E2E global nuevo 60/60 PASS, 0 FAIL; sin reutilizar logs históricos.
- Revisión independiente con pruebas propias contra SHA final bc0fde250e224140f4f5aa38581a92d2ddd79817, sin hallazgos P0–P2. Acta, scripts, logs y manifiesto conservados.
- Push SINCRONIZADO_Y_VERIFICADO_EN_ORIGIN; PR https://github.com/VicWaltzO/NutrequinePro/pull/51 en borrador; CI push y pull_request SUCCESS sobre el SHA final.
- Exactamente cuatro archivos oficiales. El ZIP preserva el bloqueo anterior como historial. Sin fusión ni despliegue. Revisión ChatGPT y autorización humana de integración pendientes.
