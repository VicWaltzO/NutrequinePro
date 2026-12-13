# NutrequinePro | Actualización operativa | 54 preguntas y respuestas finales

**Diálogo base:** 24 de octubre de 2026  
**Propósito:** registro exhaustivo de requisitos conversados, sus rectificaciones y las reglas operativas que deberán guiar el análisis del código fuente y la planificación de tareas para Codex.  
**Código entregado:** `NutrequinePro-main(2)(2).zip`. La existencia de un ZIP no prueba que contenga ramas/PR sin fusionar; antes de programar, comparar su versión con la rama realmente vigente.  
**Alcance:** lógica operativa, compras, inventario, núcleos, producción, costos, ventas pendientes, trazabilidad y pruebas. **No rediseño general de interfaz.**

> **Cómo leer este documento.** Las preguntas se presentan en redacción fiel, en ocasiones condensada para eliminar repeticiones orales. Las respuestas incorporan **la decisión final**, no una alternativa descartada. Cuando el usuario corrigió una respuesta se marca expresamente: **R41 pasó de B a C**; **R53 pasó de A a B, pero con reconstrucción histórica limitada**. En otras preguntas se terminó resolviendo la cuestión en la siguiente (R3→R4, R20→R21). Las cantidades de ingredientes que aparecieron en una fotografía de pizarra **no se transcriben aquí como valores validados**: requieren cotejo con la receta autorizada.

## I. Preguntas y respuestas (R01–R54)


### Bloque 1. Sustituciones, permisos y costos iniciales (R01–R09)


**R01. Pregunta:** Al sustituir un microinsumo durante una tanda (p. ej., 10 núcleos con colina y 10 con biocolina), ¿se registran ambas variantes dentro de la misma preparación o como dos preparaciones?

**Respuesta final:** Se debe especificar el consumo real de cada ingrediente y cambiar la formulación cuando se agota el anterior. Para una tanda de 20, registrar los primeros 10 con colina y los siguientes 10 con biocolina.


**Matiz / corrección:** No hubo elección literal «A»/«B». Lo vinculante es registrar ambos consumos y mantener la composición de cada grupo; la orden conjunta fue aceptada en R54.


**R02. Pregunta:** ¿La sustitución se convierte en la fórmula activa futura o queda como excepción exclusiva de esa tanda?

**Respuesta final:** La fórmula con el ingrediente sustituto pasa a ser la **nueva fórmula activa** para futuras producciones.


**R03. Pregunta:** Si se sustituye un ingrediente, ¿el cambio afecta a ambas fórmulas de núcleos o solo a una?

**Respuesta final:** Se explicó que el cambio ocurre porque el insumo anterior se agotó completamente. La pregunta sobre el alcance quedó precisada y resuelta en R4.


**Matiz / corrección:** No atribuir a R3 una elección inequívoca que se hizo en R4.


**R04. Pregunta:** Cuando se agota el ingrediente anterior, ¿la sustitución se aplica automáticamente a las dos fórmulas de núcleos?

**Respuesta final:** **Sí**, actualizar automáticamente las dos fórmulas, cada una con la dosis de reemplazo técnicamente aprobada, y crear versiones históricas.


**Matiz / corrección:** No inventar que toda sustitución nutricional tiene una relación de dosis fija entre fabricantes o concentraciones.


**R05. Pregunta:** ¿Quién puede registrar y aprobar sustituciones: solo administrador, operador con aprobación, o ambos?

**Respuesta final:** **Operario y administrador**. Ambos pueden efectuar las sustituciones autorizadas, con trazabilidad.


**R06. Pregunta:** ¿Se debe incorporar control de lotes y fechas de vencimiento de microinsumos?

**Respuesta final:** **No**. Por ahora se descarta el control de caducidad: los insumos habitualmente se consumen mucho antes.


**Matiz / corrección:** No añadir alertas de vencimiento en esta actualización.


**R07. Pregunta:** ¿El inventario de microinsumos empieza con existencias actuales o desde cero con compras futuras?

**Respuesta final:** **Registrar stock inicial real** de cada microinsumo.


**Matiz / corrección:** Las cantidades físicas de la pizarra son estimadas por el peso variable del envase; no aplicar tara fija.


