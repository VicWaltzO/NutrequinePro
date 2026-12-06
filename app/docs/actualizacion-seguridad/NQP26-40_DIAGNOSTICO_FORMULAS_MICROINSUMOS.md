# NQP26-40 — Diagnóstico de fórmulas maestras de microinsumos

**Tipo:** auditoría técnica de solo lectura  
**Base revisada:** rama `codex/nqp26-40-integracion-local`, HEAD `569b7cfbe2ea3a306a01350083d860895f8c354c`  
**Alcance:** disponibilidad de catálogo y fórmulas, autorización, persistencia, aviso y localización UI.  
**Límites:** no se modificó código, configuración, base empresarial ni producción; no se crearon existencias ni se autorizaron fórmulas. No hubo merge ni despliegue.

## Resultado ejecutivo

El repositorio **no contiene un maestro precargado de los 17 microinsumos ni las dos recetas empresariales**. `emptyState()` deja todas las tablas vacías y `seedState()` solo agrega datos macro. La migración 0001 crea las tablas de microinventario sin filas y la 0004 crea las tablas de fórmulas sin filas. La ficha NQP26-24 declara expresamente que no hay seed ni importación automática, y que cero fórmulas activas al inicio es válido. Por tanto, una instalación nueva no tendrá fórmulas visibles hasta que un ADMIN registre los ingredientes, cargue manualmente borradores y los active mediante el flujo previsto.

La especificación NQP26-20 confirma el catálogo de 17 posiciones operativas (1–13 y 15–18; 14 reservado) y los totales Rosado **16.65 kg/núcleo** y Verde/Amarillo **17.45 kg/núcleo**. También indica que los nombres y dosis empresariales no se deben incrustar en seeds/fixtures y que esos totales no representan existencias. El estado observado de una base de negocio específica no se verificó; no es posible afirmar desde este checkout si allí existen las 17 filas, versiones activas o políticas privadas.

La causa técnica general del aviso queda demostrada: el cálculo preventivo solo acepta una cabecera única cuyo puntero activo resuelva a una fórmula publicada **y** presente en la proyección `authorized`, con líneas no vacías, dosis enteras positivas, IDs únicos e ingredientes actuales activos y no reservados. `authorized` depende de una política privada exacta configurada externamente. Si falta cualquiera de esos requisitos, la familia se agrega a `unavailable_families`; la interfaz muestra literalmente la advertencia reportada. El texto combina estados distintos, por lo que el aviso por sí solo no demuestra cuál condición falla en la base concreta.

Hay dos brechas de usabilidad: las fórmulas se encuentran en **Inventario → Microinsumos → Fórmulas de núcleos**, después de la tabla/captura del catálogo; y la alerta global aparece en el espacio administrativo, incluido Producción, pero solo informa las familias afectadas, no el motivo accionable (sin fórmula, sin autorización, referencia inválida, etc.). La posición explica que el usuario no las encuentre; no es un defecto de persistencia.

## Matriz de hallazgos

| ID  | Severidad                          | Hallazgo y evidencia                                                                                                                                                                                                                                                        | Estado                                                                                             |
| --- | ---------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------- |
| H01 | Alta operativa                     | Las instalaciones limpias no cargan los 17 microinsumos ni recetas maestras: `seedState()` solo agrega datos macro; migraciones 0001/0004 son DDL; NQP26-24 confirma “No hay seed ni importación automática”.                                                               | Confirmado; decisión previa explícita.                                                             |
| H02 | Alta operativa                     | No hay evidencia de filas, versiones activas o autorizaciones en la base empresarial donde apareció el mensaje. El repositorio no permite deducir esos datos.                                                                                                               | Pendiente de consulta de solo lectura sobre la ruta empresarial seleccionada por su responsable.   |
| H03 | Alta para preparación              | `microPreparationPolicies` vale `[]` si no se define `micro_preparation_policies`; una fórmula publicada sin política privada exacta no entra en `authorized`, no calcula mínimos preventivos y no permite planificar preparación.                                          | Confirmado por configuración y dominio.                                                            |
| H04 | Media                              | `microAlerts()` colapsa cabecera ausente/duplicada, puntero nulo o inválido, fórmula no autorizada/no publicada, líneas vacías/duplicadas, dosis inválida e ingrediente inactivo/reservado en `unavailable_families`.                                                       | Confirmado; impide diagnóstico desde la alerta.                                                    |
| H05 | Media                              | Fórmulas están al final de Microinsumos, debajo del catálogo extenso; no existe un acceso directo visible desde Producción.                                                                                                                                                 | Confirmado en composición UI.                                                                      |
| H06 | Baja (integridad estructural)      | FK de líneas a fórmula e ingrediente, FK del puntero activo, unicidad de familia/versión y de ingrediente por receta; checks y triggers protegen identidad/publicación. No existe restricción que obligue al catálogo a contener exactamente las 17 identidades de negocio. | Integridad referencial técnica cubierta; completitud del catálogo no está garantizada por esquema. |
| H07 | Sin regresión aritmética detectada | NQP26-20 registra totales exactos 16.65/17.45 kg por núcleo y 333/349 kg para 20. El diseño posterior decidió no precargar ni importar recetas.                                                                                                                             | Totales de referencia cotejados documentalmente; no se cotejó una receta empresarial en BD.        |

