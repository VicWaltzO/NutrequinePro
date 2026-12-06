# NQP26-41 — Diseño técnico: configuración empresarial de microinsumos

## Estado y alcance

Propuesta para revisión. Esta primera fase no modifica código ni datos. Se apoya en NQP26-20, NQP26-24, NQP26-40 y en la arquitectura integrada en `b56c5ea`. No se inspeccionó una instalación empresarial porque la ficha no proporciona una ruta autorizada.

Objetivo: permitir que un ADMIN autorizado importe explícitamente catálogo y fórmulas desde un archivo privado, consulte el diagnóstico de configuración y gestione autorización operativa sin recurrir a editar JSON del servidor, conservando la aprobación separada, exactitud de composición, auditoría e inmutabilidad. No se importan existencias ni se reescriben producciones, costos o referencias históricas.

## Hallazgos que condicionan el diseño

1. `micro_preparation_policies` está en configuración privada de arranque y su ausencia equivale a lista vacía. Cada política referencia exactamente un `formula_id`, familia, referencia y composición completa. Para cambiar ID/versionado hay que editar archivo y reiniciar el servidor. El diseño es cerrado y seguro frente a autorizaciones implícitas, pero poco operable y dificulta auditar quién aprobó o revocó una fórmula desde la aplicación.
2. Guardar/publicar una fórmula (`MICRO_FORMULA_SAVE` / `MICRO_FORMULA_ACTIVATE`) no debe equivaler a autorizar preparación. Son decisiones diferentes: composición versionada versus aprobación de negocio.
3. El aviso global recibe una lista de familias no disponibles; hoy no recibe el motivo por el cual cada una falla. No debe exponer dosis o referencias privadas.
4. Fórmulas están al final de Inventario → Microinsumos. Producción ya tiene la subpestaña Fórmulas para macrofórmulas, con lista/editor existentes. El acceso de microfórmulas debería reutilizar el componente y fuente actuales, sin una segunda implementación.
5. Las sumas NQP26-20 son criterios necesarios, pero insuficientes: se exige cotejo individual de identidad, alias y dosis. El documento privado de recetas no se copia a código, pruebas públicas, documentación versionada ni artefactos públicos.

## Arquitectura propuesta

### A. Paquete empresarial privado

Importar mediante herramienta ADMIN autenticada (preferencia: importador local incluido en la aplicación, alimentado desde archivo seleccionado por el operador; alternativa si UX de carga protegida no está disponible: comando CLI administrativo que solo valida y presenta el plan, nunca modifica al leer).

Formato versionado y estricto. Se recomienda JSON UTF-8 con `schema_version`, `package_id`, `source_reference`, `catalog[]`, `formulas[]`, alias opcionales y una referencia de aprobación por familia. El paquete de entrada reside fuera del checkout, de `dist-node/`, de las carpetas de evidencia públicas y de Git. La UI/CLI no debe registrar payload, nombres comerciales, alias, dosis o referencias completas en consola, auditoría, telemetría ni mensaje de error.

El catálogo contempla identidad operativa 1–13 y 15–18, ID14 prohibido, nombre comercial literal y alias explícitos. Cada familia lleva `family`, `reference`, `expected_total_grams`, y renglones `{operational_id, dose_grams}`. Es mejor expresar dosis exactas en gramos enteros (la migración ya usa enteros) y totales en gramos para evitar conversiones binarias. Para el estándar de 20 núcleos se derivan 333000 y 349000 gramos. El paquete declara si constituye catálogo completo y la política para registros ya existentes; no se infieren bajas ni renombres.

### B. Prevalidación y vista previa

1. Parsear esquema estricto, límite de bytes/renglones, claves permitidas y tipos exactos; rechazar propiedades desconocidas, IDs no enteros, 14, repetidos, líneas duplicadas, dosis ≤0 o fuera de rango.
2. Comparar contra los datos actuales y generar un plan de solo lectura, sin ID de fórmula asignado ni escritura. Clasificar por separado: nuevo, coincidencia exacta/idempotente, discrepancia de nombre/alias, ID ya enlazado a distinta identidad, fórmula existente igual/diferente, versión histórica, totales por familia incorrectos, ingrediente inexistente/inactivo, autorización incompatible.
3. Recalcular cada suma línea a línea. Comprobar 16.65/17.45 kg por núcleo; 20 núcleos: 333/349 kg; Lipidol Prime ID13: 150 g por núcleo en ambas familias. Los totales no sustituyen las comparaciones de cada renglón.
4. Mostrar a ADMIN conteos y diferencias revisables, tablas exactas y cualquier dato empresarial solo en sesión autenticada/privada. La vista previa expira al cambiar `settings.revision`; no guarda un “plan” confiable en cliente.
5. No iniciar importación si hay errores. Advertencias no destructivas requieren decisión explícita; reemplazar, renombrar, desactivar o reasignar identidades queda prohibido en la primera versión.