**R08. Pregunta:** ¿Se conocen los precios de compra de los 17 microinsumos almacenados?

**Respuesta final:** **Sí**, conocen los precios de compra de todos.


**R09. Pregunta:** Si cambian los precios entre compras, ¿se valora el inventario por promedio ponderado o FIFO?

**Respuesta final:** **A: costo promedio ponderado**.


**Matiz / corrección:** Guardar el costo histórico aplicado a cada consumo/producción.


### Bloque 2. Faltantes y rendimiento real (R10–R18)


**R10. Pregunta:** Si no alcanzan los microinsumos para una preparación, ¿puede registrarse pendiente o debe impedirse guardar?

**Respuesta final:** **Permitir guardar** la preparación/orden, señalando el faltante mediante una **franja de advertencia visible en toda la webapp**.


**Matiz / corrección:** No confirmar consumo ficticio ni una preparación no terminada.


**R11. Pregunta:** Una orden guardada con faltantes, ¿permanece pendiente o puede completarse con advertencia?

**Respuesta final:** **Permanece pendiente** hasta contar con insumos. Cuando lleguen compras, ofrecer una ventana/opción para asignar insumos a órdenes pendientes y continuar.


**Matiz / corrección:** Asignar/reservar ingredientes no equivale a descontarlos como consumidos.


**R12. Pregunta:** Si llegan insumos para varias producciones pendientes pero no alcanzan, ¿asignación manual o prioridad automática por antigüedad?

**Respuesta final:** **A: asignación manual** por el operador; es un escenario excepcional.


**R13. Pregunta:** ¿La suma macroinsumos + núcleo debe dar exactamente 1000 kg, o existen diferencias entre receta teórica y sacos finales?

**Respuesta final:** La receta se considera prevista para **40 sacos comerciales de 25 kg por tonelada**, pero puede rendir **39** (e incluso menos). El operador registra el resultado real.


**Matiz / corrección:** No forzar un ajuste ficticio de formulación para hacer cerrar el peso; merma y rendimiento deben tratarse aparte.


**R14. Pregunta:** Si obtienen 39 sacos completos y un sobrante incompleto, ¿se guarda, se vende o es merma?

**Respuesta final:** **Merma de producción**; el remanente incompleto se utiliza para alimentar los caballos del administrador y no entra al inventario comercial.


**R15. Pregunta:** ¿Los sacos incompletos se pesan o se estima su contenido?

**Respuesta final:** **Solo estimación**. No exigir pesado físico del sobrante.


**Matiz / corrección:** La diferencia frente al rendimiento teórico es una merma equivalente/estimada, no una medición exacta de alimento perdido.


**R16. Pregunta:** Al finalizar el lote, ¿el molino o Nutrequine cuenta/informa los sacos producidos?

**Respuesta final:** **El personal del molino** informa los sacos obtenidos.


**R17. Pregunta:** ¿Recuentan los sacos al llegar a un almacén propio?

**Respuesta final:** **No hay almacén propio adicional para el alimento terminado**: el mismo molino actúa como fábrica y almacén.


**Matiz / corrección:** Corregir cualquier flujo supuesto de traslado fábrica→almacén.


**R18. Pregunta:** ¿Quién controla las salidas de sacos para los pedidos de clientes?

**Respuesta final:** El administrador lleva **personal propio para cargar** los pedidos desde el molino. Se cuentan los sacos del pedido y se descuenta la venta, **sin inventario físico completo periódico**. El molino comunica primero los sacos terminados que deja almacenados.


### Bloque 3. Ventas pendientes, reservas y cobranzas (R19–R27)


**R19. Pregunta:** ¿Descontar el inventario cuando se registra la venta o cuando se realiza la carga/entrega física?

**Respuesta final:** **Al registrar la venta**. Para incidencias excepcionales ya existe **Ajuste de Inventario**.


**Matiz / corrección:** La reserva de pedidos insuficientes se precisó después en R22–R27.


**R20. Pregunta:** Si intentan vender 40 sacos con solo 35 disponibles, ¿bloquear la venta o guardarla pendiente?

**Respuesta final:** Se fijó primero la exigencia transversal de **advertencias inmóviles/persistentes, globales y apilables**; la decisión sobre permitir la venta se contestó expresamente en R21.