## Evidencia técnica por objetivo

### Catálogo, fórmulas, activación y autorización

- La referencia NQP26-20 identifica 17 ingredientes en números operativos 1–13 y 15–18; el 14 está reservado. La prueba `micro-inventory.test.mjs` crea esas identidades con nombres sintéticos y comprueba el rechazo del 14 y la posibilidad de altas adicionales. **No** demuestra que esos registros reales ya existan en una base instalada.
- No hay fórmula codificada para Rosado ni Verde/Amarillo. `MICRO_FAMILIES` solo define la relación de familia/productos: Rosado→Potripregnant; Verde/Amarillo→Hi-Performance y Nutrelin Adulto.
- `microFormulaSave()` crea un borrador versionado desde renglones explícitos y crea cabecera con `active_formula_id: null` si no existe. `microFormulaActivate()` publica solo un borrador no vacío cuyos ingredientes estén activos; no autoriza automáticamente.
- `preparationAuthorization()` requiere una política privada cuyo `formula_id` y familia coincidan con una fórmula publicada y cuyos renglones/dosis coincidan exactamente. No se encontró autorización embebida ni seed. El estado de autorizaciones de la instalación no puede inferirse sin leer su JSON privado junto con la BD; esos secretos no deben adjuntarse al reporte.

### Persistencia, inicialización y bases existentes

- `seedState()` no agrega filas a `microIngredients`, `microFormulaHeads`, `microFormulas` ni `microFormulaLines`. `emptyState()` las inicia vacías.
- `0001_spotty_thunderbolt.sql` crea el catálogo y aperturas; `0004_striped_hellfire_club.sql` crea cabezas, snapshots y líneas. Ninguno inserta datos maestros.
- `initializeDatabase()` prepara esquema y ledger de migraciones; no invoca `seedState()`. En instalaciones administradas el servidor verifica esquema previamente preparado y no genera datos ni credenciales al iniciar.
- En DB existentes, migrar añade el esquema faltante dentro de la preparación explícita. No hay en esa migración carga o activación de fórmulas. Filas existentes se conservan; el aviso resulta de la proyección actual sobre los datos existentes y política externa.
- La política de autorización se lee de `servidor.json` externo. La ausencia de esa propiedad equivale a lista vacía. No se debe cambiar esa configuración ni activar una fórmula como parte de este diagnóstico.

### Integridad referencial

SQLite enlaza cada renglón con su fórmula y con un `micro_ingredients.id`; enlaza también el puntero de cabecera a una fórmula. Índices únicos impiden duplicar una identidad dentro de una receta y más de una cabecera por familia. Checks excluyen ID operativo 14 y exigen dosis positivas enteras. Triggers impiden mutar/eliminar snapshots publicados y verifican que la referencia activa corresponda a una fórmula de la familia, publicada, no vacía y con ingredientes activos.

Estas reglas evitan referencias huérfanas estructurales en escrituras válidas, pero no prueban que un nombre/identidad comercial sea el aprobado ni que existan exactamente los 17 registros esperados. Tampoco imponen que una fórmula tenga 17 líneas: NQP26-24 lo excluye deliberadamente para permitir catálogo ampliable. La fuente autorizada y el cotejo de composición permanecen bajo responsabilidad ADMIN.

### Condición exacta del aviso

1. `preparationOverview()` llama `preparationAuthorization()` por fórmula y forma el arreglo `authorized` solo con coincidencias de políticas privadas exactas.
2. `microAlerts()` itera `ROSADO` y `VERDE_AMARILLO`. Marca cada familia como no disponible si no hay exactamente una cabecera, si el puntero no resuelve a fórmula de esa familia publicada y autorizada, si no hay líneas, hay IDs repetidos, una dosis no es entero positivo seguro, o la identidad referida no está activa/es ID 14.
3. `GlobalMicroAlerts` activa “Evaluación incompleta · Mínimos incompletos” al recibir una o más `unavailable_families`. El detalle mapea las familias a Rosado/Verde/Amarillo y presenta “Fórmula activa completa o autorización no disponible…”.
4. El cálculo de mínimos usa 20 núcleos y máximo por ingrediente entre las fórmulas admitidas, pero solo cuando la familia pasa las validaciones. Con una familia no disponible los mínimos visibles de la otra pueden ser parciales.

