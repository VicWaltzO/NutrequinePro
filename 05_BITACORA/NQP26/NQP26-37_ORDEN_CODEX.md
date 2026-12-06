# NQP26-37 · ORDEN DE EJECUCIÓN PARA CODEX

**Tarea oficial:** Matriz de permisos y auditoría de operaciones sensibles. **Prioridad P0**, fase 13. Referencias **R05 y R48**. Depende de NQP26-05/25/34/35 (estas dependencias implementadas). **Matriz complementaria:** 53 controles A37-01…A37-53; subordinados a ficha original y decisiones del usuario.

## PUERTA 0 · GitHub y revisión independiente

1. Reconsultar GitHub + `origin/main`. Al preparar esta orden, **PR #49 ya estaba fusionado** (HEAD `1a64032df418384dc36352f6968e1e337018d1b7`, merge `ba3a675227e96c1669add42d996d8971053f8ab3`, 2026-11-16T04:37:43Z). Nunca confiar en el estado antiguo «draft».
2. Leer revisión Codex más reciente sobre ese HEAD: `completed`, 0 hallazgos y 0 no resueltos en la comprobación final. Si aparecieron revisiones/hallazgos posteriores, repetir la comprobación y **BLOQUEADO_REVISION_CODEX** si queda P0–P2.
3. Revisar `AGENTS.md`, `app/AGENTS.md`, `Kit/02_TAREAS/NQP26-37.md`, fuentes A/B **R05 y R48**, NQP26-05, 25, 34, 35/HF01 y contratos actuales de reservas (desactivadas). Verificar base real y diff antes de planificar.
4. Crear worktree independiente desde `main` actualizado; conservar checkout y cambios ajenos intactos. Documentar diagnóstico antes del primer cambio.

## OBJETIVO DE NEGOCIO

Validar, con matriz explícita y pruebas efectivas de servidor, la autorización y trazabilidad para **sustituciones, rectificaciones, compras y reservas**. Las pantallas nunca deben poder saltarse la validación del servidor. **R05:** sustituciones permitidas a ADMIN y OPERATOR si cuentan con autorización técnica. **R48:** rectificación de núcleos cerrados por ADMIN y OPERATOR con auditoría e historia protegida. La compra operativa y su rectificación NQP35 son ADMIN por contrato vigente. VIEWER solo consulta.

## DIAGNÓSTICO OBLIGATORIO: NO REESCRIBIR A CIEGAS

- Inspeccionar `app/shared/domain/permissions.mjs`: hoy existe una lista `adminTypes` y otras acciones no listadas se permiten a OPERATOR; además algunos dominios imponen guardas. Inventariar todos los `handlers` en `app/lib/execute-command.mjs`, rutas HTTP, pruebas de roles, botones UI y auditorías antes de alterar permisos.
- Construir **tabla comando → ADMIN / OPERATOR / VIEWER → validación de dominio → evidencia de auditoría** y mapear faltantes de coverage. Esta tarea no da permiso para restringir o ampliar por intuición: cualquier caso empresarial ambiguo (p. ej., `CUSTOMER_DELETE`) debe **BLOQUEADO_DECISION_NEGOCIO** antes de decidir.
- Preferir una política explícita, verificable y que falle cerrada cuando sea compatible con reglas ya aprobadas; evitar regresiones en compras, ventas, cierres y sustituciones.
- Comprobar T01 (rechazos estrictos), CSRF, versiones/CAS/idempotencia, auditoría antes/después, SQL e importación adversarial. Registros rechazados NO deben escribir ni sumar una revisión ni producir auditoría de éxito.

## ALCANCE Y RESTRICCIONES

- Mantener R05, R48, MICRO_PREPARATION_RECTIFY (ADMIN+OPERATOR), MICRO_RECEIPT_SAVE/RECTIFY (ADMIN) y políticas privadas reales de sustituciones. Autorización de composición no se deduce de rol, y no se publica receta privada.
- No crear tablas/API/migraciones nuevas sin justificar necesidad en el código real. No inventar categorías, políticas ni credenciales.
- No anticipar NQP26-38 alertas globales, 39 ni 40. No activar I14–I19 ni reservas parciales ocultas. No modificar datos históricos de producción/venta/compra/costo.
- Pruebas sintéticas únicamente. No usar BD empresarial, subir código al servidor, fusionar PR ni desplegar.

## VALIDACIÓN Y REVISIÓN

Acreditar **53 controles** propuestos. Ejecutar matriz HTTP positiva/negativa ADMIN/OPERATOR/VIEWER: 401/403/409/422/CSRF, GET sin mutación, ataques por payload, request_id idéntico/distinto, actor incorrecto, CAS en dos procesos, rollback SQLite, integridad FK, backup/restore, regresión T01, NQP25/NQP34/NQP35-HF01. Ejecución final completa `verify`, build y `test:e2e`, revisión independiente sin contexto, cerrar P0–P2 y registrar los dos ciclos automáticos como máximo. Verificar CI push y PR SHA final.