**R21. Pregunta:** Con faltante de stock, ¿la venta se bloquea o se registra pendiente?

**Respuesta final:** **B: la venta se guarda como pendiente**, con advertencia persistente; no crear inventario negativo.


**R22. Pregunta:** Al crear pedido pendiente de 40 sacos con 35 disponibles, ¿reservar los 35 o dejarlos libres?

**Respuesta final:** **Reservar los 35 disponibles** para esa venta; faltan 5 y no pueden ofrecerse los 35 a otro comprador.


**Matiz / corrección:** Mantener separados el saldo físico, el comprometido y el disponible, según el modelo del código.


**R23. Pregunta:** Al entrar un nuevo lote, ¿reservar automáticamente las unidades faltantes o asignarlas a mano?

**Respuesta final:** **A: completar la reserva automáticamente** y avisar cuando el pedido quede cubierto.


**R24. Pregunta:** Si dos ventas pendientes compiten por stock nuevo insuficiente, ¿priorizar antigüedad, entrega más cercana o decisión manual?

**Respuesta final:** **B: prioridad según la fecha prevista de entrega más próxima**.


**R25. Pregunta:** ¿Existe/agregaremos fecha prevista de entrega en el formulario de ventas?

**Respuesta final:** **Agregar un campo editable «Fecha de entrega»** con valor predeterminado igual a la **fecha de venta**. Mantenerlo simple; a igual fecha de entrega, desempatar por antigüedad del pedido.


**R26. Pregunta:** En una venta pendiente por stock, ¿se permiten pagos, adelantos, créditos y deuda como en una venta normal?

**Respuesta final:** **A: sí**. El **único tratamiento distinto** es el movimiento/reserva de stock. No alterar cobranzas.


**R27. Pregunta:** Cuando se completa la reserva de una venta, ¿quitar el estado pendiente automáticamente o pedir confirmación manual?

**Respuesta final:** **A: automáticamente**. Actualizar estado por stock, retirar advertencia y no descontar dos veces.


**Matiz / corrección:** Estar «sin faltante» no demuestra por sí solo la entrega física.


### Bloque 4. Compras, preparación y confirmación (R28–R36)


**R28. Pregunta:** Si una producción pendiente con colina debe adoptar biocolina, ¿modificarla automáticamente o pedir confirmación?

**Respuesta final:** **B: confirmación del operador** antes de cambiar la fórmula de la orden ya registrada; los núcleos terminados conservan composición y costo propios.


**R29. Pregunta:** Al registrar compras de microinsumos, ¿actualizar inventario y Gastos juntos o registrar gastos por separado?

**Respuesta final:** **A: una operación actualiza automáticamente inventario, costo promedio y gasto vinculado**, sin duplicarlo.


**R30. Pregunta:** ¿Compran microinsumos al contado, a crédito o con pagos parciales?

**Respuesta final:** **A: por ahora, tratarlos como compras al contado**. No añadir cuentas por pagar en este alcance.


**R31. Pregunta:** Si un proveedor vende varios ingredientes en la misma factura, ¿una compra con varias líneas o compras individuales?

**Respuesta final:** **A: una única compra multirrenglón**, con cantidades y precios por ingrediente y **un solo gasto** por comprobante.


**R32. Pregunta:** ¿Los microinsumos están en un único almacén o en varios?

**Respuesta final:** **A: un único almacén de microinsumos**, donde se preparan los núcleos; el molino es la ubicación separada del alimento terminado.


**R33. Pregunta:** ¿Al confirmar preparación, descontar según fórmula o introducir manualmente los 17 consumos?

**Respuesta final:** **A: descuento automático** según dosis aplicada × núcleos realmente preparados. Ajustar solo si hay una excepción.


**R34. Pregunta:** Si se planifican 20 núcleos y solo se completan 12, ¿confirmar 12 y dejar 8 pendientes, o esperar los 20?

**Respuesta final:** **A con simplificación explícita**: confirmar solo los 12 y cerrar esa preparación. Si luego desean producir los otros 8, **crear un nuevo lote**; no arrastrarlos como suborden pendiente obligatoria.


