# NQP26-41 — Orden de implementación funcional

## Autorización y alcance

La solicitud NQP26-41 del 6 de diciembre de 2026 autoriza la implementación local de F1–F5 en la rama `codex/nqp26-41-importacion-autorizada`. Se aplica el diseño recomendado: importación explícita de paquete privado, borradores, autorización separada en SQLite, transición compatible desde `servidor.json`, diagnóstico por familia y acceso de fórmulas en Producción.

El paquete empresarial y una ruta de instalación real no fueron proporcionados. Por tanto, el trabajo y sus verificaciones usan datos sintéticos. No se accedió ni modificó una base empresarial. El cotejo de la composición real queda pendiente; no bloquea el desarrollo sintético.

## Invariantes

1. El paquete privado se lee en memoria, con límites, esquema versionado y validación del servidor. Nunca se registra su contenido, alias, dosis o referencias empresariales.
2. El perfil opcional `NQP26-41-INITIAL` permite validar el criterio inicial: 17 IDs operativos 1–13 y 15–18; ID14 reservado; Rosado 16.65 kg/núcleo y 333 kg/20; Verde/Amarillo 17.45 kg/núcleo y 349 kg/20; ID13 150 g/núcleo en ambas. Este perfil no es una restricción permanente para fórmulas futuras.
3. Preview es de solo lectura y devuelve conflictos/códigos y conteos. Importación revalida contenido, hash y revisión base.
4. El commit SQLite agrupa catálogo nuevo, versiones borrador, recibo e historial auditado. Paquete repetido con el mismo hash es idempotente; con hash distinto se rechaza. Cualquier fallo revierte el conjunto.
5. Importar no activa ni autoriza fórmulas y no modifica openings, ledger, compras, recibos, movimientos, costos, existencias, producciones o snapshots.
6. Publicación es una acción separada. Autorizar y revocar son decisiones ADMIN auditables mediante eventos append-only. La composición se resume con hash; la referencia de aprobación no se guarda en texto legible.
7. Políticas heredadas continúan efectivas hasta un corte SQLite explícito. No se sincronizan al inicio. La discrepancia entre fuentes bloquea preparación.
8. Las respuestas de diagnóstico no contienen composición ni referencia comercial. Los avisos globales permanecen compactos y contraídos.
9. Sin push, merge, despliegue o cambios empresariales reales.

## Fases

### F1 — Esquema y validación

Migración aditiva 0013 para eventos de autorización y recibos de importación; estructuras JSON estrictas, hash canónico compartido, preflight de catálogo, familias, ID operativo, suma, conflictos e idempotencia.

### F2 — Transacción y auditoría

Importación ADMIN restringida, CAS por revisión de settings, rollback SQLite, recibo hash/conteos/actor, publicación existente y eventos explícitos de autorización/revocación. Las rutas sensibles no pasan por el auditor genérico de comandos.

### F3 — API y UI

Preview e importación ADMIN con CSRF y límite de payload; guía inicial; `MicroFormulas` compartido en Producción → Fórmulas; Inventario mantiene catálogo, existencias, compras y movimientos; diagnóstico granular y CTA contextual.

### F4 — Aceptación y revisión

Controles A01–A24 en `NQP26-41_MATRIZ.csv`. Pruebas unitarias, integración SQLite/API y Playwright sobre datos sintéticos. La revisión técnica/independiente se documenta y cualquier hallazgo abierto queda explícito.

### F5 — Entrega

Reporte, matriz, bitácora, resultados, revisión independiente y ZIP de revisión sanitizado en rutas permanentes. Commit local seleccionado. Integración posterior requiere aprobación humana; aquí no se hace push, merge o deploy.
