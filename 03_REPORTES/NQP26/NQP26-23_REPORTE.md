# NQP26-23 — Reporte final
Fecha: 2026-11-05, America/Bogota.
Estado: implementación del motor puro finalizada, pendiente de revisión técnica posterior de ChatGPT. Sin integración operativa.
Commit: 57eda5f9bb1c12c84207f79ead3a3f31cc563327
PR en borrador: https://github.com/VicWaltzO/NutrequinePro/pull/34
Base: codex/nqp26-21-historicos, 850cd2ad442f5b30641a134cc3e513f4a814ea30.
Main: be084d68b603b9cc42b63198be78a04d99f5a5b0.

## Resultado y aceptación
41 controles APROBADO dentro del alcance expresamente permitido de motor puro con persistencia/eventos sintéticos; A23-35 NO_APLICA_SIN_MIGRACION, justificado. Los 42 controles revisados individualmente en la matriz. No se presenta NQP22/28 como terminado.
verify final EXIT 0: 530 pruebas / 524 PASS / seis TODO históricos I14–I19 / cero fallos y cero omisiones; tres chequeos TypeScript, lint, formato, build y auditoría de distribución PASS (2086 archivos, 69 paquetes runtime, cero privados). Pruebas dirigidas finales 15/15 PASS; revisión independiente 7/7 PASS y 5/5 blobs cotejados contra el commit final. SQLite sintético: CAS entre dos procesos, replay, rollback, reinicio, respaldo/restauración, integrity_check=ok y foreign_key_check vacío. E2E final después del build: 44/44 PASS, cero fail/skip/TODO, EXIT 0. Frente al paquete NQP21 (514 pruebas / 508 PASS / seis TODO), la base 850cd2a añade una regresión histórica y NQP23 añade quince pruebas: total final 530 / 524 PASS / seis TODO, sin retirar pruebas previas.