**R35. Pregunta:** ¿El molino reporta un lote completo al final o informa entregas parciales por días?

**Respuesta final:** **A: reporta la totalidad cuando termina el lote**; no incorporar recepciones parciales.


**R36. Pregunta:** Si salen menos sacos comerciales que los previstos, ¿operador registra solo cantidad real o debe escribir explicación por producto?

**Respuesta final:** **A: ingresar únicamente sacos reales de cada producto**; el sistema calcula diferencias y merma. Son habituales 39 o 38 sacos por tonelada; sobrantes incompletos para caballos también son merma.


### Bloque 5. Costos de fabricación y cobros del molino (R37–R45)


**R37. Pregunta:** ¿La merma incrementa costo unitario de sacos vendidos o figura como pérdida monetaria separada?

**Respuesta final:** **A: absorber la merma normal en el costo unitario real** de los sacos completos obtenidos.


**R38. Pregunta:** Si coexisten dos lotes de Nutrelin con costos unitarios distintos, ¿promedio ponderado o FIFO para costo de ventas?

**Respuesta final:** **A: promedio ponderado por producto**, incluso si esa coexistencia es poco frecuente.


**R39. Pregunta:** ¿El servicio de S/250/ton del molino se cobra por toneladas encargadas o según los sacos efectivamente obtenidos?

**Respuesta final:** **A: por tonelada encargada/procesada**, aunque la merma reduzca los sacos completos.


**R40. Pregunta:** ¿El molino factura macroinsumos según fórmula teórica o según cantidades y precios reales utilizados?

**Respuesta final:** **B: según cantidades/precios efectivamente cobrados**, que pueden apartarse del presupuesto teórico. Mantener modalidades ya existentes de cobro teórico y cobro real.


**R41. Pregunta:** En «Cobro real» ¿se escribe todo manual, se modifica el desglose, o se precarga lo teórico y solo se ajustan diferencias?

**Respuesta final:** **C (corrección final): Cobro real copia inicialmente las celdas de Cobro teórico; el operador corrige solo cantidades/precios diferentes.**


**Matiz / corrección:** La mención «ROBERTO» no es un tercer modo; se refiere informalmente al cobro real del molino. La respuesta provisional B fue corregida expresamente por C.


**R42. Pregunta:** ¿Calcular costo de núcleo automáticamente desde microinsumos y costo promedio, o ingresarlo manualmente?

**Respuesta final:** **A: automático, nativo, preciso e inmediato**, considerando la formulación efectivamente utilizada.


**R43. Pregunta:** ¿Generar hoja/archivo PDF de dosificación por lote o mostrar simplemente el consumo calculado?

**Respuesta final:** **No hace falta hoja ni PDF**, porque dosifican físicamente ingrediente por ingrediente; el total utilizado se descuenta del inventario.


**Matiz / corrección:** No transformar la balanza en una secuencia de clics.


**R44. Pregunta:** ¿Alertas por mínimos fijos, por necesidad de orden concreta, o ambas?

**Respuesta final:** **C: ambas**. El umbral preventivo debe basarse en lo necesario para un lote habitual de **20 núcleos**; además advertir faltantes específicos de órdenes.


**R45. Pregunta:** Para el cálculo preventivo de 20 núcleos, ¿mezcla estándar, promedio histórico o máximo por ingrediente entre ambas fórmulas?

**Respuesta final:** **C: máximo conservador por ingrediente**: 20 × la mayor dosis de ese insumo entre ambas fórmulas activas.


**Matiz / corrección:** No exige suponer cuántos rosados versus amarillos/verdes contendrá el lote futuro.


### Bloque 6. Rectificaciones, alertas e históricos (R46–R54)


**R46. Pregunta:** Si se confirmó una preparación de 20 pero realmente fueron 18, ¿editar y recalcular todo o exigir ajuste separado?

**Respuesta final:** **A: corrección inteligente**; recalcular consumo, devolver sobrantes al stock, actualizar costos afectados y auditar el cambio.


**R47. Pregunta:** Si el lote comercial ya se cerró o se vendieron sacos, ¿recalcular destructivamente todo o rectificar conservando historia?

**Respuesta final:** **B: rectificación auditada** que preserve movimientos y costos históricos de transacciones cerradas; corrección ordinaria solo mientras está abierto.