## ENTREGA OBLIGATORIA

Cuatro archivos oficiales en `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`:

- `03_REPORTES/NQP26-37_REPORTE.md`
- `03_REPORTES/NQP26-37_MATRIZ.csv`
- `04_EVIDENCIAS/NQP26-37_EVIDENCIAS.zip`
- `05_BITACORA/NQP26-37_ORDEN_CODEX.md`

Paquete ZIP con manifiesto SHA256, evidencias/bitácora, nunca datos privados. PR hacia main **en borrador, sin merge**. No fusionar, desplegar ni usar bases reales. Esperar revisión técnica posterior de ChatGPT y autorización humana expresa.

## Bitácora ejecutada

# Procedencia, ciclos y límites

Pruebas locales ejecutadas en la sesión original sobre este código: verify completo con 773 casos, 767 PASS, 0 FAIL y 6 TODO I14–I19; tres TypeScript, lint, formato, build y distribución PASS (2126 archivos, 69 paquetes, 0 privados). E2E después del build: 58/58 PASS en Chrome, duración aproximada 19 minutos.

Los logs locales y la copia temporal de la prueba independiente estaban en TEMP. Al continuar la sesión tras varias horas, esa carpeta ya no existía. No se presentan reconstrucciones como logs originales. El reporte y el acta independientes quedaron versionados; las capturas originales permanecieron en app/outputs. Este ZIP incorpora los logs REMOTOS recuperados del mismo SHA en push y pull_request, separados por procedencia. Ambos acreditan 773/767/0/6 y 58/58/0. La copia temporal independiente no está disponible; sus 421 comprobaciones y la revalidación de regex quedan documentadas en el acta versionada y en la sesión original.

Dos ciclos automáticos de dos permitidos. Ciclo 1: la primera prueba focal obtuvo 2 PASS/1 FAIL por esperar 401 al desactivar usuario con sesión vigente; el contrato existente devuelve 403 y revoca. Se corrigió la expectativa, no la autenticación. El primer verify posterior pasó 773 pruebas y tres TypeScript, pero lint señaló no-regex-spaces. Ciclo 2: dos espacios literales del regex de inventario se expresaron como {2}; cambio equivalente, revalidado independientemente. Verify final completo y E2E pasaron. Sin tercer ciclo ni correcciones funcionales posteriores. Los logs preliminares perdidos no se reconstruyen.

CUSTOMER_DELETE conserva ADMIN y OPERATOR por autorización expresa del usuario. Los permisos de las otras acciones se preservan conforme a los contratos y pruebas previos; PRODUCTION_RECONCILE ya exigía ADMIN en dominio. Un rol nunca sustituye política técnica privada, consentimiento, saldo, revisión ni versiones.

Los casos HTTP nuevos recorren todos los rechazos por rol; los positivos completos se distribuyen en las suites existentes. Replay de operaciones sensibles conserva protección global contra otro actor; comandos generales conservan replay por actor. Reordenar arrays sin alterar contenido/referencias no es por sí solo corrupción. No se amplía auditoría general NQP40.

Cuatro capturas sintéticas de rectificación 20→18 revisadas visualmente en 1440/390 y claro/oscuro: campos y botones legibles, sin recortes ni superposición; botones apilados en móvil. E2E verifica foco de teclado y ausencia de desbordamiento. Sin cambios UI.

Sin tablas, APIs, migraciones nuevas ni modificación de datos históricos. No se anticipan NQP38–40 ni se habilitan I14–I19. Sin bases empresariales reales, secretos, merge o despliegue. La integración requiere revisión técnica posterior y autorización humana expresa.

## Cierre oficial NQP26-37

SHA final: `749d53bd225c94608779b6a550bdc844017c7653`. [PR #50 en borrador](https://github.com/VicWaltzO/NutrequinePro/pull/50), abierto, sin merge. Rama sincronizada con origin; árbol limpio.

Ambas CI SUCCESS sobre el mismo SHA, con verify y E2E aprobados: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43812090543, https://github.com/VicWaltzO/NutrequinePro/actions/runs/43812025281.

53 controles complementarios acreditados en la matriz, con los límites de alcance y procedencia detallados. El inventario completo de 55 comandos, archivos, UI, pruebas y auditoría está dentro del ZIP. Las cuatro capturas son sintéticas. Los logs locales temporales ya no estaban disponibles al continuar; se incluyen logs remotos del mismo SHA, sin atribuirles origen local. El acta independiente versionada permanece disponible; su copia temporal de prueba no.

No se fusionó ni desplegó ni se usaron bases empresariales reales. I14–I19 siguen desactivadas. Integración pendiente de revisión técnica posterior y autorización humana expresa.