Así, que la advertencia cite ambas familias demuestra que ambas fueron clasificadas no disponibles por la proyección en esa consulta. **No** permite separar si faltan las cabeceras, sus activas, las políticas o la integridad de líneas/ingredientes. Para identificar la subcausa empresarial hace falta un informe de conteos y estados mínimos desde la BD seleccionada y comprobar presencia/forma de la política privada sin revelar referencias o credenciales.

### Acceso en UI

- Navegación: **Inventario → pestaña Microinsumos → sección “Fórmulas de núcleos”**.
- En `MicroInventory.tsx` la sección de fórmulas se renderiza después del catálogo; desplazarse al final de una página larga puede ocultarla. Para administradores aparecen “Nueva versión …”, borradores e históricos. La vista muestra “Sin fórmula activa” cuando no hay puntero activo.
- En Producción/espacio administrativo aparece `GlobalMicroAlerts`, que consulta `/api/micro-preparations`. Es un resumen transversal, no editor ni enlace a la sección de fórmulas.

## Contraste con especificaciones aprobadas

NQP26-20 documenta el catálogo 1–13 y 15–18, ID 14 reservado y dos composiciones; sus sumas decimales comprobadas son **Rosado 16.65 kg/núcleo** y **Verde/Amarillo 17.45 kg/núcleo**. Escalado por 20 corresponden a 333.00 y 349.00 kg, respectivamente. Esta auditoría verificó esas cifras contra el reporte/orden NQP26-20, no recalculó la composición línea por línea porque el material empresarial detallado está fuera del checkout y no se debe copiar aquí.

No se detecta regresión en los totales ni en las reglas aprobadas de persistencia: NQP26-24 documenta expresamente ausencia de seed/importación automática y cero activas como estado inicial válido. Lo observado es coherente con ese contrato, aunque genera una brecha operativa si se esperaba abrir una instalación con fórmulas disponibles. El síntoma tampoco prueba pérdida de datos en una instalación existente.

## Archivos y funciones involucrados

| Archivo                                                                                                            | Símbolos/rol                                                                                   |
| ------------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| `app/lib/seed-state.mjs`                                                                                           | `emptyState()`, `seedState()`; ninguna microfila ni fórmula precargada.                        |
| `app/lib/sqlite/migrations.mjs`                                                                                    | `initializeDatabase()`, `migrateDatabase()`; preparación aditiva de esquema, sin seed.         |
| `app/drizzle/0001_spotty_thunderbolt.sql`                                                                          | `micro_ingredients`, constraint/índice de ID operativo; sin catálogo poblado.                  |
| `app/drizzle/0004_striped_hellfire_club.sql`                                                                       | tablas/cabezas/líneas, FK, checks, índices y triggers de fórmulas.                             |
| `app/features/microinsumos/domain/formulas.mjs`                                                                    | `MICRO_FAMILIES`, `microFormulaSave()`, `microFormulaActivate()`, `microFormulaRequirement()`. |
| `app/features/microinsumos/domain/preparations.mjs`                                                                | `validatePreparationPolicies()`, `preparationAuthorization()`, `preparationOverview()`.        |
| `app/server/config.mts`, `app/server/application.mts`                                                              | lectura privada de políticas; default vacío si no están configuradas.                          |
| `app/features/microinsumos/domain/alerts.mjs`                                                                      | `microAlerts()`; condición de familia y mínimos preventivos.                                   |
| `app/features/microinsumos/components/GlobalMicroAlerts.tsx`                                                       | banner/detalle exacto reportado.                                                               |
| `app/client/admin/AdminWorkspace.tsx`                                                                              | monta aviso transversal en el área administrativa.                                             |
| `app/features/inventario/components/InventoryView.tsx`                                                             | pestaña Microinsumos dentro de Inventario.                                                     |
| `app/features/microinsumos/components/MicroInventory.tsx`, `MicroFormulas.tsx`                                     | orden de secciones y editor/consulta de fórmulas.                                              |
| `app/tests/micro-inventory.test.mjs`, `micro-formulas.test.mjs`, `micro-alerts.test.mjs`, `global-alerts.test.mjs` | cobertura sintética y reglas del aviso.                                                        |