### C. Commit atómico, repetible y auditable

- Una sola operación del servidor vuelve a validar paquete y revisión bajo CAS global, calcula huella SHA-256 canónica en memoria y aplica catálogo/formulas/head/autorizaciones en una única transacción SQLite. No confiar en validación de cliente ni en el resultado de previsualización viejo.
- `package_id` + huella canónica se registra en recibo de importación con estado/fecha/actor y resultado resumido. Repetir mismo ID y huella devuelve el resultado previo sin duplicar; mismo ID con huella diferente rechaza. La idempotencia nunca vuelve a activar una receta revocada ni publica versiones nuevas silenciosamente.
- Error de validación, conflicto de CAS, FK, trigger, escritura de auditoría o fallo tardío revierte el paquete entero. La auditoría mínima guarda actor, acción, fecha, `package_id`, huella, IDs de filas técnicas/versiones y conteos, sin copiar dosis/nombres/referencias.
- La primera carga crea snapshots borrador; no activa ni autoriza de manera implícita. Preview puede señalar “coincide con referencia aprobada”; el ADMIN ejecuta una segunda acción explícita de publicar/autorizar, idealmente con confirmación por familia y revisión de la composición.
- El “rollback” se refiere a rollback transaccional antes del commit. Tras confirmación no se borran historia ni recetas publicadas; corregir por nueva versión, revocar autorización mediante evento explícito y/o restaurar backup con procedimiento existente. No proponer borrado retroactivo como rollback de negocio.

### D. Autorización persistida en aplicación

Recomendación: reemplazar dependencia operativa de políticas de composición completas en `servidor.json` por autorización administrada en BD, con migración aditiva y transición compatible:

- Tabla append-only de decisiones de autorización (o cabecera más eventos): `formula_id` FK, familia, referencia, digest de composición, actor, fecha, decisión/estado; solo ADMIN puede autorizar o revocar. Fórmula publicada y composición exacta obligatorias. El servidor recalcula digest y coteja líneas, no confía en digest suministrado por UI.
- Una revocación crea evento nuevo; no edita ni borra autorización, fórmula, líneas ni auditoría previa. Revocar bloquea nuevas preparaciones y permite que el historial de preparaciones conserve la referencia y versión con las que nació.
- Durante migración, el archivo actual continúa siendo fuente efectiva por compatibilidad hasta una operación explícita de adopción/importación. Sincronizar a tabla automáticamente al arrancar es inadmisible. Si config y BD discrepan, no elegir silenciosamente: diagnóstico `CONFLICTO`, bloquear nueva preparación y requerir resolución ADMIN documentada.
- Después de migración aceptada, el JSON conserva secretos de transporte/servidor, pero deja de contener recetas/políticas de negocio. Una fase posterior puede retirar el campo solo con evidencia de que no quedan instalaciones dependientes y plan explícito de migración.
- No almacenar el texto de referencia probatoria si la política de privacidad lo prohíbe; puede registrarse URI/folio interno minimizado y un digest. Debe acordarse qué evidencia es necesaria y quién puede leerla.

Alternativas consideradas:

| Alternativa                                                  | Ventaja                                             | Riesgo/razón                                                                                                                                                     |
| ------------------------------------------------------------ | --------------------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Mantener políticas solo en JSON                              | Sin migración de negocio; simple                    | Operación requiere edición técnica y reinicio; sin actor/revocación por UI; drift entre fórmula y archivo. Adecuada solo para instalaciones pequeñas temporales. |
| Copiar políticas de JSON automáticamente a SQLite al iniciar | Compatibilidad inmediata                            | Escritura oculta/arranque, difícil atribución e idempotencia, conflicto con configuración vieja. Rechazada.                                                      |
| Autorización versionada en BD con importación explícita      | Flujo auditable, transaccional y operable por ADMIN | Requiere migración, transición y controles robustos. Recomendada con compatibilidad explícita y puerta de conflicto.                                             |

### E. Diagnóstico de estado y diseño de UI

Derivar un estado seguro por familia en servidor: `CATALOG_INCOMPLETE`, `NO_ACTIVE_FORMULA`, `DRAFT_PENDING`, `AUTHORIZATION_MISSING`, `AUTHORIZATION_MISMATCH`, `INGREDIENT_INACTIVE`, `REFERENCE_INCONSISTENT`, `READY`; añadir advertencia de mínimos (`STOCK_BELOW_PREVENTIVE_MINIMUM`) sin confundirla con cantidad insuficiente para una orden (`STOCK_INSUFFICIENT_FOR_PREPARATION`). Definir precedencia para que una familia muestre causa primaria y causas secundarias sin duplicar mensajes. La respuesta no lleva dosis ni la referencia privada.

