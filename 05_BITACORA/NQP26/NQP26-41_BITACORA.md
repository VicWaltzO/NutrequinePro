# NQP26-41 — Bitácora de decisiones

- Se partió de `codex/nqp26-org-01-consolidacion` y commit documental `15e81bd55cedec8143002083f7f3b46d36000105`; se creó rama local `codex/nqp26-41-importacion-autorizada`.
- Se inspeccionaron rama, HEAD, estado y diferencias antes de implementar. Se preservan las eliminaciones locales de `app/demo-linkedin` y evidencia local ajena; no se usa `git add -A`.
- Se usó migración SQLite aditiva 0013 para recibos y eventos append-only; sin modificar migraciones previas.
- El paquete empresarial faltó; se siguió la autorización para datos sintéticos y se dejó pendiente solo el cotejo real.
- Se preservó la compatibilidad de `server.json` hasta que ambas familias cuentan con decisión SQLite explícita. No hay sincronización en arranque.
- Se ubicaron fórmulas en Producción; existencias/compra/catálogo continúan separados en Inventario.
- No crear worktrees, push, merge, despliegue ni modificación de base empresarial.
- Verificación final: suite 789/783/0/6 TODO; E2E 62/62; build, TypeScript, lint, formato, SQLite/API y distribución/empaquetado aprobados.
- Composición empresarial real permanece pendiente por ausencia del paquete privado; no se cargó ni publicó receta.
- Commit local y hash ZIP sanitizado se informan al entregar; ZIP limitado a documentos y diff seleccionado.
