# NQP26-25 — Orden de ejecución de Codex

**Prioridad:** P1 · **Dependencias oficiales:** NQP26-24 y NQP26-28, ya implementadas e integradas según revisión del 11/11/2026.  
**Alcance:** sustitución aprobada de ingredientes y consumo mixto 10+10. **53 criterios** en `NQP26-25_MATRIZ.csv`.  
**Fuente primaria:** `Kit/02_TAREAS/NQP26-25.md` del plan maestro, y decisiones R01–R05, R28 y R52 de la actualización operativa. El expediente no contiene las dosis comerciales reales.

## 0. Verificación y base (OBLIGATORIO, antes de editar)

1. Consulta el estado EN VIVO de origin/main y PR #39. En la revisión posterior de 2026-11-11, PR #39 estaba **MERGED**, merge commit `eaf23197d08d5353535cc7d5a269a3012ec911b8`. Si cambió, suspende y documenta el cambio de base, sin tocar PR ajenos.
2. Crea un **worktree independiente** y rama exclusiva de la tarea desde la cabeza vigente de main. **No** uses ramas antiguas ni fuerces push.
3. Lee AGENTS raíz y app, ficha oficial NQP25, R01–R05, R28, R52 y contratos/código realmente implementados en NQP20/22/23/24/26/27/28. Revisa migración 0007, fórmulas publicadas, autorización privada, asignación y liquidación irreversible.
4. Escribe **diagnóstico previo** antes de cualquier modificación de código o migración: brecha, alcance exacto, dependencias, riesgos, diseño mínimo y plan de rollback compatible.

## 1. Contrato comercial obligatorio

- **Dos identidades físicas independientes.** Colina y biocolina no son el mismo microinsumo ni equivalen necesariamente por kilogramo. Registrar compras, stock, consumos y costos de cada una por separado (R52).
- **Consumo mixto 10+10:** la jornada/tanda de referencia contiene diez núcleos con ingrediente A y diez con B, **cada grupo con su dosis real aprobada**. No crear una mezcla homogénea promedio ni consolidar artificialmente ambas fichas. La trazabilidad puede usar preparaciones independientes relacionadas en la misma jornada si respeta la fuente R01 y el contrato NQP28; **no implementar sin autorización la agrupación de jornada completa NQP29**.
- **Cambio aprobado a futuro:** tras aprobar sustituto y dosis **específica de cada familia**, generar nuevas versiones activas de ROSADO y VERDE_AMARILLO (R02/R04). No deducir una relación nutricional o ponderación fija; no cargar fórmulas empresariales desde el repositorio público.
- **Órdenes pendientes:** requerir confirmación humana explícita antes de adoptar otra versión (R28). No cambiar silenciosamente `formula_id` ni líneas históricas; si es necesario, diseñar mecanismo de sustitución/supersesión append-only y preservar vínculos y auditoría.
- **Órdenes confirmadas:** NQP28 impone cierre único. NO reabrir, editar, recostear, revertir ni reutilizar ISSUE ya registrado. Un grupo posterior requiere nueva intención/orden y su propio snapshot.
- **Permisos:** R05 permite ADMIN y OPERATOR efectuar sustituciones previamente autorizadas y auditadas. Esto **no** concede al operador permisos irrestrictos para editar recetas de microinsumos ni para introducir dosis sin respaldo; aislar un comando de sustitución con política privada y aprobación verificable.

## 2. Guardas técnicas