## Causa raíz y limitaciones de atribución

**Causa raíz demostrada para instalaciones nuevas:** las recetas y el catálogo empresarial se excluyeron expresamente de seeds/importaciones; el estado nuevo carece de ingredientes, cabezas y snapshots. En ese estado no hay fórmula activa completa/autorizada y el aviso es el resultado esperado del contrato actual.

**Causa exacta en la instalación del hallazgo:** aún no demostrada a nivel de fila. La alerta prueba ambas familias no disponibles, no qué predicado causó cada una. Hace falta una consulta de solo lectura de la base exacta usada por el servidor (conteos de IDs operativos, familias/cabeceras/punteros, versiones/publicación, líneas y referencias) y la verificación local de que la política privada corresponda a esos IDs/versiones. No se tomó ni alteró esa base como parte de este checkout. El reporte evita declarar una pérdida o regresión de datos empresariales sin esa evidencia.

## Propuesta de corrección

1. **Mantener el veto a la activación automática.** El responsable valida fuente y composición NQP26-20, ADMIN registra explícitamente catálogo/receta y publica; el custodio añade por separado una política exacta al archivo privado solo después de aprobación documentada. Nunca derivar saldos de dosis.
2. **Añadir un diagnóstico de estado legible** al detalle: por familia, distinguir “sin catálogo completo”, “sin fórmula activa”, “borrador pendiente”, “fórmula publicada sin política coincidente” y “ingrediente inactivo/referencia inválida”. No mostrar dosis, notas privadas ni autorización sensible.
3. **Mejorar descubribilidad** con acceso contextual “Gestionar fórmulas” desde la alerta y/o una subpestaña/índice fijo al comienzo de Microinsumos, manteniendo permisos ADMIN y consulta para otros roles.
4. **Documentar la secuencia de instalación existente/nueva**: preparar catálogo y fórmula mediante pasos explícitos, aprobación separada y verificación de exactitud; dejar claro que inicializar no carga datos comerciales.
5. **Conservar y extender las garantías** de FK, snapshots inmutables, autorización exacta y pruebas sintéticas; añadir diagnóstico de catálogo esperado sin convertir nombres/dosis reales en seeds o fixtures.

## Pruebas de aceptación propuestas

1. Instalación limpia: después de inicializar sin datos privados, comprobar que cero catálogo/fórmulas es el estado esperado; el aviso explica la falta de preparación y no sugiere que existencias sean cero medido.
2. Upgrade desde versión previa: migración preserva todas las filas históricas, crea tablas nuevas vacías y no importa/activa datos ni cambia producciones; FKs e `integrity_check` correctos.
3. Catálogo sintético con 17 identidades 1–13 y 15–18: unicidad, exclusión del 14, nombres visibles y FK válida; demostrar que líneas huérfanas son rechazadas.
4. Dos familias con borrador: se muestran ambas sin llamarlas activas; ninguna política automática. Publicar manualmente solo tras acción ADMIN y comprobación de ingrediente activo.
5. Política ausente, `formula_id` obsoleto, familia distinta, dosis/línea divergente: preparación no autorizada y aviso indica razón específica; ninguna escritura lateral.
6. Familia con fórmula activa y política exacta: mínimos calculados para 20 núcleos. Verificar 16.65×20=333.00 kg y 17.45×20=349.00 kg usando fixture de aceptación protegido y autorizado, sin incluir receta en código de producción.
7. Ingrediente inactivo, reservado, duplicado o borrador/vacío: publicación/imputación rechazada según contrato y advertencia solo afecta a la familia correspondiente.
8. UI: localizar las fórmulas desde Inventario y desde el aviso en Producción con teclado, lector de pantalla y viewport móvil; roles no administradores no obtienen controles de edición.
9. Relectura de alerta: consulta no cambia revisión, ledger, saldos, producciones ni auditoría de negocio.

## Verificación ejecutada

Prueba dirigida de solo lectura sobre fixtures efímeros/sintéticos:

```text
node --test tests/micro-inventory.test.mjs tests/micro-formulas.test.mjs tests/micro-alerts.test.mjs tests/micro-alerts-independent.test.mjs tests/global-alerts.test.mjs
tests 26 · pass 26 · fail 0
```

Incluye SQLite/FK/recuperación desde migración 0003 y condiciones sin cabecera, sin autorización, receta duplicada, ID14 e ingrediente inactivo. No se usó una base empresarial. Las pruebas no demuestran el estado de filas de una instalación concreta.
