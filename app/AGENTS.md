# Instrucciones permanentes — Nutrequine Pro

## Ubicación y seguridad

- Raíz Git: carpeta padre de `app/`. Directorio único oficial de implementación: `app/` (React/Vite en `client/`, Fastify/Node en `server/`, contratos/utilidades en `shared/`, persistencia SQLite local).
- Prohibido crear worktrees nuevos o implementar en `.codex`. No reintroducir Next, Workers ni identidades simuladas.
- Preparar datos y credenciales explícitamente según `docs/INSTALACION_LOCAL.md`; el servidor no crea datos ni secretos al arrancar. No mover, leer, versionar ni alterar bases empresariales, recetas propietarias, credenciales, `.env` ni configuración privada activa.

## Inicio de cada tarea

Desde la raíz Git, comprobar `git status --short --branch`, `git branch --show-current` y `git rev-parse HEAD`. Confirmar que el directorio de trabajo es el oficial y conservar todos los cambios preexistentes.

## Documentación

- Especificaciones técnicas de la aplicación: `app/docs/`.
- Estado, mapa, índice, decisiones y procedimientos: `00_CONTROL_DEL_PROYECTO/`.
- Especificaciones organizativas: `01_ESPECIFICACIONES/`; desarrollo: `02_DESARROLLO/`; reportes: `03_REPORTES/`; evidencias sanitizadas: `04_EVIDENCIAS/`; bitácoras: `05_BITACORA/`; entregas: `09_ENTREGAS/`.
- Documentación histórica se preserva en `07_ARCHIVO_HISTORICO/` o en su ubicación histórica documentada. Respaldos en `08_RESPALDOS/`, fuera de commits. No imponer `Actualizacion_2026-10-24_Codex` como ruta operativa. Mantener CSV de equivalencias cuando se migren documentos.
- Mantener variantes locales con su procedencia y evitar duplicados sin borrar evidencia histórica.

## Respaldo y recuperación

Seguir `00_CONTROL_DEL_PROYECTO/PLAN_RECUPERACION.md`: inventariar origen/destino, preservar hashes y procedencia, ensayar en ubicación aislada con datos sintéticos y jamás restaurar sobre datos empresariales activos. No eliminar definitivamente respaldos, ramas o worktrees existentes.

## Verificación y revisión

Inspeccionar el diff; para cambios de código ejecutar desde `app/` pruebas, chequeos TypeScript, lint, formato, build y E2E aplicables. Suite completa: `npm.cmd test`; evitar concurrencia con otra suite que use los mismos recursos. Para formato, `npm.cmd run format:check`; build, `npm.cmd run build`; E2E después del build, con `REGRESSION_BROWSER_CHANNEL=chrome` si Chromium de Playwright no está disponible. Registrar aprobados, fallidos, TODO, omitidos, duración y exit code; no declarar aprobado con salida parcial. Para cambios de documentos/configuración revisar contenido, referencias, exclusiones y `git diff --check`. Revisar empaquetado y distribución para asegurar que no incluyan datos locales.

## Cierre

Crear un commit descriptivo de archivos seleccionados individualmente; revisar `git diff --cached`. Sincronizar solo cuando esté autorizado por la tarea; respetar cualquier prohibición explícita de push, merge o despliegue. No incluir secretos, datos personales, bases, recetas, respaldos, dependencias ni evidencia voluminosa. Informar pruebas y limitaciones con precisión.