- No usar `quantity_grams` decimal como fuente de exactitud del libro v2: `quantity_hundredths` entero canónico. Costo promedio y carry exactos con BigInt/racionales; `null` desconocido bloquea consumo.
- Mantener separado: propuesta de sustitución, aceptación de la orden abierta, creación de versiones futuras, compromiso exclusivo, confirmación física y costo congelado. Evitar una sola transacción gigante que cree consumos futuros ficticios.
- En toda operación sensible: sesión/CSRF/permissions, request_id, replay canónico, CAS sobre revisión, auditoría y SQLite atómico, triggers de inmutabilidad y verificación contra dos procesos.
- Mantener apertura, compras históricas y recepciones operativas, historial de producción comercial, costos y reservas de venta I14–I19 intactos.
- **Decisiones pendientes:** si el modelo actual no puede representar la misma tanda de 20 con dos grupos sin violar el cierre único NQP28, delimita el diseño mínimo frente a NQP29 y registra el punto que requiere aprobación; no inventar una funcionalidad de jornada ajena. Si faltan dosis o referencias aprobadas, el motor debe quedar bloqueado (*fail closed*) para uso empresarial real, con pruebas sintéticas.

## 3. Plan de implementación y pruebas

1. Confronta el alcance con la ficha y redacta alternativas de mínima intervención; selecciona la que no toque confirmaciones existentes. Un cambio de semántica empresarial exige autorización previa del usuario.
2. Implementa política de sustitución aprobada con identidad y dosis por familia; comandos auditados para propuesta, aprobación y adopción voluntaria de orden pendiente. La versión futura requiere persistencia e integridad histórica.
3. Simula la tanda 10+10 usando dos formulaciones/órdenes o grupos con historia separada, según el contrato aprobado. Valida saldos independientes, costos y acumulados; prohíbe doble ISSUE.
4. Ejecuta regresiones unitarias, SQLite, HTTP, concurrencia, rollback, restore sintético y E2E de escritorio/móvil emulado. Las imágenes no sustituyen pruebas funcionales.
5. Code review **independiente** con pruebas propias, correcciones de P0–P2 y hasta dos ciclos automáticos de corrección; ante tercero, incompatibilidad funcional o hallazgo P1 no resuelto, bloquear y alertar según NQP26 AUTO.
6. Corre `npm.cmd run verify` y `npm.cmd run test:e2e` desde `app/` tras build final. Verifica CI push + PR en el SHA final; no falsifiques números ni afirmes pruebas no ejecutadas.

## 4. Documentación y límites

Solo **cuatro archivos** oficiales, con nombres únicos:

1. `03_REPORTES\NQP26-25_REPORTE.md`
2. `03_REPORTES\NQP26-25_MATRIZ.csv`
3. `04_EVIDENCIAS\NQP26-25_EVIDENCIAS.zip`
4. `05_BITACORA\NQP26-25_ORDEN_CODEX.md`

Carpeta madre única: `C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`. El ZIP de evidencias contendrá los logs, acta de revisión independiente, manifest SHA-256, snapshots/diff y pruebas sintéticas. Un resumen técnico sanitizado en `app/docs/actualizacion-seguridad` puede acompañar el cambio de código, sin crear un quinto entregable externo.

**Prohibido:** mezclar inventarios comerciales, implantar NQP29/NQP30/NQP31/NQP34, reservas comerciales, migrar bases de empresa, publicar dosis comerciales reales, desplegar, activar `auto_merge` o fusionar por iniciativa de Codex. La revisión técnica posterior de ChatGPT y autorización humana siguen siendo hitos separados.

## PROMPT DE EJECUCIÓN PARA CODEX

> Ejecuta NQP26-25 con la ficha oficial, este contrato y los 53 controles de `NQP26-25_MATRIZ.csv`. Verifica primero GitHub/main/PR39 (ya fusionado en revisión anterior), diagnostica ANTES de editar y aísla un worktree. Implementa sustitución A→B aprobada sin equivalencias o dosis inventadas, con historial y consumos separados por grupos 10+10; crea nuevas versiones futuras de ambas familias únicamente con dosis específicas aprobadas, y exige confirmación del operador para que una orden pendiente adopte receta nueva. Preserva para siempre confirmaciones e ISSUE NQP28 cerrados, usa cantidad canónica 0,01g, valoración racional, auditoría, seguridad, CAS, replay e integridad SQL. Si no existe forma segura de representar una tanda compartida sin invadir NQP29 o falta autorización empresarial, detente con informe PARCIAL para esa parte, no improvises. Ejecuta verify, E2E, revisión independiente y ambas CI; entrega solo cuatro archivos NQP26-25_ oficiales. PR borrador; SIN merge, deploy, datos reales ni reservas comerciales. Autoridad final: revisión ChatGPT y aprobación expresa del usuario.


