# NQP26-20 · ORDEN DE EJECUCIÓN PARA CODEX

## Resultado
**Catálogo propio de microinsumos + apertura de saldo inicial físico real/estimado, fechada y trazable.** Prioridad P1, dependencia NQP26-01. No iniciar compras históricas, promedio móvil futuro, cambios/activación de fórmulas ni consumos de núcleos: corresponden a NQP26-21/22/23/24 y posteriores. La tabla real de 17 microinsumos suministrada por el usuario se incorpora a este paquete solo como referencia de identidad y contraste, no como permiso para cargar datos reales.

## 0. Gobernanza y prerrequisitos

1. Verifica *ahora*, no desde este archivo, `origin/main`, estado del PR #31 y HEAD SHA. Al redactar esta orden, PR #31 estaba `OPEN/DRAFT` con SHA `0f497afbc79c4b617c9c6f98aec00066f20e5d8b` y basado en `c50e8e5`; si ya está fusionado, trabaja desde `main` actualizado. Si no está integrado, NQP26-20 es funcionalmente independiente de +Nuevo y **puede basarse en main vigente**, sin apilar por inercia. No fusionar #31 ni otro PR.
2. Crea un worktree aislado y confirma `git status`, rama y origen. Lee AGENTS raíz/app, `Kit/02_TAREAS/NQP26-20.md`, fuente A/backlog y fuente B (R06, R07, R08, R32, R52 y R53). El paquete antiguo de planificación puede estar bajo `02_TAREAS/` directamente; descubre ubicación real sin inventar un directorio `Kit`.
3. Antes de implementar, informa brecha entre **catálogo `state.ingredients` actual** (incluye ingredientes sintéticos de fórmulas y `INGREDIENT_SAVE`) y una **familia de 17 microinsumos con inventario inicial propio**; identifica `TABLES`, persistencia SQLite/migraciones, permisos, auditoría, UI, `stock()` de producto terminado y contratos de actualización. Decide si reutilizar o separar un maestro SOLO con justificación de impacto sobre historia. No asumir que `ing-1..10` corresponde a IDs reales de pizarra.
4. Prueba migración únicamente con **copias sintéticas aisladas** y protocolo de recuperación; nunca abrir ni modificar producción real. Es válido implementar código de migración seguro si el contrato lo requiere, pero no ejecutarlo en datos empresariales ni desplegar.

## 1. Datos, identidades y límites

- Usuario reportó 17 insumos enumerados operacionalmente **1–13 y 15–18**; la fila 14 no representa un ingrediente. El ID de pizarra es un *identificador operativo* y no obliga a un PK del almacenamiento. Conservar archivo de foto/nombre comercial como futura fuente autorizada; **los nombres y dosis ya están suministrados literalmente en la sección 1.A de este documento y en `NQP26-20_EVIDENCIAS_BASE.zip`**. Evitar nombres inferidos, conversiones sin control o carga automática de cantidades de fórmula como existencias. Habilitar la interfaz para 17+ registros; cualquier carga con datos de empresa se deja pendiente de autorización explícita.
- **Colina y biocolina son artículos distintos** de inventario, precio, existencia y compras. No declarar equivalencia química o dosis intercambiable.
- Unidad de saldo: kg, permitir cantidades decimales explícitas incluyendo cero y 0,05; el sistema actualmente usa gramajes enteros en otras estructuras: documentar y probar cualquier conversión, evitando error de unidad (kg/g) y redondeo silencioso.
- Saldo inicial: registrar por insumo **cantidad neta real o estimada, fecha de corte, costo unitario conocido, autor y observación**, con validación y auditoría; nunca tara fija por envase, caducidad ni peso fijo por núcleo. Un solo almacén micro distinto del molino de productos acabados.
- Debe ser **idempotente** y rechazarse duplicación/replay del asiento inicial. Define cómo una corrección auditada queda trazada sin duplicar cantidad. Esta tarea permite un saldo de arranque; **NQP26-21** añadirá carga selectiva de compras/gastos anteriores al corte, los cuales nunca aumentarán de nuevo el stock abierto.
- No reconstruyas producción previa ni sus consumos/costos; no modifiques fórmula histórica ni tabla `inventoryMovements` del terminado de forma colateral. Por ahora no registrar compras históricas, recepciones futuras automáticas, sustituciones ni consumo de micros.

## 1.A. REFERENCIA MAESTRA AUTORIZADA (RECIBIDA DESPUÉS DE LA PRIMERA ORDEN)