**R48. Pregunta:** ¿Solo administrador rectifica producción cerrada o también el operario?

**Respuesta final:** **B: tanto el operario como el administrador**, con auditoría y protección de la historia.


**R49. Pregunta:** Si una compra se registró 25 kg pero fueron 20 kg, ¿editar con recálculo auditable o ajustes manuales separados?

**Respuesta final:** **A: editar compra**, actualizar movimientos y gasto vinculado, preservar costos ya cerrados y evitar saldos imposibles.


**R50. Pregunta:** Si la compra incluye transporte, ¿gasto independiente o repartir el flete en costo de ingredientes?

**Respuesta final:** **A: gasto logístico independiente**; no incluirlo automáticamente en promedio ponderado de microinsumos.


**R51. Pregunta:** Si ocho microinsumos están bajo mínimo, ¿ocho franjas o una sola advertencia agrupada?

**Respuesta final:** **A: una única franja minimalista** con conteo y detalle desplegable. Diferentes tipos de incidencia sí pueden apilarse.


**R52. Pregunta:** ¿Conservar colina y biocolina como insumos diferentes o reemplazar una ficha con el nuevo nombre?

**Respuesta final:** **A: registros de catálogo independientes**, con precios, compras, consumos y existencias propias. Fórmulas futuras usan el sustituto activo.


**R53. Pregunta:** ¿Las producciones previas quedan intactas, o se pueden reconstruir compras y consumos anteriores?

**Respuesta final:** **B corregida en alcance**: ingresar **compras/gastos históricos que todavía no estén registrados** y establecer el **stock físico actual** de microinsumos (suficiente para varios lotes) como inventario inicial. **No reconstruir por ahora el consumo del lote pasado** ni alterar producciones antiguas.


**Matiz / corrección:** La respuesta inicial fue A y se cambió expresamente. CUIDADO: la compra histórica no puede sumar su cantidad original otra vez al stock actual; tratarla como dato económico previo a fecha de corte.


**R54. Pregunta:** ¿Registrar los tres productos fabricados en una misma jornada como una orden única o como tres órdenes?

**Respuesta final:** **A: una sola orden de producción** con Potripregnant, Nutrelin y Hi Performance, aunque manteniendo cantidades, fórmulas, consumos, costos y merma diferenciados por producto.


---

## II. Contexto de campo confirmado antes de las 54 preguntas

### II.1 Productos, dos tipos de fórmulas y cantidades

- **Tres alimentos comerciales principales**: **Potripregnant (rosado)**, **Nutrelin (amarillo)** y **Hi Performance (verde)**; los sacos de alimentos comerciales son de **25 kg**. El proyecto también puede contener otros productos (por ejemplo, **CascoPlus+**); no eliminarlos ni forzar todos los inventarios a «sacos de 25 kg» si su unidad es distinta.
- Ya existen **cuatro fórmulas de macroinsumos**. Las dosis de macros cambian ligeramente (p. ej., reducir 10 kg de un componente y distribuirlos entre otros para mantener el objetivo de receta). El sistema **ya versiona** automáticamente las fórmulas: una queda **activa**, las anteriores quedan como **históricas**. **No reescribir esta lógica**. Mejora solicitada: en la vista principal, mostrar **solo activas** y abrir las antiguas desde una sección de historial.
- Se agregan **dos fórmulas reales de núcleos de microinsumos**: una exclusiva de Potripregnant y una **compartida por Nutrelin y Hi Performance**. Se emplean **17 microinsumos**: **14** con igual dosis entre ambas recetas, **3** con dosis distinta. **No son cuatro ingredientes distintos**: esa fue una cifra inicial corregida a tres.
- La pizarra de trabajo consigna dosis **en kg por núcleo físico**; hay ingredientes de centenares de gramos e incluso de cerca de 100 gramos. Un núcleo pequeño representa la mezcla de microinsumos necesaria para **una tonelada** de alimento, y el peso total del saquito puede variar por formulación. No imponer un peso fijo a cada núcleo.
- Los ingredientes se compran **separadamente** a distintos proveedores y en presentaciones como **25 kg**, otras de **10 kg, 5 kg** o menores. No vienen premezclados. El nombre comercial/concentración/pureza importa: colina convencional y biocolina **no son el mismo registro de inventario**. La dosis de sustitución debe estar aprobada.