CI sobre el SHA exacto 57eda5f9bb1c12c84207f79ead3a3f31cc563327:
push [42069369772](https://github.com/VicWaltzO/NutrequinePro/actions/runs/42069369772), job 127392670439, y pull_request [42069436891](https://github.com/VicWaltzO/NutrequinePro/actions/runs/42069436891), job 127392919958: completed/success, head_sha 57eda5f9bb1c12c84207f79ead3a3f31cc563327. Ambos logs cotejados: 530 pruebas / 524 PASS / seis TODO / cero fallos y E2E 44/44 PASS; pasos verify y test:e2e success.

La revisión independiente distinta del implementador añadió siete pruebas y cerró dos hallazgos P2: rendimiento y promedio resultante fuera de rango. Acta y cotejo de blobs en ZIP. No quedan P0–P2 abiertos en este alcance. Los fallos de fixtures y lint anteriores se conservan en evidencia; no se publicaron antes de corregirlos.

## Verificación remota y discrepancia
PR33 OPEN/no merged; REST y refs/pull/33/head anuncian d4f305254dfa02a8cdcd5981f15aa6fc5799bd76, mientras la rama remota y API branches anuncian 850cd2a. Se apiló sobre la rama remota, que incluye la corrección adicional de NQP21. Los metadatos pertinentes de ambas respuestas se incluyen sin asumir causa. No se modificó ni fusionó #33 ni otro PR.

## Decisión antes de implementar
# NQP26-23 — Decisión previa de arquitectura

Base remota comprobada: main be084d68b603b9cc42b63198be78a04d99f5a5b0; #33 abierto, rama codex/nqp26-21-historicos en 850cd2ad442f5b30641a134cc3e513f4a814ea30 (consulta del PR devolvió inicialmente d4f3052; se confirmó que refs/pull/33/head también conserva ese SHA). Worktree aislado; PR apilado. Secuencia 20→21→23→22, fichas 22/23 y fuentes A/B R08–R09 consultadas.

Diagnóstico previo a implementar: microOpenings guarda gramos enteros, costo unitario opcional en céntimos y valoración de apertura redondeada; microPurchases/Lines son comprobantes documentales sin stock. No existe motor móvil. application-store ya ofrece replay auditado y guarda revisión SQLite para comandos actuales. No se alterarán esos contratos ni tablas.

Decisión: motor puro desconectado de comandos/HTTP/UI y serializable a JSON para persistencia sintética SQLite. Evita migración productiva prematura y habilitación de NQP22/28. Recibe exclusivamente apertura explícita y eventos RECEIPT/ISSUE; nunca compras históricas ni fletes. Fracciones racionales reducidas en céntimos con BigInt; no se usa valuation_cents redondeado ni catálogo. Cantidades gramos enteros. Cada salida conserva valor racional, promedio exacto y céntimos registrados con arrastre de residuo acumulado; las fracciones nunca retroalimentan un promedio redondeado. Límites explícitos y rechazo antes de mutar.

Política: apertura positiva null bloquea recepción y salida hasta corrección probada antes del primer evento. Cero físico permite iniciar con valor exacto cero aun si no hay costo unitario. Costo cero explícito es válido. Tras eventos no se permite cambiar apertura ni reconstruir con otra versión: corregir/anular requiere tarea futura de compensaciones auditadas, no borrar ni recostear. Eventos ordenados por fecha, estrictamente posteriores al corte. ID y request_id permanentes por ficha, payload idéntico para replay; revisión esperada para conflictos. ADMIN escribe, ADMIN/OPERATOR/VIEWER consultan. El adaptador de prueba usa CAS transaccional SQLite entre conexiones/procesos y JSON canónico; no se añade repositorio productivo.

Archivos previstos: módulo domain de valoración y pruebas unitarias/integración SQLite; resumen público mínimo en docs/actualizacion-seguridad exigido por ficha. Riesgos: crecimiento racional limitado con rechazo explícito; integración futura deberá enlazar inventario y valoración en una misma transacción y bloquear corrección de apertura desde comandos al activarse. NQP23 no activa operaciones ni reservas. Entrega oficial únicamente los cuatro archivos indicados; este informe se completará con resultados reales.

Precisión de verificación remota: REST y refs/pull/33/head siguen anunciando d4f305254dfa02a8cdcd5981f15aa6fc5799bd76; refs/heads/codex/nqp26-21-historicos y API branches anuncian 850cd2ad442f5b30641a134cc3e513f4a814ea30. Se conserva evidencia de ambas respuestas, sin atribuir con certeza la divergencia a caché. La base elegida es el HEAD de la rama remota (descendiente de d4f3052).


## Contrato implementado y límites
# NQP26-23 — Contrato de valoración de microinsumos

Motor puro en `features/microinsumos/domain/valuation.mjs`. Se entrega para revisión
técnica posterior de ChatGPT. No activa compras operativas NQP26-22, consumo NQP26-28,
reservas, rutas HTTP, pantallas ni escrituras en la base empresarial. PR apilado
sobre NQP26-21: base remota comprobada `850cd2ad442f5b30641a134cc3e513f4a814ea30`;
`origin/main` era `be084d68b603b9cc42b63198be78a04d99f5a5b0` y #33 seguía abierto.
Las dependencias son 20 → 21 → 23 → 22. Fuentes: fichas maestras 22/23, A y B R08–R09.

## Decisión y alcance persistente

La apertura actual tiene gramos enteros, precio opcional en céntimos y valoración
redondeada. Las compras NQP26-21 son comprobantes económicos. No existía promedio
móvil. Se conserva todo el esquema y los comandos vigentes: ninguna migración ni
tabla nueva. La orden permite un motor puro con persistencia/eventos sintéticos.
El arnés `tests/helpers/valuation-sqlite.mjs` almacena snapshots sintéticos en filas
de auditoría de una base temporal, mediante `persistState` y su revisión SQLite.
Ese arnés no es un repositorio operativo y nunca se importa desde el servidor.
No debe copiarse ese almacenamiento a producción sin definir el modelo de NQP22/28.

## Valores y operaciones

`createValuation(opening, actor)` toma `id`, `micro_ingredient_id`, `version`,
`quantity_grams`, `unit_cost_cents` y `cutoff_date` de una apertura probada. Descarta
catálogo y `valuation_cents`: calcula exactamente gramos × coste unitario / 1000.
Gramos y céntimos de entrada son enteros de 0 a 10¹²; gramos de evento positivos.
Costo debe ser un entero explícito o `null`; ausencia y tipos coercibles se rechazan.
Una apertura positiva sin costo bloquea ambos eventos; debe corregirse con soporte
antes del primero. Cero físico empieza con valor cero aun sin precio; cero monetario
explícito sí permite operaciones. Se conserva la identidad independiente de cada ficha.

`applyValuation(ledger, event, actor)` acepta únicamente:

- `id`, `request_id`, `micro_ingredient_id`: texto técnico ASCII de 1–100 caracteres.
- `type`: `RECEIPT` o `ISSUE`; `date`: fecha ISO válida, posterior al corte y no
  anterior al último evento; `quantity_grams`; `expected_revision`.
- Solo RECEIPT añade `total_cost_cents`, costo total probado de ingredientes, nunca
  precio de catálogo ni flete. Otros campos se rechazan.

Recepción suma cantidad y valor. Salida resta su proporción del valor actual,
congela promedio y costo exacto y registra céntimos sin cambiar snapshots anteriores.
No admite cancelaciones destructivas, eventos retroactivos ni stock insuficiente.
Los eventos de igual fecha se ordenan por revisión aceptada. El ID y request_id
son únicos por libro/ficha. Replay exige mismo actor y payload completo, incluida
la revisión original; no duplica ni cambia versión. Un payload diferente se rechaza.

Valores racionales reducidos `{n,d}` expresan céntimos con cadenas decimales y
BigInt. Ningún promedio o costo exacto usa coma flotante. Cada salida registra
`round(total exacto emitido) − total céntimos ya registrados`, con empate hacia arriba.
`rounding_carry_cents` conserva la diferencia exacta acumulada, incluso al agotar stock.
Así, sumar costos registrados de todas las salidas equivale a redondear una sola vez
el costo exacto total emitido. Saldo físico cero implica valor exacto cero; el carry
es diferencia de presentación/registro, no inventario ni valor negativo. El promedio
sin stock se consulta como `null`. No se realimenta valoración con céntimos redondeados.
El consumidor futuro debe respetar este arrastre al contabilizar; no sumar redondeos
independientes ni interpretar el carry como un gasto logístico.

Numerador y denominador se limitan a 256 caracteres y el libro a 10.000 eventos:
un exceso se rechaza explícitamente sin alterar la entrada.
El límite se comprueba también sobre el promedio resultante antes de aceptar cualquier evento,
para que todo saldo aceptado siga siendo consultable y utilizable en una salida.
Cada llamada reconstruye el acumulador privado y comprueba snapshots (O(n)); una secuencia de n llamadas es
O(n²). JSON conserva el orden canónico producido por el motor. No ofrece firma
criptográfica contra quien controle la base: la autorización de persistencia sigue
siendo responsabilidad del servidor y SQLite.

## Integración futura obligatoria

`inspectValuation` permite consulta a ADMIN, OPERATOR y VIEWER activos. Crear/aplicar
requiere ADMIN activo. Son guardas de dominio, no autenticación: el futuro servidor
debe resolver el actor desde su sesión y mantener CSRF y respuestas 401/403 existentes.
No se ha añadido comando público de recepción/salida y producción no llama al motor.

`assertValuationOpening` comprueba identidad, versión, corte, cantidad y precio
frente al snapshot original. Una apertura corregida antes de eventos permite crear
un libro nuevo; después no se reconstruyen ni recostean salidas. Antes de activar
NQP22/28 se debe persistir el libro en modelo propio, bloquear `MICRO_CORRECT` cuando
haya eventos y ejecutar apertura/valor/stock/gasto/snapshot en una misma transacción
con revisión CAS. Las correcciones posteriores requieren compensaciones auditadas
en otra tarea. Esta entrega rechaza corrección/anulación del libro existente.

Ni comprobantes históricos (incluidas correcciones/anulaciones), ni flete, ni macros,
productos, ventas, producciones cerradas o precios comerciales son entradas del motor.
No se reconstruyen consumos históricos. El esquema microIngredients/microOpenings,
IDs 1–13 y 15–18 y ausencia del 14 se mantienen literalmente.

## Validación reproducible

`node --test tests/micro-valuation*.test.mjs` prueba promedio con cantidades iguales
y distintas, fracciones de un gramo, cero/null, límites, replay, snapshots y guardas.
El ensayo SQLite usa dos procesos con la misma revisión, rollback por FK, reinicio,
respaldo/restauración y comparación de tablas protegidas. La suite existente cubre
roles HTTP y compras documentales; se ejecutan `npm run verify` y `npm run test:e2e`
completos. Se mantienen los seis TODO históricos I14–I19. Evidencias y resultados
efectivos se centralizan en los cuatro entregables oficiales NQP26-23\_ fuera del código.


## Cambios y trazabilidad
Solo cinco archivos nuevos de aplicación: motor puro, arnés SQLite sintético, pruebas implementador, pruebas revisor y contrato público. No cambios de migraciones, state-schema, store, comandos, UI, servidor o dependencias. Archivo/ruta/hash exacto en git-final.txt y manifiesto del ZIP. Datos de pruebas sintéticos externos al repositorio; ninguna base real abierta.

Se conserva todo historial, logística independiente, compras históricas como registros económicos y seis TODO I14–I19. El costo exacto de apertura usa precio probado y gramos, sin usar valuation_cents redondeado. Antes de activar producción se deberá definir persistencia propia y transacción conjunta y guardas de corrección; esta tarea no activa esa funcionalidad.

## Entrega
- 03_REPORTES/NQP26-23_REPORTE.md
- 03_REPORTES/NQP26-23_MATRIZ.csv
- 04_EVIDENCIAS/NQP26-23_EVIDENCIAS.zip
- 05_BITACORA/NQP26-23_ORDEN_CODEX.md

El ZIP contiene copias idénticas de los tres documentos y un manifiesto SHA256 de cada entrada (excepto el propio manifiesto). Los logs de CI contienen únicamente ejecuciones sobre fixtures. GitHub sincronizado por push sin fuerza, PR draft y sin merge/deploy/uso real/reservas. Árbol del worktree limpio; cambios previos del checkout original intactos.