**Esta tabla sustituye cualquier suposición anterior sobre nombres, numeración y dosis de microinsumos.** No sustituye el maestro existente de MACROINSUMOS ni sus registros históricos. Estos números son **kg por núcleo**; NO son kg de inventario disponible.

| ID operativo | Nombre comercial exacto | Rosado (kg/núcleo) | Verde/Amarillo (kg/núcleo) |
|---:|---|---:|---:|
| 1 | Silvafeed Gummy | 1.00 | 1.00 |
| 2 | Silvafeed ATX | 0.05 | 0.05 |
| 3 | Cholmax Powder | 0.30 | 0.30 |
| 4 | Proapak BRO | 1.00 | 1.00 |
| 5 | Tox Prise Select | 1.00 | 1.00 |
| 6 | Butirato de sodio (Silvateam) | 1.00 | 1.00 |
| 7 | Zoamicost Fungus | 1.00 | 1.00 |
| 8 | Y-MOS | 1.00 | 1.00 |
| 9 | Complejo B Hepático Premix | 0.50 | 0.50 |
| 10 | XAP 102 TPT | 0.10 | 0.10 |
| 11 | Optiphos Plus 10000 G | 0.10 | 0.10 |
| 12 | Liv 52 Protect | 0.30 | 0.30 |
| 13 | Lipidol Prime | 0.15 | 0.15 |
| 15 | Adipack Selisseo 0.2 % | 0.15 | 0.15 |
| 16 | L-Lysine Monohydrochloride | 3.40 | 5.50 |
| 17 | MetAMINO DL-Methionine 99 % | 0.60 | 0.30 |
| 18 | Phosbic 18.5 | 5.00 | 4.00 |
| 14 | **Sin insumo asignado; no crear registro** | — | — |
| | **TOTAL COMPROBADO** | **16.65** | **17.45** |

- La fórmula **ROSADO** corresponde únicamente a **Potripregnant**. La fórmula **VERDE/AMARILLO** es compartida por **Nutrelin e Hi-Performance**.
- Son **17 registros y 2 recetas**, con **14 dosificaciones iguales** y diferencias exclusivas en los IDs **16, 17 y 18**.
- Lipidol Prime, ID 13: **0.15 kg en ambas**, corrigiendo cualquier tabla antigua que dijera 0.30 kg.
- Totales de referencia para 20 núcleos completos: **333.00 kg rosado**, **349.00 kg verde/amarillo**. Escalamiento aritmético, **no** salida/consumo automáticamente autorizado.
- Conservar IDs de la pizarra como referencias operativas; los PK técnicos pueden diferir, pero debe existir mapeo estable y sin colisiones. **No crear el 14**.
- **No confundir `Silvafeed Gummy` con el maestro histórico `Silvafeed Gunny`** sin verificación explícita; tampoco declarar que `Cholmax Powder` equivale a colina o biocolina, ni fusionar esos insumos por similitud léxica.
- **No publicar dosis empresariales** ni cargar estas recetas en `seedState`, tablas de producción, historial, fixtures públicos, scripts de migración o repositorio remoto durante NQP26-20. La información queda en la documentación local entregada a Codex. La importación y versionado funcional de ambas recetas se hará en su tarea posterior, con aprobación.
- Los **precios y existencias iniciales por insumo no fueron aportados**. NO usar la dosis como existencia ni inventar valores, por más que los nombres sí están verificados.

### Prueba de consistencia obligatoria

Recalcular totales con aritmética decimal exacta, verificar IDs únicos, 14/3 y 0.15 kg de Lipidol. Comparar los 17 nombres literalmente sin normalizaciones irreversibles. Registrar pruebas de coherencia en evidencias sin versionar datos privados.

## 2. Implementación y pruebas

- Identificar endpoints/commands nuevos solo si necesarios, con validación server-side, permisos específicos, transacción/atomicidad y respuesta HTTP coherente (422/403, sin escritura rechazada). Evitar infraestructura paralela si sirve la existente, pero no adulterar el maestro de macroingredientes.
- UI mínima de catálogo/stock inicial, consulta para roles permitidos y edición restringida a roles autorizados por contrato vigente; ordenar nominales con la utilidad actual, proteger asociaciones, estado vacío y foco. 1440/390, claro/oscuro, teclado. No introducir faceta comercial/facturación.
- Probar con **fixtures sintéticos de 17 + adicionales**, colina/biocolina separadas, cantidades 0, 0,05, 0,10, 1,25, 5, 25 kg, entradas inválidas, precisión, fecha/autor, retentiva tras reinicio, backup/restore, rollback, dos sesiones y replay del mismo request_id. Conservar snapshot de venta/cobro/movimiento terminado/formulas previos y comparar después.
- `npm.cmd run verify` completo → build final → `npm.cmd run test:e2e` completo, sin ocultar fallos ni redefinir timeouts para aprobar; registrar pruebas fallidas previas. Independiente debe inspeccionar diff, ejecutar tests propios y cerrar P0–P2. Comprobar CI exacta en SHA final.
- **Revisión visual** por captura sintética, sin afirmar smartphone físico. No hacer cambios en todo el ERP fuera del mínimo de persistencia y UI necesarios.

