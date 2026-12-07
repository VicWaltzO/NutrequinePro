# NQP26-41 — Correcciones localizadas y verificación final

Fecha: 7 de diciembre de 2026. Rama: `codex/nqp26-41-importacion-autorizada`.
Línea base verificada: `91f5576c8e629f5817d06003d9b1074ee15bb2de`.
El checkout ya contenía eliminaciones y archivos locales ajenos; se preservaron.
No se usaron worktrees ni se modificaron rutas fuera de `app/`.

## Correcciones

- El cambio de fuente de autorización a SQLite ahora exige autorización vigente
  para la fórmula publicada activa de **cada** familia. Una decisión histórica
  de una versión sustituida no satisface el corte.
- La vista previa detecta composición idéntica de la misma familia importada
  desde otro paquete; el mismo paquete y hash conserva replay idempotente.
- La guía ADMIN permanece accesible en el dashboard aunque el catálogo tenga 17
  filas. Consulta los diagnósticos del servidor y muestra pasos pendientes por
  familia con acceso directo a catálogo o fórmulas. Existencias se mantienen
  separadas.
- Se reconciliaron los controles A01–A24 y se trazaron evidencias de las
  revisiones adicionales en `NQP26-41_RECONCILIACION.md`.
- Se añadieron un paquete JSON estrictamente sintético y el procedimiento de
  preparación privada, sin recetas empresariales ni dosis reales.

## Contratos y evidencia

La publicación de fórmula no concede autorización. La autorización y revocación
son eventos ADMIN append-only vinculados al hash de composición. Crear una
preparación, asignar y confirmar consultan una autorización efectiva en el mismo
estado transaccional; tras revocar, una pendiente o asignada no puede avanzar
hasta una nueva autorización. No se reescriben asignaciones, confirmaciones,
consumos ni costos ya registrados. CAS por revisión y transacción SQLite
serializan decisiones concurrentes; el replay de comandos se coteja antes de
persistir.

La composición de un borrador futuro no queda atada al perfil de aceptación
inicial. El perfil `NQP26-41-INITIAL` sigue siendo opcional y valida únicamente
los criterios iniciales. Las pruebas usan fixtures sintéticos y no acreditan la
composición empresarial.

## Transición JSON–SQLite

No hay sincronización automática al arrancar. Antes del corte se conserva la
compatibilidad heredada; el conflicto JSON/SQLite bloquea nuevas preparaciones.
El corte explícito ADMIN convierte las políticas JSON exactas y vigentes en
eventos SQLite auditados, incluidas las de fórmulas históricas; no copia una
política que ya tenga revocación ni resuelve un conflicto a favor de una fuente.
Después del corte, SQLite es la fuente operativa y el JSON deja de autorizar.
Las nuevas versiones no heredan autorización. Configuraciones privadas no
relacionadas, incluidas las políticas de sustitución, siguen en su flujo
aprobado.

## Pendientes empresariales y limitaciones

A01, A03, A04 y A05 permanecen pendientes de una fuente autorizada. No se
proporcionó el paquete empresarial ni una ruta autorizada de instalación; no se
leyó ni modificó base empresarial, no se cotejó una receta real y no se
calcularon costos o existencias ficticias.

La revisión independiente y los resultados de prueba finales se consignan en la
reconciliación y en el informe de resultados de esta corrección. No se hizo
push, merge, despliegue ni integración a `main`.

Resultados de verificación y dictamen independiente final: NQP26-41_RESULTADOS_CORRECCION.md y NQP26-41_REVISION_INDEPENDIENTE.md.

## H05 y recuperación de fuente NQP26-20

El corte a SQLite ya no vuelve a adoptar autorizaciones JSON: versiones posteriores
se autorizan desde SQLite y los diagnósticos ignoran políticas heredadas después
del corte. Antes del corte, una discrepancia entre JSON y SQLite elimina la
política operativa y bloquea creación, asignación y confirmación. `CONFLICT`
no entrega políticas ni puede mostrar estado `READY`. Las pruebas H05 cubren
además revocación y separación de las políticas de sustitución.

La búsqueda en ubicaciones documentales autorizadas de Nutrequine Pro no halló
los documentos CSV/JSON digitalizados ni el ZIP de evidencias NQP26-20 citado en
el reporte histórico. Por tanto no existe una ubicación/procedencia privada
verificable disponible en el proyecto para identificar catálogo, nombres,
alias, IDs, versiones o dosis. A01, A03, A04 y A05 permanecen pendientes; A22
mantiene explícitamente pendiente su parte de cotejo empresarial. No se
importaron datos reales ni se modificó una base.
