# NQP26-13 · Informe completo

Fecha de ejecución: 2026-10-31, America/Bogota. Estado: CONFORME DOCUMENTAL; NQP26-13 completado, 34/34 controles aprobados. Este informe se actualiza con los resultados observados, sin confundirlos con evidencias históricas.

## Resultado y alcance

Inventario de 64 contextos, 23 campos por fila, 64 IDs estables SEL13-001…064, cero campos vacíos y cero declaraciones consumidoras omitidas. El AST y el contraste manual identifican 28 Select compartidos y tres declaraciones select nativas consumidoras; el select renderizador de shared/ui/Select.tsx no se cuenta como instancia. Se expanden cliente/sede parametrizados, filtros por módulo, PaymentFields en venta/pago, CostRows en producción/conciliación, CustomerSiteFields en alta/edición/ficha y variantes de formulario con distinto montaje. Se incluyen las listas Check buscables, input month y radios de uso de sede.

Clasificación: 41 NOMINAL_AZ, dos AGRUPADO_AZ_INTERNO, veinte SECUENCIA_NEGOCIO y un CRONOLOGICO. Los placeholders y OTHER de cierre se documentan como controles fijos en sus columnas sin inflar el recuento. Ningún POR_DECIDIR ni contexto sin clasificación. La clasificación propone trabajo futuro, no afirma ordenamiento implementado.

El barrido incluye Dashboard, Ventas, Clientes/Sedes, Producción/Fórmulas/Insumos, Inventario, Cobranza, Gastos, Balance/exportación y Configuración/Usuarios/Productos. Los directorios, tarjetas de carrito, listas de coincidencias por relevancia, campos numéricos, navegación y disclosures tienen exclusiones razonadas; no se inventan proveedores/compras/microinsumos futuros ni horarios/prioridades ausentes.

## Base, GitHub y aislamiento

Lectura de los diez documentos del ZIP, AGENTS raíz/app, fichas y reportes 01/10/12; diagnóstico escrito antes de completar inventario. Consulta GitHub viva confirma PR24 closed/merged=true y merge 2026-10-31T04:15:28Z. git fetch origin y ls-remote cotejan main fa6a7eadb95aca1d7fc6cd434c24854a76821ec0. Worktree gestionado independiente: C:/Users/vicve/.codex/worktrees/nqp26-13-inventario/Nutrequine Pro; rama codex/nqp26-13-inventario-selectores. El checkout original con AGENTS modificado, eliminaciones previas y carpetas sin seguimiento permanece intacto.

No se cambian runtime, dependencias, API, esquema, datos, reservas ni reglas de negocio. Se publica solo una copia segura documental en app/docs/actualizacion-seguridad conforme AGENTS y ficha. La matriz final y las evidencias completas permanecen en el destino oficial. No se fusiona ni despliega. NQP26-14 sigue pendiente.

## Fuentes, identidad y excepciones

Select compartido usa value ID/string, name para objetos y label(code) para strings, sin sort interno. Los catálogos llegan por GET /api/state → loadState sin ORDER BY garantizado → admin-api/useAdminOperations → props. Se describen los arrays locales, filtros activos/deuda, categorías editadas y snapshots por fila.

Sedes de venta ya tienen orden español natural dentro de Sedes del cliente/Otras sedes; conservar separación, principal y confirmación ONE_TIME/LINK. Sede principal usa IDs persistidos o new:index generado sobre new_sites original; no ordenar esos arrays. FormulaForm usa el primer catálogo como default y carga ingredientes al elegir producto. No ordenar datos fuente para cambiar ese default. Se detecta ausencia de nombre accesible propio del select Insumo de FormulaForm; queda documentada como deuda previa sin alterar UI en esta tarea.

Roles, estados, entrega, condición, política de peso y stock preservan secuencia operativa. Los medios y conceptos nominales se proponen por etiqueta traducida manteniendo OTHER fijo al final. Las unidades nominales BAG/BOTTLE/UNIT no se equiparan por kg: BOTTLE conserva FIXED/DIRECT_STOCK. Mes/fecha son cronológicos; elección de línea usa índice numérico; coincidencias cliente conservan relevancia exact/similar antes de desempate ID.

## Conciliación de archivos NQP26-12

Manifiesto oficial de 300 registros: siete documentos ya idénticos por SHA256, 291 archivos de evidencia copiados desde el worktree anterior con SHA256 origen=destino y dos rutas de entrega ausentes. Se preservan originales y evidencia histórica; no se sobreescriben archivos diferentes silenciosamente. La búsqueda cubre Documents/ChatGPT, Downloads y worktrees conocidos, no todos los dispositivos. El cierre histórico draft/no merged se conserva y se distingue de GitHub actual.

Los documentos del ZIP se copiaron a 03_REPORTES. Nuevos scripts/bitácora en 05_BITACORA; logs, AST, SSR, salidas y fixtures sintéticos en 04_EVIDENCIAS. TEMP/TMP apuntan al destino de evidencias; outputs del worktree es junction al destino oficial. Las otras carpetas antiguas del kit no se borran ni reorganizan.

## Revisión independiente

Segundo agente sin contexto de implementación: inspección propia de fuentes antes de leer CSV; validación estructural de 64 filas/23 campos/IDs únicos/cero vacíos y cobertura de las 31 declaraciones consumidoras. Corrigió descripción de orden en alta y ficha de sede principal e incorporó clasificación explícita de radios. Dictamen sin hallazgos documentales bloqueantes pendientes. No ejecutó navegador ni suites; no es GitHub Review formal ni aceptación empresarial.

