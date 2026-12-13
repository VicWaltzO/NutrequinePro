# Procedimiento de desarrollo

1. Desde la raíz Git verificar rama, `git status --short --branch` y `git rev-parse HEAD`; confirmar directorio oficial `app/`.
2. Consultar `app/AGENTS.md` y `app/docs/INSTALACION_LOCAL.md`; no crear worktrees ni desarrollar en `.codex`.
3. Cambios de software: ejecutar pruebas pertinentes, TypeScript, lint, formato, build, E2E y auditoría/paquete según impacto. Evitar suites simultáneas. Guardar resumen de aprobadas/fallidas/TODO/omitidas/duración/código de salida.
4. Cambios documentales: verificar SHA de origen/destino cuando se migra, referencias, variantes, privacidad, `git diff --check` y formato. Para clasificar por lotes usar `python 02_DESARROLLO/NQP26-ORG-01/migrar_documentos.py --apply --limit 100`; el procedimiento es idempotente.
5. Revisar staging archivo por archivo con `git diff --cached`; crear commits separados para software y documentos. Respetar prohibiciones específicas de push/merge/deploy.