## 3. Entregables exclusivos (4 archivos)

Raíz Windows:
`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

1. `03_REPORTES\NQP26-20_REPORTE.md` — diagnóstico preimplementación, decisiones de esquema/identidad, diff, pruebas, revisión, límites y estado real PR/CI.
2. `03_REPORTES\NQP26-20_MATRIZ.csv` — completar **46 controles A20 (39 originales + 7 controles de fórmula de referencia)**, evidencia trazable y parciales honestos.
3. `05_BITACORA\NQP26-20_ORDEN_CODEX.md` — copia de orden, decisiones/SHAs y bitácora final.
4. `04_EVIDENCIAS\NQP26-20_EVIDENCIAS.zip` — logs completos, pruebas sintéticas, backup/restore, captura, diff, acta independiente, manifiesto SHA256.

Usar nombres prefijados, preservar fuentes y archivos originales, nunca duplicar informes por intento. No añadir un quinto archivo local. En Git, resumen seguro en el sitio documental si corresponde, **sin información privada**.

## 4. Criterio de finalización

Finalizar solo con matriz coherente, evidencia de persistencia y no doble conteo, pruebas+CI exitosas y code review independiente. En caso de conflicto entre sistema actual y requisitos, documentar decisión y dejar **PARCIAL**, sin improvisar registros contables ni afirmar stock real validado.

**PROHIBIDO:** merge, despliegue, acceso a datos empresariales reales, retroconsumo, manipulación de históricos y activación de reservas I14–I19.


## 5. NOTA DE ALCANCE DE ESTA REGENERACIÓN

La identidad y las dosificaciones reales autorizadas como **referencia documental** ya están disponibles. NQP26-20 sigue siendo catálogo + registro de saldos iniciales, NO edición automática de fórmulas. Esta regeneración no modifica el estado ni aprueba fusión de PR anteriores. Si hay un conflicto entre el antiguo plan y los datos exactos anteriores, aplicar la tabla recién proporcionada como fuente para identidad/dosis, preservando las prohibiciones de efectos sobre datos históricos.


## Bitácora final de ejecución — 4 de noviembre de 2026 (America/Bogota)

- Orden y matriz de 46 controles leídas; referencia privada cotejada CSV/JSON/Decimal, sin importación empresarial.
- PR31 reconsultado OPEN/DRAFT sin merge; origin/main c50e8e5ab2fdb7de3ff5f1658afbddac263f5e12.
- Worktree aislado nqp26-20; catálogo y aperturas separados de macroinsumos/historia.
- Commit funcional bba4af0abce87e09cd3385a94d0b11a9670bcb42; commit de expectativa E2E ec2bc52175a4fbea2d99d300e31f9614c872257e.
- verify local exit0: 507 tests/501 PASS/6 TODO/0 FAIL. Build final y distribución sin privados.
- Primera E2E global 41/42 por expectativa de pestañas; corrección dirigida1/1 PASS y global final42/42 PASS. Intentos previos conservados íntegros.
- Revisión independiente:10/10 pruebas propias,26/26 hashes contra SHA final, ocho capturas compiladas inspeccionadas; sin P0–P2.
- Push confirmado por ls-remote al SHA final; PR32 https://github.com/VicWaltzO/NutrequinePro/pull/32 OPEN/DRAFT y merged=false.
- CI final push41944238070/job126972360913 y PR41944315442/job126972612808 completed/success. Logs completos:501 PASS/6 TODO y42/42 E2E en ambos.
- Cierre matriz45 APROBADO +1 CONFORME_EMULADO; no smartphone físico ni certificación WCAG integral.
- Cuatro entregables oficiales; sin merge, despliegue, reservas, compras históricas, datos empresariales, consumos automáticos ni cambios productivos.
- Pendiente revisión técnica posterior de ChatGPT. Esta entrega no autoriza integración.