## Verificaciones y límites

Node v24.18.0, Python 3.14.7. npm ci terminó con salida 0; advertencias de paquetes obsoletos/scripts pendientes conservadas en log. AST independiente de regex + validación CSV por archivo/línea + trazado manual. Recorrido SSR: 107 casos (78 rutas/roles, 22 modales, siete variantes directas), estado idéntico. Hooks inertes; mode=link se abre mediante sustitución en memoria sin editar fuentes. SSR no prueba permisos de modales directos, interacción ni revisión visual de todos los contextos. Los contextos se acreditan por fuente; los estados no montados son límites, no aprobación visual plena.

Prettier aplicado únicamente a la copia documental segura. git diff --cached --check correcto; revisión de seis archivos preparados y búsqueda de patrones de secretos sin coincidencias. Búsquedas iniciales rg con glob de ruta no expandible en Windows produjeron errores de sintaxis de ruta; se repitieron usando directorios y -g. No se cambió código por esos errores.

Verify-01 terminó con salida 0: 433 casos, 427 PASS, seis TODO I14–I19 y cero fallos/omitidos/cancelados. Pasaron check, check:node, check:client, lint, format:check, build y check:distribution (2080 archivos, 69 paquetes runtime, cero privados/retirados). Duración de tests: 481834.7598 ms. E2E-01 terminó con salida 0 tras ese build final, usando Chrome instalado: 36/36 PASS, cero fallos/omitidos/cancelados/TODO; duración 882251.1628 ms. No hubo intentos de suite fallidos en esta tarea. Mantener I14–I19 como seis TODO. No aumentar timeouts, retocar huellas ni cambiar pruebas/baseline. Se registrarán todos los intentos fallidos si aparecen. El resultado remoto corresponderá al SHA final exacto; no se sustituye por CI histórica de PR24.

## Entregables

NQP26-13_INVENTARIO_SELECTORES.csv; MATRIZ_ACEPTACION.csv (34 controles); DIAGNOSTICO.md; CONCILIACION_FUENTES.md; CONCILIACION_RUTAS.md y manifiesto CSV; EXCLUSIONES.md; CONTRATO_NQP26-14.md; REVISION_INDEPENDIENTE.md; este REPORTE y RESUMEN_REPOSITORIO. Evidencia reproducible y bitácora en las carpetas oficiales. SHA, PR y CI finales se consignan en Publicación observada y en el JSON de cierre.


## Publicación observada

Commit documental 9ee058311fa1a60da613bfc277bf9e24cd0364ee, push y ls-remote cotejados; worktree limpio. PR #25 abierto en borrador hacia main, merged=false: https://github.com/VicWaltzO/NutrequinePro/pull/25. Seis archivos documentales, 230 inserciones, cero cambios runtime. CI exacta comprobada: pull_request https://github.com/VicWaltzO/NutrequinePro/actions/runs/41271314130 y push https://github.com/VicWaltzO/NutrequinePro/actions/runs/41271300335, ambas completed/success y checks asociados a 9ee058311fa1a60da613bfc277bf9e24cd0364ee. Verify y E2E terminaron success en ambos jobs. Matriz final 34/34 APROBADO.

Precisión final: Persistencia_identidad detalla estado local o campo/command enviado en cada contexto; el revisor cotejó ese delta y clasificó cuatro hallazgos cerrados (dos medios, dos bajos), ninguno abierto. D11-25 histórico no se reetiqueta. Se copiaron también dos ZIP originales de Downloads a04_EVIDENCIAS y se cotejaron hashes en manifiesto separado, preservando originales.

## CI final y entrega verificable

El job PR124744499517 (run41271314130) y el job push124744459473 (run41271300335) terminaron completed/success. El diagnóstico de checks confirmó head_sha9ee058311fa1a60da613bfc277bf9e24cd0364ee para ambos, sin checks pendientes/fallidos. Log íntegro del job PR guardado en04_EVIDENCIAS/NQP26-13_CI_PR25_COMPLETO.log:433casos/427PASS/6TODO/0FAIL y E2E36/36PASS, cero skipped/cancelled; distribución2080archivos/69paquetes/cero privados. No se suman resultados remotos a los locales.

Dos anotaciones de infraestructura: warning de actions/checkout@v4 y setup-node@v4 sobre runtime Node20 forzado a24, y notice de transición ubuntu-latest aUbuntu26. No son fallos de la aplicación ni autorizan cambiar workflows en esta tarea documental.

Push cotejado y worktree limpio; PR continúa draft/open sin fusión. Resultado y bitácora en05_BITACORA/NQP26-13_CIERRE.json y NQP26-13_REGISTRO_TAREAS.csv. Paquete NQP26-13_ENTREGA_DOCUMENTAL.zip en04_EVIDENCIAS contiene los entregables documentales finales, sin bases, credenciales, capturas ni logs. Manifestaciones por SHA256 separadas acreditan los archivos; la ficha antigua de Actualizacion_1.1 coincide con la ficha oficial y su original también se preservó. El snapshot documental seguro del PR conserva su fecha de publicación, y el cierre local/PR registra CI observada después de ese commit, sin generar un SHA circular.

Aprobación exclusivamente documental de NQP26-13, sin aceptación empresarial ni implementación A–Z. NQP26-14 requiere orden nueva. No se usaron datos empresariales reales, no se habilitaron reservas, no se fusionó ni desplegó.