### II.2 Preparación real y molino

- La preparación suele realizarse en una jornada mensual en función de la **previsión de ventas**, por ejemplo **20–22 núcleos** repartidos entre productos. Se abren tantos saquitos como núcleos, y se añade a **cada saquito** la dosis de un microinsumo usando la balanza con **tara**: se retira por diferencia del saco del proveedor. Repiten ingrediente por ingrediente y saquito por saquito. **No** mezclan todos los microinsumos en una masa grande para repartir después.
- Los núcleos ya dosificados se envían **sin premezclado** al **molino**, donde se combinan con los macros. No se lleva **stock permanente del núcleo intermedio**; se prepara contra orden y se envía para su fabricación. La terminación comercial puede tardar días, según agenda del molino.
- **El molino suministra macroinsumos**, fabrica, embolsa y **almacena** el producto terminado; no hay transferencia obligatoria de sacos a un almacén de Nutrequine. Carga y retirada de pedidos: el administrador lleva personal propio. El cliente puede recoger o Nutrequine puede trasladar sin cobrarle transporte; gastos de camión/carreta/logística ya se contemplan en **Gastos**, no crear nuevos cargos automáticos de venta.
- El personal del molino **reporta una sola vez al completar el lote** cuánto producto comercial quedó, por producto. No se obliga a conteos recurrentes del stock físico completo. El saldo comercial deriva de entradas reportadas, ventas registradas y ajustes excepcionales.
- El **servicio del molino cuesta S/250 por tonelada encargada/procesada**, aunque el rendimiento en sacos sea menor al teórico. En el módulo de producción existen **Cobro teórico** y **Cobro real**; el segundo se inicializa con valores del primero y después se corrigen manualmente las diferencias. La palabra «ROBERTO» mencionada en la conversación NO es una tercera modalidad.

### II.3 Merma, costos, registro histórico y ventas

- Se aspira a **40 sacos × 25 kg = 1000 kg/tonelada**, pero en la práctica pueden salir **39 o 38 sacos completos** por tonelada. El molino informa los sacos completos. Los sobrantes que no llenan un saco pueden ser alimento para caballos del administrador, **no se venden** y se clasifican como **merma**. Su peso se **estima**, no se pesa normalmente: por tanto, la diferencia teórica expresada en kilos no es un pesaje real de pérdidas.
- **Todo costo aplicable a fabricar el producto** (incluido el servicio y los ingredientes) se distribuye entre los sacos **completos y comercializables realmente obtenidos** de ese producto/lote. Si excepcionalmente coexisten lotes de un mismo producto con costos distintos, usar **promedio ponderado**.
- Venta ordinaria: descuenta la disponibilidad comercial al **registrarse**. Venta sin stock suficiente: registrar **pendiente**, reservar lo que exista y reponer lo faltante automáticamente en el orden de fecha de entrega prevista, sin alterar pagos/cobranzas ni permitir disponibilidad negativa. **Fecha de entrega** es editable y se precarga con fecha de venta; empates por registro anterior. Mantener el **Ajuste de Inventario** existente para incidencias excepcionales.
- No se acostumbra vender en «entregas parciales». No añadir pasos de confirmación obligatoria del camión en el flujo común. Lo que cambia de estado automáticamente es la **suficiencia de stock**, no la certificación de entrega física.
- **Stock inicial de micros**: actualmente queda producto suficiente para alrededor de cinco lotes. Se conocen precios anteriores y pueden cargarse **gastos/compras históricos** que faltan. El **saldo inicial neto** procede de lo que hay físicamente al momento de comenzar; **no reconstruir necesariamente la fabricación pasada**. La tara de los envases es variable y el pesaje inicial puede ser aproximado; evitar corrección fija de 0,200 kg a todos los envases.

## III. Especificación operativa resultante

### III.1 Modelo mínimo de entidades (conceptual; no imponer nombres de tablas antes de inspeccionar código)