## Bitácora de ejecución real

1. Se consultaron GitHub, PR39 fusionado y origin/main eaf23197d08d5353535cc7d5a269a3012ec911b8. Se creó una rama independiente y se documentó el diagnóstico antes del código en 87b30a6838b74aa93569d1bea2ffe2ce748b5363.
2. Se detectó la incompatibilidad entre una preparación con fórmula única y una tanda mixta. El usuario autorizó la solución mínima: dos preparaciones vinculadas y supersesión de pendientes únicamente tras consentimiento explícito, sin implementar NQP26-29.
3. Se implementaron aprobación exacta por ambas familias, publicación futura atómica, adopción consentida, vínculo de tanda, auditoría, permisos y protecciones SQL. Se preservaron cierre28, ISSUE, costos y recetas históricos.
4. Tras mover el chat al proyecto correcto, se trasladaron 25 archivos: 25/25 hashes idénticos. Se verificaron los 623 archivos rastreados iniciales, sin ausencias; git fsck aprobó. Se conservó el diagnóstico y el respaldo anterior. El trabajo definitivo se verificó en el worktree de Nutrequine Pro.
5. Se cerraron dos P1 y cuatro P2. Se preservaron los intentos fallidos: expectativas de pruebas obsoletas, latencia ACL/arranque y copia paralela incompleta de la distribución. La copia completa de 2107 archivos coincide byte a byte con el build final. No se omitieron casos para obtener el resultado aprobado.
6. Verify final terminó con código0: 614 casos, 608 aprobados, seis TODO históricos, cero fallos. Pasaron tres chequeos TypeScript, lint, formato, build y auditoría de distribución.
7. El E2E específico aprobó 1/1 y la suite E2E global final aprobó 50/50, cero fallos y cero omisiones. Se probó 10+10, ambas familias, consentimiento, doble consumo, reintentos y pérdida de respuesta, foco y costos históricos. SQLite sintético: integridad/FKs, respaldo/restauración y huellas históricas conservadas.
8. La revisión independiente aprobó 12/12 pruebas propias, cuatro aserciones adicionales y ocho capturas sintéticas. Las carreras de dos procesos produjeron un único ganador. No quedaron P0–P2 abiertos identificados. Acta final SHA256 a25f69d75b909d80d9037d35f3286a8858c2b20f9ca3e12241ab17d2a5f79ec0.
9. Se creó y sincronizó el commit b798cfde6e2be387991126b6edd613000490d1ba en codex/nqp26-25-sustituciones. Se publicó PR40 en borrador. Las CI push43316134056/job131524522672 y pull_request43316221259/job131524817416 aprobaron sobre ese mismo SHA; ambas registraron Verify614/608/seisTODO/ceroFAIL y E2E50/50.
10. La referencia virtual de prueba del PR tiene el mismo árbol que el commit final; no se realizó una fusión. Se centralizaron cuatro entregables oficiales, con matriz de 53 controles, fuentes, evidencia y manifiesto SHA256 verificado.
11. La implementación queda EN REVISIÓN. Pendientes revisión técnica posterior de ChatGPT y aprobación expresa del usuario. No se fusionó, desplegó, usaron bases empresariales ni habilitaron reservas comerciales.

Estado: EN REVISIÓN. PR borrador; sin integración, despliegue, datos reales ni reservas. Revisión posterior de ChatGPT y autorización humana pendientes.