Rediseñar la alerta en grupo compacto y contraído inicialmente, con chips/recuento por severidad, copy distinto para configuración pendiente, falta de autorización y existencias. Acciones contextuales según rol: ADMIN → “Revisar fórmulas”/“Importar configuración” y ruta Producción → Fórmulas; otros roles → lectura/solicitud al ADMIN. Nunca presentar el preventivo de 20 núcleos como disponibilidad suficiente para una orden específica.

En Producción → Fórmulas montar el `MicroFormulas` actual como segunda sección, sin duplicar editor ni estado; conservar Inventario → Microinsumos para catálogo, compras, movimientos y existencias. Deep-link/foco desde alerta hacia subsección; cerrar detalles iniciales, teclado, foco, lector de pantalla, móvil. Revisar permisos en servidor, no solo esconder controles.

## Seguridad, privacidad y no regresión

- Paquete y base quedan en directorio privado de datos; no logs, fixtures públicos, capturas, sourcemaps o bundles. Mensajes de error solo indican campo/código de fila con IDs técnicos, sin volcar el payload completo.
- No generar saldos, openings, ledger, compras, recibos, movimientos, costo ni producción al importar catálogo/dosis.
- No reescribir `productionProducts`, snapshots de fórmula, journeys, cierres, asignaciones, costos, ventas ni historia de autorizaciones.
- ID operativo 14 reservado. Importación no cambia una identidad enlazada ni elimina ingrediente que tenga historia/referencias. FK y `PRAGMA foreign_key_check` / `integrity_check` son criterios de prueba.
- Transacción usa CAS y bloqueo existentes; revalidación servidor y respuesta idempotente. Import y autorizaciones producen auditoría fuera del payload sensible. Solo ADMIN activo puede ejecutar; revalidar rol/sesión/CSRF.
- Requerir respaldo antes de operar base existente según procedimiento local, verificación de restore sobre copia sintética, y aprobación humana del preview. Nunca incluir respaldo empresarial en ZIP/PR.

## Decisiones humanas requeridas antes del código

1. Aprobar autorización operativa persistida en SQLite (recomendada) frente a seguir usando `servidor.json` solo, incluida la transición compatible y la regla de conflicto. No se retirará ni autoimportará política actual sin esa decisión.
2. Confirmar quién está facultado para autorizar/revocar y cuál será la referencia mínima auditable; propuesta: ADMIN activo autoriza y revoca, con segundo visto bueno humano fuera del sistema si lo exige la política empresarial.
3. Aprobar contrato del paquete privado: JSON versionado, existencia de alias, fuente/reference y reglas de coincidencia/renombres. Confirmar si la matriz autorizada permite crear catálogo faltante únicamente o actualizar nombre/alias existentes.
4. Confirmar si publicación de fórmula y autorización son dos acciones separadas (recomendado) y si una fórmula importada queda siempre en borrador inicialmente.
5. Aprobar destinos y navegación: mantener catálogo y existencias en Inventario → Microinsumos y mostrar sección `MicroFormulas` compartida dentro de Producción → Fórmulas.
6. Aprobar lista/precedencia de estados del diagnóstico y separación entre mínimo preventivo de 20 y suficiencia de una orden.
7. Autorizar o proporcionar, por canal privado y nunca en repositorio, ruta de instalación/base para diagnosticar el caso real; confirmar que la inspección será solo lectura.

## Fases tras aprobación

F0. Obtener paquete NQP26-41 oficial y fuente empresarial autorizada; cerrar decisiones 1–7. Si no hay autorización sobre base real, continuar con fixtures sintéticos.

F1. Contrato/esquema y migración aditiva; modelo de estados/errores; import plan sin escritura, con pruebas de formato/identidad/composición y privacidad.

F2. Transacción atómica, CAS, idempotencia, auditoría minimizada, autorización versionada y compatibilidad JSON explícita; pruebas SQLite de rollback total, conflicto, replay y FK.

F3. API ADMIN, vista previa/confirmación, diagnóstico por familia y UI compartida en Producción; navegación/contexto hacia catálogo en Inventario.

F4. Pruebas de integración, API/roles, UI/E2E, test de pesos desde fixture privado temporal, no regresión de historia y restore; revisión independiente, correcciones, revisión técnica.

F5. Reporte y evidencia sanitizada; entrega para autorización de integración. PR/merge/deploy quedan fuera hasta aprobación expresa posterior.