| Concepto | Datos mínimos y comportamiento |
|---|---|
| Catálogo de microinsumos | Identidad propia, unidad kg, presentación comercial (cantidad por envase), proveedor y precio por compra, posible sustituto aprobado; no fusionar colina/biocolina. |
| Saldo inicial | Fecha de corte, cantidad real/estimada neta, costo inicial conocido, usuario registrador. |
| Compras | Cabecera + múltiples renglones, proveedor/comprobante, cantidad y costo por artículo; una transacción y **un solo gasto** relacionado, al contado. |
| Control de costos | Promedio ponderado móvil por microinsumo; costos históricos de producción no se reescriben retroactivamente. |
| Fórmulas de núcleos | Dos fórmulas activas, versionado histórico, dosis por insumo kg/núcleo, reemplazo de ingredientes aprobado; otras versiones solo en historial. |
| Orden de preparación/producción | Una orden admite tres productos; núcleos planificados, confirmados y fórmula específica por grupo; estados abierto/pendiente/cerrado o los equivalentes comprobados en el código. |
| Consumo de micros | Formula exacta aplicada × cantidad realmente preparada; salida por confirmación, no por planificación. Recalcular sin duplicar y permitir rectificación auditada. |
| Producción de molino | Datos de macros, «Cobro teórico»/«Cobro real» tal como están, S/250 por t encargada, término completo de lote y entrada real de sacos por producto. |
| Merma | Diferencia teórica frente a sacos comerciales reales; estimación, sin requerir peso ni explicación manual. Sobrantes incompletos, no comerciales. |
| Inventario comercial | Ubicación física molino; existencias, reservas, disponible, costo promedio por producto para stock coexistente. |
| Venta pendiente | Conserva íntegros pagos y saldo por cobrar; reserva unidades presentes y futuras, prioridad por fecha de entrega prevista. |
| Alertas | Franjas globales persistentes y apilables por tipo; agrupadas dentro del mismo problema; navegación al registro, desaparición al resolver. |
| Auditoría | Autor de sustituciones/rectificaciones, antes y después, fechas y movimientos compensatorios. Operario y administrador habilitados para las correcciones acordadas. |

### III.2 Invariantes y casos que Codex debe probar

1. **No doble conteo inicial**: compras de fechas anteriores al corte no suman al saldo físico declarado; gastos históricos ya existentes no se duplican.
2. **No doble salida por ingrediente**: guardar pendiente ≠ consumir; comprar ≠ consumir; confirmar núcleos = registrar **una sola vez** su consumo, según versión concreta de fórmula y núcleos reales.
3. **Cambiar colina por biocolina**: registrar consumo del anterior y del siguiente, crear versiones futuras de **ambas** fórmulas; un pedido ya pendiente pide consentimiento de cambio; no sobrescribir la parte ya realizada.
4. **No reservas negativas**: para stock físico 35 y pedido 40, reservar 35, pendiente 5, disponible 0; compra/producción repone a la prioridad por fecha, sin reservar más que el stock nuevo ni vender dos veces.
5. **Venta normal en lo financiero**: venta pendiente acepta pagos y crédito; regularizar stock automáticamente **no** registra ingresos nuevos, cobra ni duplica salidas.
6. **Costos inmóviles una vez cerrados**: correcciones sobre orden abierta recalculan; rectificación sobre orden cerrada añade trazabilidad/ajustes sin reescribir costos históricos de transacciones cerradas.
7. **Costo real / rendimiento**: separar costo de cada producto en orden conjunta y repartirlo solo sobre sus sacos completos. Para 20 toneladas de encargo, cobro de servicio = S/5,000 aunque falten sacos.
8. **Stock comercial**: sumar solo los sacos completos informados al cierre **total** del lote; no contabilizar sobrantes incompletos como unidades comerciales; la merma en kg se identifica como **estimada/equivalente**, no como pesaje real.
9. **Umbral preventivo**: para cada ingrediente ACTIVO, 20 × máximo(kg/núcleo en fórmula 1, kg/núcleo en fórmula 2). Si se sustituye por otro, no vigilar como activo el anterior agotado; las alertas de stock requerido por orden usan dosis efectivas de esa orden.
10. **Compras multiartículo**: editar o corregir una línea no duplica el gasto ni vuelve a aplicar cantidades; costo medio y stock consistentes, protegido contra inventario negativo.
11. **Permisos reales**: operador y administrador pueden corregir y sustituir según reglas expresadas, sin eludir autenticación/auditoría; validar backend, no solo habilitar botones.
12. **Historial de macros**: una nueva versión mantiene un solo registro activo y versiones antiguas disponibles aparte, sin alterar producciones pasadas.
13. **Núcleos planificados vs preparados**: plan 20 / realizados 12 → descuenta exactamente 12, cierra esa orden; los otros 8 solo se hacen si se crea otra orden independiente.
14. **Advertencias**: la misma causa aparece una vez, persiste tras navegación/recarga, se agrupa por categoría y desaparece por resolución; varias categorías se apilan sin superponerse.

