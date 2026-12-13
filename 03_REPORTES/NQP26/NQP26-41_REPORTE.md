# NQP26-41 — Reporte de implementación

Fecha: 7 de diciembre de 2026. Rama: `codex/nqp26-41-importacion-autorizada`. Implementación en `app/`, sin worktrees.

## Alcance entregado

F1–F5 implementan la importación privada de catálogo y fórmulas maestras mediante JSON versionado, preview de solo lectura, diagnósticos de conflicto, creación transaccional de catálogo y versiones borrador, recibo idempotente y auditoría minimizada. La importación no publica, autoriza, crea existencias, compras, consumos o costos, ni recalcula historia. La autorización/revocación ahora es explícita, ADMIN, vinculada a composición y registrada como eventos SQLite append-only.

El corte de políticas de `server.json` a SQLite se hace de forma explícita después de que ambas familias estén representadas en el registro SQLite; el arranque no sincroniza ni altera políticas. Conflictos JSON/SQLite bloquean preparación. La pantalla de configuración inicial solo aparece a ADMIN cuando el catálogo de 17 IDs no está completo. Fórmulas se muestran en Producción → Fórmulas; catálogo, compras y existencias permanecen en Inventario → Microinsumos. La alerta global es compacta, contraída y accionable.

El perfil `NQP26-41-INITIAL` valida el criterio inicial 17 IDs 1–13 y 15–18, ID14 reservado, totales por núcleo/lote y 150 g para ID13, pero no fija dosis para futuras versiones. No hay receta empresarial hardcodeada.

## Límites de verificación

No se proporcionó el paquete privado autorizado ni una ruta de instalación empresarial. La implementación y pruebas usaron exclusivamente datos sintéticos. Sigue pendiente solo el cotejo línea por línea de la composición real con la fuente empresarial; no se leyó ni modificó base empresarial.

La secuencia de cierre está documentada en `NQP26-41_RESULTADOS.md`. La matriz oficial A01–A24 se conserva en `NQP26-41_MATRIZ.csv`. La revisión está en `NQP26-41_REVISION_INDEPENDIENTE.md` y la bitácora en `05_BITACORA/NQP26/NQP26-41_BITACORA.md`.

## Entrega

Commit local y ZIP sanitizado se registran al completar el cierre. No se hizo push, merge, despliegue ni integración a `main`.