### III.3 Funciones deliberadamente descartadas o aplazadas

- No gestionar stock comercial persistente de **núcleos preparados** como producto intermedio.
- No PDF/hoja imprimible de dosificación; no pedir 17 entradas manuales por cada núcleo.
- No control de fechas de vencimiento de microinsumos.
- No módulo extra de transportistas, rutas, entregas parciales ni recuento físico obligatorio del inventario comercial del molino.
- No compras de microinsumos a crédito, cuentas por pagar ni pagos parciales a proveedores en esta iteración.
- No repartir fletes de compras en el costo de adquisición de cada microinsumo: gasto independiente.
- No regularizar retrospectivamente de forma forzada el consumo del último lote anterior a la adopción del sistema.
- No rehacer el mecanismo existente de «Cobro teórico / Cobro real» ni de versionado de macros: preservar lo que funciona.
- No rediseño de interfaz salvo historial de fórmulas, nueva fecha de entrega, advertencias y pantallas/campos estrictamente necesarios para operaciones nuevas.

## IV. Criterios para comenzar a programar

**Paso 1, lectura del ZIP**: cotejar arquitectura, esquema SQLite, migraciones, flujo de producción, versiones de fórmulas, costo/consumo, roles, API y pruebas. Separar lo que el código ya resuelve de lo que falta. Confirmar qué rama corresponde a la entrega vigente; existen cambios y PR no necesariamente fusionados.

**Paso 2, diseño de invariantes antes de interfaz**: entradas/salidas/reservas, fechas de corte, valoración y transacciones atómicas. Debe ser posible reintentar comandos sin duplicar movimientos ni gastos. Manejar errores sin degradar la consistencia.

**Paso 3, ejecución incremental local**: tareas y PR por módulo, pruebas automatizadas de dominio, API y E2E, respaldo y prueba de migración en **copia de datos**. No desplegar ni tocar producción empresarial sin autorización. Entregar código probado para el encargado de integración.

**No inventar dosis, precios, identidades exactas de los 17 ingredientes ni equivalencias biológicas.** Transcribir las recetas completas y verificar sus valores mediante documentación y aprobación técnica antes de habilitar fabricación real.

## V. Notas de interpretación y decisiones corregidas

- **R01**: la respuesta fue descriptiva, no selección literal de A/B; lo exigido es **registro de consumos por variante y capacidad de una orden conjunta** (R54).
- **R03**: no quedó inequívoca la respuesta sobre las dos fórmulas hasta la **R04**.
- **R20**: el usuario contestó especificando el **sistema de alertas**; la opción de venta pendiente se fijó en **R21**.
- **R34**: la frase intermedia «mantener los 8 pendientes» de la opción A se **corrigió**: en la decisión final, se hace **un nuevo lote** para los restantes.
- **R41**: respuesta preliminar B **sustituida por C**: Cobro real **precarga** desde el teórico y solo se corrigen las diferencias.
- **R53**: inicialmente A (sin reconstrucción); finalmente el usuario dijo B, pero **definió expresamente reconstrucción parcial**: registrar gastos/compras anteriores y stock actual, **sin reconstruir el consumo pasado**. Implementar el alcance concreto en vez de la etiqueta de opción.
- **R54**: confirmó **orden única** multicomponente. Verificar la estructura actual y adaptar sin romper operaciones existentes.

**Criterio rector: mínima fricción operativa, contabilidad consistente, trazabilidad real y máxima reutilización de lo ya implementado.**
