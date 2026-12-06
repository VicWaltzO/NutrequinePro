# NUTREQUINEPRO — ESPECIFICACIÓN MAESTRA DE ACTUALIZACIONES UX, VENTAS, INVENTARIO Y LOGÍSTICA

**Versión del documento:** 1.1  
**Fecha:** 24 de octubre de 2026  
**Proyecto:** NutrequinePro  
**Naturaleza:** Backlog funcional y criterios de aceptación para implementación con Codex  
**Estado:** Especificación; **no implica que los cambios estén implementados**  
**Alcance:** Toda la aplicación web en lo referente a ordenamiento de tablas y listas desplegables; las demás tareas conservan su alcance por módulo. Solo código y pruebas locales. Despliegue, servidor público, dominios, CI/CD en producción e integración con infraestructura externa quedan fuera de esta solicitud.

> **Propósito.** Consolidar las mejoras solicitadas a partir de las capturas de la aplicación y de las notas operativas previas. El objetivo no es rediseñar indiscriminadamente NutrequinePro, sino corregir comportamientos erróneos, fortalecer la lógica de reservas y entrega y pulir una interfaz sobria. **La integridad contable, comercial e histórica prevalece sobre la comodidad visual.**

---

## 1. Sistema de prioridades

| Nivel | Criterio | Política de implementación |
|---|---|---|
| **P0 — Corrección obligatoria** | Error reproducible, riesgo de estado inconsistente, sobreventa o reservas mal contabilizadas. | Corregir antes de considerar estable el flujo afectado. Añadir pruebas de regresión. |
| **P1 — Alta** | Regla operativa nueva, prevención de errores de usuario o flujo indispensable para una venta pendiente fiable. | Implementar después de asegurar las invariantes P0 o dentro del mismo conjunto coherente de cambios. |
| **P2 — Media** | Mejora importante de administración, navegación o selección. | Agrupar en cambios acotados, sin bloquear las reparaciones críticas. |
| **P3 — Baja** | Pulido visual o simplificación que no altera reglas del negocio. | Dejar para el cierre de UX, con pruebas ligeras de accesibilidad. |

**Convenciones de estado:** `Pendiente` hasta comprobar código, pruebas y funcionamiento local. Los ejemplos textuales son propuestas de microcopy, no cadenas obligatorias si el proyecto usa otro sistema de internacionalización.

## 2. Inventario general de tareas

| ID | Categoría | Tarea | Prioridad | Estado |
|---|---|---|---|---|
| **VENTA-01** | Corrección funcional | Al pulsar repetidamente una tarjeta, aumentar cantidad sin duplicar la línea del producto. | **P0** | Pendiente |
| **VENTA-02** | Corrección funcional | Permitir retirar el último producto y dejar la venta temporalmente vacía. | **P0** | Pendiente |
| **LOG-03** | Integridad operativa | Gestión transaccional de ventas pendientes, reservas y reposición desde producción/ingreso directo. | **P0** | Pendiente |
| **UX-02** | Prevención de duplicados | Alerta notoria de clientes con nombres iguales o semejantes. | **P1** | Pendiente |
| **UX-03** | Relación cliente-sede | Advertir y ofrecer vincular sede no asociada en una venta. | **P1** | Pendiente |
| **LOG-01** | Logística | Añadir «Fecha de entrega» junto a «Fecha de venta», con copia inicial editable. | **P1** | Pendiente |
| **LOG-02** | Logística / UX | Simplificar la sección emergente para que trate exclusivamente la entrega. | **P1** | Pendiente |
| **ALERTA-01** | Avisos globales | Aviso persistente y agrupado de sacos pendientes de producir; distinguir otros ingresos directos. | **P1** | Pendiente |
| **UX-06** | Organización / catálogo | Mover gestión de productos de Configuración a Inventario y permitir altas/edición. | **P2** | Pendiente |
| **UX-01** | **Global: todas las tablas** | Ordenamiento ascendente/descendente según el tipo real de dato de cada columna ordenable. | **P2** | Pendiente |
| **UX-07** | **Global: todos los desplegables nominales** | Orden alfabético automático A–Z por etiqueta visible en toda la webapp. | **P2** | Pendiente |
| **REPORTE-01** | Exportación | Elegir mes/año del balance con selector; no exigir escritura manual. | **P2** | Pendiente |
| **UX-04** | Tabla Clientes | Sustituir «Eliminar» por icono de papelera rojo minimalista. | **P3** | Pendiente |
| **UX-05** | Producción de núcleos | Dejar solo la casilla en columna «Descuento S/». | **P3** | Pendiente |
| **UX-08** | Formulario Ventas | Cambiar «+ Crear cliente» por «+ Nuevo», con enmarcado sutil. | **P3** | Pendiente |

**Total:** 15 tareas consolidadas, agrupadas por naturaleza y con prioridad explícita. **UX-01 y UX-07 son requisitos transversales de toda la aplicación, no mejoras exclusivas de Clientes o Ventas.**

---

# BLOQUE A. CORRECCIONES FUNCIONALES DE VENTAS

## VENTA-01 — Una sola línea de venta por producto/presentación compatible [P0]

### A.1. Problema observado

En **Ventas → Nueva venta → Productos**, las tarjetas superiores (por ejemplo Potripregnant, Hi-Performance, Nutrelin Adulto y CascoPlus+) agregan el producto a la venta. Actualmente, pulsar varias veces la misma tarjeta genera varias secciones casi idénticas de especificaciones. Esto provoca una interfaz extensa, confusión de importes y riesgo de duplicación accidental.

### A.2. Comportamiento solicitado

1. Primera pulsación sobre una tarjeta no seleccionada: **agregar una única línea** del producto, con cantidad inicial de **1 unidad de venta**.
2. Cada pulsación adicional sobre **la misma tarjeta**: **incrementar en 1 la cantidad de la línea existente**, sin crear otra tarjeta/formulario de detalle.
3. Si se selecciona otro producto, crear su propia línea, una sola vez.
4. Sincronizar contador de la tarjeta, campo de cantidad, subtotal, total de la venta y requerimiento de stock.
5. Al editar manualmente la cantidad, actualizar la misma línea y sus cálculos; posteriores pulsaciones deben partir de esa cantidad actual.
6. En productos por saco, `+1` equivale a **un saco**; en CascoPlus+, `+1` equivale a **un frasco**. Nunca tratar indiscriminadamente un frasco como un saco o como un kilogramo.

**Ejemplo esperado:** pulsar Potripregnant tres veces produce **una fila**, `3 sacos × S/ 73,00 = S/ 219,00` si no hay descuentos y el precio vigente es ese. Pulsar CascoPlus+ dos veces produce **una fila**, `2 frascos × S/ 99,00 = S/ 198,00` en iguales condiciones.

### A.3. Consideraciones de dominio

- Clave de unicidad visual propuesta: `producto + presentación vendible compatible`. No fusionar silenciosamente líneas que impliquen distintas presentaciones, distinta composición de peso por unidad o precios manuales incompatibles; resolver según las reglas reales del sistema.
- **No sobrescribir** un precio o peso unitario que el operador ya modificó al incrementar la cantidad de una línea existente.
- Si los campos de peso por saco admiten variaciones, conservar el peso unitario vigente de la línea; cualquier incompatibilidad debe hacerse explícita, no sumar sacos con pesos diferentes como si fueran idénticos.
- Asegurar que el evento de clic no se procese dos veces por bubbling, doble `onClick` o acciones asíncronas superpuestas.
- El backend debe validar y consolidar/impedir duplicados accidentales, sin depender exclusivamente del frontend.

### A.4. Criterios de aceptación

- [ ] Cinco clics consecutivos en la misma tarjeta dejan **una línea** con cantidad `5`.
- [ ] El contador de la tarjeta coincide con las unidades del formulario.
- [ ] Tres productos distintos generan tres líneas, no más.
- [ ] Suma, descuentos y subtotales se recalculan correctamente.
- [ ] CascoPlus+ usa frascos y mantiene **2,2 kg por frasco** como presentación fija.
- [ ] No se altera el precio previamente editado por el operador al pulsar `+`.
- [ ] Al reabrir una venta editable, las cantidades siguen consolidadas correctamente.

## VENTA-02 — Se puede eliminar el único producto de una venta [P0]

### A.5. Problema observado

Cuando el operador selecciona un producto por error y queda una sola línea, la interfaz impide eliminarlo. Solo aparece la posibilidad de retirarlo después de agregar un segundo producto. Esto obliga a realizar una acción absurda para deshacer otra.

### A.6. Comportamiento solicitado

- El icono de papelera/eliminar de cada línea debe funcionar **también cuando la venta contiene exactamente una línea**.
- Al retirar la última línea, mostrar estado vacío: **«Aún no hay productos agregados»** y mantener disponibles las tarjetas de productos.
- Recalcular total y subtotal a `S/ 0,00`; limpiar avisos de insuficiencia que dependían exclusivamente de la línea retirada.
- **Diferenciar el formulario vacío de una venta válida:** se puede editar el formulario vacío, pero **no confirmar/registrar** una venta sin productos.
- En una venta ya registrada, aplicar reglas de modificación/anulación y auditoría existentes: no permitir que un clic de interfaz borre efectos contables o movimientos históricos de manera silenciosa.

### A.7. Criterios de aceptación

- [ ] Agregar un producto y eliminarlo inmediatamente deja cero líneas, sin errores.
- [ ] La venta vacía puede volver a recibir productos.
- [ ] El total queda en cero y el botón Guardar/Registrar rechaza una venta sin líneas con explicación clara.
- [ ] Las alertas de stock/reserva se recalculan al eliminar una línea.
- [ ] Si existían descuentos, se restaura un estado coherente sin valores `NaN` o negativos indebidos.

---

# BLOQUE B. LOGÍSTICA, INVENTARIO COMPROMETIDO Y PRODUCCIÓN

## LOG-01 — Fecha de entrega vinculada, pero independiente, de la fecha de venta [P1]

### B.1. Ubicación

En **Ventas → Nueva venta**, colocar el campo **«Fecha de entrega»** junto al campo **«Fecha de venta»** (misma fila en escritorio cuando haya espacio; apilados en móvil).

### B.2. Reglas

1. Al crear una venta, la **fecha de entrega comienza con el mismo valor de la fecha de venta**.
2. La fecha de entrega es **editable** y debe guardarse por separado.
3. Si el operador cambia la fecha de venta **antes de haber modificado manualmente** la de entrega, sincronizar ambas; una vez que el operador personalice la fecha de entrega, **no sobrescribirla** con cambios posteriores de la fecha de venta.
4. Al editar una venta registrada, precargar ambas fechas reales, sin volver a reemplazar la de entrega con la de venta.
5. La fecha de entrega guía la **prioridad de cobertura de reservas pendientes**, no la fecha en que se recibió el dinero.
6. Si se modifica una fecha de entrega de venta pendiente, recalcular su orden de prioridad bajo las invariantes de reservas; no reasignar arbitrariamente mercancía de ventas ya entregadas.
7. Validar fecha en servidor. No imponer silenciosamente la regla «fecha de entrega ≥ fecha de venta» si el negocio admite regularizaciones históricas: mostrar una advertencia y exigir tratamiento explícito si el caso es anómalo.

### B.3. Pruebas

- [ ] Venta nueva: ambas fechas iguales.
- [ ] Editar entrega: se conserva el nuevo valor.
- [ ] Cambiar fecha de venta no pisa fecha de entrega ya personalizada.
- [ ] Guardar y reabrir: ambas fechas correctas.
- [ ] Fechas iguales entre ventas pendientes: desempate determinista de prioridad.

## LOG-02 — Simplificación del bloque emergente «Entrega» [P1]

### B.4. Interpretación funcional solicitada

La sección emergente que hoy mezcla **Entrega**, selector **«Venta futura · pendiente»**, mensaje de stock insuficiente y asociación opcional a un lote se debe **reorganizar para que el apartado visible «Entrega» trate exclusivamente la entrega**. La gestión de stock insuficiente no puede depender de que alguien elija manualmente un estado para maquillar la falta de existencias.

**Diseño de flujo propuesto:**

- **Cabecera de la venta:** «Fecha de venta» y «Fecha de entrega».
- **Líneas de venta:** productos, cantidades, importes y disponibilidad.
- **Bloque Entrega:** información y acciones propiamente logísticas que ya estén soportadas por el dominio (por ejemplo, condición o estado de entrega, si procede). Evitar textos redundantes.
- **Avisos de inventario:** cerca del resumen de venta y en la franja global, no enterrados dentro de un selector.
- **Relación con lote:** conservarla si aún es necesaria para el negocio, pero ubicarla donde corresponda según la arquitectura; **no borrar su lógica por una limpieza visual**.

**Regla decisiva:** la condición **«pendiente por stock»** se calcula automáticamente de acuerdo con disponibilidad y reservas. No confundir **«lista por stock»** con **«entregada físicamente»**.

### B.5. Criterios de aceptación

- [ ] No se exige seleccionar «Venta futura» para registrar un pedido válido sin stock.
- [ ] El operador ve con claridad si la venta está pendiente por stock, lista por stock o entregada (esta última solo cuando exista evidencia/acción de entrega).
- [ ] La ventana queda más compacta sin ocultar información operativa necesaria.
- [ ] Los vínculos a lote existentes y ventas históricas siguen funcionando.
- [ ] Al faltar existencias, la venta no se registra como entregada por defecto.

## LOG-03 — Reservas automáticas, pedidos pendientes y abastecimiento [P0]

### B.6. Invariantes de negocio que deben mantenerse

**No vender dos veces una misma existencia. No permitir inventario negativo. No transformar la falta de stock en una venta aparentemente atendida.**

1. Al registrar una venta, calcular disponibilidad por producto y unidad real de inventario.
2. **Reservar automáticamente** las unidades disponibles aplicables a la venta. Si la cantidad requerida excede la disponibilidad reservable, dejar el saldo **pendiente**.
3. Una venta puede tener simultáneamente **unidades reservadas** y **unidades pendientes** del mismo producto.
4. Un pedido pendiente **puede registrar pagos parciales o completos** según las reglas de cobros existentes; la condición de pago no altera su estado de disponibilidad.
5. Al ingresar producción terminada (únicamente sacos completos confirmados) o registrar el ingreso directo de un producto como CascoPlus+, **completar primero las reservas pendientes** conforme al orden de entrega.
6. **Prioridad:** menor `fecha_entrega` (más próxima) primero. Desempate: momento de registro y, finalmente, identificador estable.
7. Cuando **todas las líneas de una venta** tienen sus unidades cubiertas/reservadas, cambiar automáticamente a **«lista por stock»**. **No marcar «entregada» automáticamente.**
8. Descontar/mover existencias siguiendo la semántica real ya implementada (stock físico, comprometido y movimientos): no duplicar descuentos ni volver a reservar unidades ya asignadas.
9. Los productos que entran **directamente a inventario** (por ejemplo, CascoPlus+ en frascos) **no se suman a la cola de producción de núcleos o sacos**. Su pendiente se satisface con ingreso directo o abastecimiento específico.
10. Las existencias comprometidas y las físicamente disponibles deben mostrarse con etiquetas inequívocas; no contabilizar dos veces las unidades reservadas.
11. La operación debe ser **atómica/transaccional** al registrar ventas, entradas, cancelaciones y ajustes para impedir condiciones de carrera.
12. Anular una venta o reducir cantidades debe liberar reservas y volver a distribuirlas conforme a la misma política sin alterar el historial de entregas confirmadas.

### B.7. Modelo conceptual mínimo (ajustar a la arquitectura real)

Para cada producto en una línea de venta se deben poder determinar, aunque los nombres de campos difieran:

- `cantidad_solicitada`
- `cantidad_reservada`
- `cantidad_pendiente = max(0, solicitada - reservada)`
- `unidad` (saco, frasco u otra presentación compatible)
- `fecha_entrega` de la venta
- `estado_disponibilidad` calculado
- `estado_entrega` distinto de disponibilidad, cuando la aplicación lo maneje

**No crear columnas duplicadas por comodidad**: primero comprobar si estas cantidades pueden derivarse con fiabilidad del sistema de movimientos y reservas existente. Si se requiere migración, debe ser idempotente y conservar datos históricos.

### B.8. Ejemplo de asignación determinista

- Stock reservable de Potripregnant: **3 sacos**.
- Venta A: requiere **5 sacos**, fecha de entrega **26/10**.
- Venta B: requiere **4 sacos**, fecha de entrega **29/10**.
- Según la política de reserva al momento del registro, cada operación mantiene sus unidades ya reservadas; el ingreso nuevo **no despoja retroactivamente reservas firmes** para favorecer ventas posteriores.
- Cuando entran **6 sacos adicionales**, se asignan a necesidades pendientes por fecha de entrega más próxima: primero se completa A y el remanente va a B, respetando reservas preexistentes.
- El detalle de cualquier redistribución excepcional debe auditarse.

### B.9. Situaciones de prueba obligatorias

- [ ] Venta con stock suficiente: reserva íntegra, sin pendiente ni stock negativo.
- [ ] Venta parcialmente cubierta: reserva lo disponible y reporta faltante exacto.
- [ ] Venta sin stock: 0 reservados, faltante total, se permite registrar como pendiente.
- [ ] Dos ventas pendientes y una entrada: prioridad por fecha de entrega; desempate estable.
- [ ] Producción confirmada de sacos: completa reservas solo cuando corresponde y sin añadir sobrantes de producción incompleta.
- [ ] Entrada directa de CascoPlus+: satisface frascos pendientes y no aparece como sacos por fabricar.
- [ ] Cancelación o disminución de cantidad: libera reserva, ajusta cola y preserva auditoría.
- [ ] Dos operadores concurren por el último saco: jamás se comprometen dos veces las mismas unidades.
- [ ] Cobro parcial de pedido pendiente no lo marca listo ni entregado.
- [ ] Reabrir o editar venta: no genera movimientos ni reservas duplicados.
- [ ] Las ventas históricas no son recalculadas retrospectivamente sin una migración explícita y autorizada.

## ALERTA-01 — Franja global y agrupada para faltantes por producir [P1]

### B.10. Necesidad

Cuando existan ventas registradas con stock insuficiente, la parte superior de la aplicación debe mostrar un **aviso global visible y persistente**. No basta con una advertencia local que desaparece al cerrar la ventana de venta.

### B.11. Contenido recomendado

**Ejemplo:** `⚠ 3 pedidos pendientes · Faltan producir al menos 12 sacos`.

Al expandir el detalle:

| Producto | Unidad | Pendiente neto | Naturaleza |
|---|---|---:|---|
| Potripregnant | sacos | 5 | Producir |
| Nutrelin Adulto | sacos | 7 | Producir |
| CascoPlus+ | frascos | 2 | Abastecer / ingreso directo |

**Regla:** la cifra **12 sacos** representa únicamente el faltante neto de productos fabricables en sacos, **no** la suma de sacos y frascos, ni el total pedido sin descontar reservas. Los **2 frascos** se muestran aparte como pendiente de abastecimiento.

**Distinguir dos magnitudes:**

- **Pedidos pendientes:** número de ventas con al menos una línea aún sin cubrir.
- **Unidades pendientes de producir:** suma de faltantes netos de líneas fabricables expresadas en sacos. Desglosar por producto; no producir un agregado ciego cuando existan unidades heterogéneas.

### B.12. Diseño y actualización

- Franja compacta, minimalista, coherente con el tema visual existente; color de advertencia mesurado.
- Agrupar en un solo aviso en vez de apilar uno por cada venta o producto.
- Desplegable con productos, unidades, faltantes y enlaces a vistas relevantes.
- Mantener persistencia entre navegación y recargas; recalcular tras ventas, ingresos, cancelaciones, cambios de entrega y reservas.
- Evitar mostrar alertas antiguas después de completarse las reservas.
- Conservar la lógica general de alertas agrupadas ya prevista para microinsumos, **sin mezclar** alertas de microinsumos con pendientes de venta como si fueran el mismo problema.
- No usar solo color para expresar gravedad; texto y accesibilidad obligatorios.

### B.13. Criterios de aceptación

- [ ] Una venta pendiente de 7 sacos muestra 7, no 14 ni 0.
- [ ] Dos ventas de un mismo producto suman únicamente faltantes netos no reservados.
- [ ] CascoPlus+ aparece en frascos, separado de la cifra por fabricar.
- [ ] Una venta íntegramente reservada desaparece de «pedidos pendientes por stock», aunque aún no esté entregada.
- [ ] El aviso se actualiza sin recarga manual o, si la arquitectura actual no lo admite, al menos se actualiza correctamente tras la operación y al cambiar de sección.
- [ ] En vista móvil no tapa controles de acción ni rompe el diseño.

---

# BLOQUE C. REGLAS GLOBALES DE TABLAS Y DESPLEGABLES; CLIENTES Y SEDES

## UX-01 — Ordenamiento contextual en **TODAS las tablas** de la aplicación [P2]

### C.1. Alcance obligatorio (global)

La necesidad detectada en la tabla **Clientes** es un **estándar para toda NutrequinePro**: cualquier tabla de registros operativos o administrativos debe ofrecer ordenamiento por encabezado en **todas las columnas que tengan un criterio de comparación razonable**. No restringir el cambio a Clientes.

**Auditar exhaustivamente las tablas existentes** en los módulos que efectivamente tenga el repositorio, incluyendo, cuando proceda: Clientes, Ventas, Pagos/Cobros, Producción, Núcleos, Inventario/Stock/Movimientos, Productos, Microinsumos, Compras, Gastos, Configuración, Auditoría e informes tabulares. Añadir el mismo comportamiento a futuras tablas mediante componentes/utilidades reutilizables.

### C.2. Regla de comparación por tipo de dato

| Dato de la columna | Orden ascendente / descendente | Consideraciones |
|---|---|---|
| Texto (cliente, producto, descripción, contacto) | Alfabético A–Z / Z–A. | Comparación adaptada a español de Perú (`es-PE`); sin confundir mayúsculas y tildes, respetando valores originales. |
| Cantidad / entero / decimal | Menor a mayor / mayor a menor. | Comparar valores numéricos, no sus representaciones con separadores. |
| Dinero (S/, deuda, costos, saldo, precio) | Menor a mayor / mayor a menor. | `S/ 9`, `S/ 80`, `S/ 100` deben ordenarse `9, 80, 100`. |
| Fechas y horas | Antiguo a reciente / reciente a antiguo. | Ordenar fechas cronológicas reales, no strings formateados ni zonas horarias erróneas. |
| Porcentaje | Menor a mayor / mayor a menor. | Comparar porcentaje real; no ordenar por el símbolo `%`. |
| Estado booleano (activo, pagado, habilitado) | Un estado primero / el inverso. | Etiquetar la dirección con claridad, sin inventar orden aleatorio. |
| Estado con secuencia de negocio | Orden según prioridad/etapa definida / inverso. | Ej.: pendiente → lista por stock → entregada, **si** esa secuencia coincide con el dominio real; no alfabetizar estados cuando su significado operativo exige una secuencia. |
| Sedes u otras relaciones contables | Menos a más / más a menos. | Si la celda muestra varias sedes, especificar si se ordena por **cantidad** de sedes u otra magnitud explicada al usuario. |
| Celdas combinadas/derivadas | Según el valor principal mostrado. | Declarar el comparador explícito, no ordenar según HTML, iconos ni IDs ocultos. |

**Columnas no ordenables:** botones de acción (`Editar`, `Eliminar`), checkbox de selección masiva, controles sin dato comparable u otras columnas cuya ordenación carezca de significado. Mantener su encabezado sin falso indicador de ordenamiento.

### C.3. Interacción y alcance del orden

1. Clic sobre encabezado ordenable: **ascendente**; segundo clic: **descendente**. Un tercer clic puede volver a ascendente o desactivar, siempre que el patrón sea consistente en toda la webapp.
2. Icono pequeño `↑`/`↓` o equivalente; indicar claramente la columna y dirección activas sin llenar de botones la tabla.
3. **Ordenar el conjunto completo de registros filtrados y autorizados**, no solo los elementos de la página actual. Si hay paginación desde servidor, usar ordenamiento también en servidor o mecanismo equivalente; no simular resultados globales ordenando solo una página descargada.
4. Conservar búsqueda, filtros, paginación, selección de registros y permisos; tras cambiar el orden, mostrar una página válida y estable.
5. Resolver valores `null`, vacíos y no aplicables consistentemente (por ejemplo, siempre al final), documentando la decisión.
6. Emplear desempate **estable y determinista** (segundo campo significativo e identificador), evitando que filas con igual valor cambien arbitrariamente.
7. No modificar datos persistidos, posiciones contables o secuencias de negocio: **ordenar es solo una operación de presentación/consulta**.
8. Usar `aria-sort` o semántica accesible equivalente, foco visible y activación con teclado; los encabezados no deben perder legibilidad en móvil.
9. Preferir **una utilidad o componente reutilizable** para tipos de datos, evitando 15 implementaciones divergentes de `sort()`.
10. En vistas cuyo orden actual es un **requisito de negocio** (por ejemplo, cola de despacho priorizada por fecha de entrega), conservar **ese orden inicial** y permitir cambiarlo explícitamente solo si no altera la asignación real de prioridades.

**Ejemplos mínimos en distintas áreas:**

- Clientes: ordenar por nombre, deuda numérica, saldo a favor, estado y cantidad de sedes vinculadas.
- Ventas: ordenar por cliente, fecha de venta, fecha de entrega, importe y estado.
- Inventario/Movimientos: ordenar por producto, fecha, cantidad y unidad aplicable.
- Producción/Compras: ordenar por fecha, insumo, cantidad, costo o estado cuando estén disponibles.

### C.4. Criterios de aceptación

- [ ] Inventario previo: listar **todas** las tablas existentes y sus columnas ordenables/no ordenables; no declarar completado el alcance global tras corregir solo Clientes.
- [ ] El mismo patrón asc/desc funciona en al menos Clientes, Ventas, Inventario y Producción, si las respectivas tablas existen.
- [ ] Dinero y cantidades se ordenan numéricamente; fechas cronológicamente; nombres alfabéticamente.
- [ ] Filtros + paginación + ordenamiento actúan sobre **todos** los registros del conjunto filtrado.
- [ ] Los valores vacíos y empates producen resultados reproducibles.
- [ ] Las columnas de acciones no muestran controles de ordenamiento absurdos.
- [ ] El orden visual no altera reservas, auditoría, prioridad de asignación ni registros contables.

## UX-02 — Advertencia clara de cliente duplicado [P1]

**Situación:** en «Crear/Editar cliente» ya existe verificación de nombres similares, pero su advertencia es poco visible.

**Nuevo comportamiento:**

1. Normalizar para búsqueda de coincidencias: mayúsculas, tildes, espacios redundantes y puntuación razonable, preservando el nombre original guardado.
2. Distinguir coincidencia exacta normalizada de semejanza aproximada. No tratar automáticamente a dos homónimos como la misma persona.
3. Mostrar aviso ámbar/rojo suave inmediatamente **debajo del campo Nombre**, con nombres coincidentes y posibilidad de consultar la ficha existente.
4. Mantener **«Confirmo que es un cliente diferente con nombre similar»** como confirmación explícita cuando se pretenda continuar.
5. No permitir guardar un duplicado advertido si la confirmación requerida no está marcada; volver a validar en servidor para evitar duplicados por concurrencia.
6. Al editar un cliente, excluir de las coincidencias al **mismo registro**.

**Microcopy sugerido:** «Posible cliente duplicado. Ya existe “Gonzalo Andrade”. Revisa el registro antes de crear otro».

**Aceptación:** una coincidencia debe ser percibible sin desplazarse ni depender de un texto pequeño al pie del formulario.

## UX-03 — Sede de destino no vinculada al cliente [P1]

**Situación:** al seleccionar un cliente en «Nueva venta», el sistema propone una sede asociada, pero permite elegir otra sin advertir que aún no está vinculada.

**Flujo deseado:**

1. Mantener la sugerencia inicial de sede previamente vinculada, cuando corresponda.
2. Permitir elegir cualquier sede habilitada como destino real de esa venta.
3. Si la sede escogida no está asociada al cliente, mostrar aviso contextual:

   > **Sede no vinculada.** El cliente «LENCI STUD 13» no está asociado a «Club Hípico Villa». ¿Desea asociarlo para futuras ventas?

4. Ofrecer **«Vincular sede»** y **«Solo esta venta»**. El operador puede cambiar de sede sin confirmar una asociación.
5. No persistir el vínculo con solo cambiar el selector: guardar la vinculación únicamente tras una confirmación explícita, idealmente junto a la confirmación de venta.
6. La opción «Solo esta venta» mantiene la sede de destino en el registro comercial **sin** alterar las sedes habituales del cliente.
7. Nunca cambiar retrospectivamente la sede de ventas históricas.
8. No duplicar asociaciones existentes; validar permisos y relaciones en servidor.

**Complemento recomendado (P2, incluido en la tarea):** agrupar opciones como `Sedes del cliente` y `Otras sedes` en el selector si el componente permite agrupaciones accesibles.

## UX-07 — Orden alfabético automático en **TODOS los desplegables** de la aplicación [P2]

### C.5. Alcance obligatorio (global)

Aplicar el **orden automático A–Z por el texto visible de la opción** a **todas las listas desplegables de selección nominal** existentes en la webapp. El selector «Cliente» de Ventas es el caso ilustrativo, **no la única pantalla** afectada. Auditar `<select>` nativos, menús desplegables personalizados, `combobox`, listas con búsqueda y opciones cargadas de forma asíncrona.

Ámbitos a revisar donde esos selectores existan: **clientes, sedes, productos, presentaciones nominales, proveedores, insumos/microinsumos, usuarios, categorías, conceptos de gastos, lotes identificados por nombre y otros catálogos**. No inventar nuevas listas en pantallas que carezcan de ellas.

### C.6. Comportamiento esperado

1. Mostrar las opciones nominales **alfabéticamente A–Z de manera predeterminada**, sin requerir un botón de ordenamiento.
2. Ordenar usando la **etiqueta que ve el operador**, **no** el ID, fecha de alta, posición en base de datos o número de registros asociados.
3. Aplicar comparación lingüística de español (`es-PE`, con `Intl.Collator` o equivalente), insensible a variaciones de mayúsculas y con tratamiento consistente de tildes y números: `Producto 2` antes de `Producto 10`.
4. Mantener **«Seleccionar»**, «Todos», «Sin asignar» u otras opciones funcionales fijas arriba o en la posición de UX definida; estas **no forman parte de la lista nominal** que se alfabetiza.
5. Conservar la opción actualmente seleccionada incluso cuando se refresquen opciones, se añada un cliente/producto o se apliquen filtros.
6. Aplicar el orden tras **crear/editar** una entidad y tras **cargas asíncronas**. El orden debe ser idéntico al volver a abrir la vista.
7. Mantener los grupos operativos cuando existan: por ejemplo, `Sedes del cliente` y `Otras sedes`; **ordenar alfabéticamente dentro de cada grupo** sin perder la separación ni la sede sugerida.
8. No cambiar el valor almacenado, la relación cliente-sede ni los IDs enviados al servidor. **Cambiar el orden del menú no cambia el dato elegido**.
9. Mantener filtros y búsqueda del selector, así como navegación por teclado, foco y compatibilidad móvil.
10. Reutilizar una función común de ordenación de etiquetas; evitar copias de comparadores diferentes por módulo.

**Excepciones semánticas acotadas:** no alfabetizar indiscriminadamente selectores que por naturaleza requieren orden **cronológico, numérico o de proceso**: meses (enero–diciembre), años, horas, intervalos, días de la semana, niveles de prioridad o secuencias de estado. Para esos selectores, conservar su **orden lógico natural** y documentar la razón. Las listas nominales **sí** deben alfabetizarse en toda la app.

**Ejemplo:** en el selector de clientes, «Alberto Gubbinis» aparece antes de «LENCI STUD 13», sin importar qué cliente se registró primero. En la selección de sedes, «Club Hípico Villa» aparece antes de «Hipódromo» y «Lima Polo Club», salvo agrupación por vinculación, en cuyo caso se alfabetiza **dentro de cada grupo**.

### C.7. Criterios de aceptación

- [ ] Inventario previo: listar **todos** los selectores existentes, origen de opciones y justificación de las excepciones semánticas.
- [ ] Clientes, sedes, productos y microinsumos/proveedores (cuando existan) aparecen A–Z al abrir el menú.
- [ ] Las opciones agregadas durante una sesión se incorporan automáticamente en posición alfabética.
- [ ] Los placeholders mantienen su posición; no se desconfiguran estados preseleccionados.
- [ ] Comparación natural de números, tildes y mayúsculas: no se ordena por ID ni por fecha de creación.
- [ ] Las listas de meses, horarios y estados secuenciales **no** pierden su orden lógico.
- [ ] El comportamiento funciona en selectores personalizados, con búsqueda y en vistas móviles.

## UX-08 — Botón «+ Nuevo» para crear cliente en venta [P3]

**Ubicación:** al lado de la etiqueta/selector «Cliente» en «Nueva venta».

- Reemplazar el texto visible **«+ Crear cliente»** por **«+ Nuevo»**.
- Presentar un pequeño botón con **borde sutil**, relleno transparente o casi imperceptible y estados hover/focus coherentes con la interfaz.
- Mantener título accesible «Crear nuevo cliente» para evitar ambigüedad a tecnologías asistivas.
- No modificar la acción actual: abrir el mismo formulario y, tras guardar, permitir seleccionar al cliente recién creado.
- No cambiar automáticamente otros botones «Crear sede» salvo que exista decisión explícita de coherencia de interfaz.

## UX-04 — Papelera roja minimalista para eliminar cliente [P3]

**Ubicación:** columna de acciones en tabla Clientes.

- Sustituir enlace textual «Eliminar» por un **icono de papelera delineado en rojo tenue** (referencia estética tipo Lucide).
- Mantener el botón «Editar» existente.
- Añadir `aria-label`/tooltip «Eliminar cliente», área clicable suficiente, foco visible y hover rojo translúcido.
- Confirmar antes de ejecutar; bloquear o transformar en desactivación cuando el cliente tenga relaciones históricas cuya integridad deba preservarse.
- **No realizar borrado físico en cascada** de ventas, pagos, deudas o historial.

---

# BLOQUE D. INVENTARIO Y CATÁLOGO DE PRODUCTOS

## UX-06 — Mover «Productos» desde Configuración a Inventario [P2]

### D.1. Navegación objetivo

**Inventario:** `Stock actual | Movimientos | Productos`  
**Configuración:** `Empresa y valores | Usuarios | Auditoría | Apariencia`

La pantalla de **Productos** seguirá administrando el mismo catálogo real, pero se encontrará dentro de **Inventario**. No duplicar tablas ni crear un catálogo paralelo por el cambio de ubicación.

### D.2. Operaciones necesarias

- Listar productos con imagen, estado, tipo de presentación, precio base y demás parámetros operativos vigentes.
- **Editar** parámetros autorizados y **crear** productos nuevos con validación.
- Soportar sin supuestos rígidos de «todo son sacos»: productos en **sacos de 25 kg**, **BASE en sacos de 50 kg** para uso interno y **CascoPlus+ en frascos fijos de 2,2 kg**.
- Diferenciar productos **fabricados** de productos de **ingreso directo**, así como **comerciales** y **de consumo interno**.
- Respetar el estatus de venta habilitada/deshabilitada y reglas de producción por núcleo cuando apliquen.
- Permitir gestionar imagen de producto si esta capacidad ya existe o incorporarla de forma acotada, sin crear un sistema multimedia paralelo.
- Preservar IDs, referencias de ventas, lotes, costos, movimientos e historial. Cambios de precio nuevo **no reescriben importes pasados**.
- Preferir desactivar productos históricos en lugar de borrarlos.

### D.3. Pruebas

- [ ] Después del traslado, las vistas «Stock actual» y «Movimientos» siguen operativas.
- [ ] Se puede editar un precio base sin cambiar ventas registradas previamente.
- [ ] Se puede crear un nuevo producto con unidad distinta de saco, siempre que cumpla contratos existentes.
- [ ] CascoPlus+ sigue ingresando directo y mostrando frascos, no sacos.
- [ ] Los permisos de modificación no se relajan por el simple traslado visual.

---

# BLOQUE E. PRODUCCIÓN DE NÚCLEOS

## UX-05 — Columna «Descuento S/» solo con checkbox [P3]

**Ubicación:** registro de producción de núcleos, listado/tablas con casilla «Aplicar descuento» en cada fila.

- Conservar encabezado **«Descuento S/»**.
- Mostrar **solo la casilla**; retirar el texto visible repetido «Aplicar descuento».
- Alinear todas las casillas vertical y horizontalmente de forma consistente.
- Mantener el valor/estado de selección y su efecto económico exactamente como antes.
- Incluir nombre accesible por fila, por ejemplo «Aplicar descuento a [núcleo/insumo]», aunque el texto no sea visible.
- No alterar cálculos de consumo, costos, compras ni registros históricos de microinsumos. En particular, no reconstruir consumos de producciones pasadas como efecto secundario de esta mejora.

---

# BLOQUE F. EXPORTACIÓN DOCUMENTAL

## REPORTE-01 — Selección visual de mes/año para exportar balance [P2]

**Problema:** el campo «Mes del PDF» requiere escribir manualmente valores como `2026-10`.

### F.1. Solución

- Sustituir entrada de texto libre por un **selector real de mes y año**.
- Opción inicial: control nativo `type="month"` cuando esté correctamente soportado por los navegadores objetivos; alternativa: **dos listas desplegables** (Mes y Año) o componente accesible equivalente.
- En escritorio y móvil debe poder elegirse el mes **sin teclear**.
- Mostrar un nombre legible, por ejemplo **«Octubre de 2026»**, y convertir internamente al formato validado que espere el generador (`YYYY-MM` si ese es su contrato).
- Preseleccionar el mes actual de la fecha local correspondiente (sin presumir UTC) o el último mes elegido si esa persistencia ya existe.
- Validar meses 1–12, años admitidos y disponibilidad de datos. No generar un PDF erróneo por valor vacío o malformado.
- Mantener idénticos el contenido, los cálculos, el periodo y el archivo del balance actual: **solo cambia la manera de seleccionar el periodo**.

### F.2. Criterios de aceptación

- [ ] Se elige mes/año mediante clic o toque, sin escribir `2026-10`.
- [ ] Octubre de 2026 produce el mismo balance que antes se obtenía escribiendo `2026-10`.
- [ ] El selector es utilizable con teclado y lector de pantalla.
- [ ] La ausencia de movimientos del mes da resultado válido (balance vacío o mensaje según regla actual), nunca un PDF de mes incorrecto.

---

# 3. DEPENDENCIAS Y ORDEN RECOMENDADO

No conviene implementar estas 15 tareas como una sola modificación masiva. Secuencia recomendada en **código local**:

| Fase | Objetivo | Tareas | Justificación |
|---|---|---|---|
| **0. Línea base** | Inspeccionar implementación, contratos, pruebas y datos de ejemplo. | Sin cambios de negocio. | Evita corregir componentes equivocados o duplicar reglas existentes. |
| **1. Errores del formulario** | Arreglar carrito de venta. | **VENTA-01, VENTA-02** | Son fallos reproducibles e independientes del rediseño logístico. |
| **2. Motor de inventario y reservas** | Garantizar cálculo y cobertura de pendientes. | **LOG-03** | El frontend no puede prometer estados correctos sin reglas sólidas detrás. |
| **3. Flujo de entrega y alertas** | Exponer fecha y estados consistentes. | **LOG-01, LOG-02, ALERTA-01** | Se apoya en la lógica ya verificada de la fase 2. |
| **4. Seguridad de datos maestros** | Evitar duplicados y vínculos accidentales. | **UX-02, UX-03** | Previene corrupción semántica de clientes/sedes. |
| **5. Reorganización y usabilidad** | Extender reglas de ordenamiento a toda la webapp, mover y optimizar formularios. | **UX-01, UX-07, UX-06, REPORTE-01** | UX-01/UX-07 exigen inventariar todas las tablas y selectores, no solo Clientes/Ventas; después aplicar componentes compartidos y probar cada módulo. |
| **6. Pulido visual** | Simplificación de controles. | **UX-04, UX-05, UX-08** | Ajustes visuales de riesgo relativamente bajo. |

**Dependencia externa importante:** estas tareas deben convivir con la secuencia de estabilización técnica vigente (T00, T01, T02, etc.). No fusionar ramas ni alterar `main` sin la estrategia de revisión que ya utiliza el proyecto. En caso de conflicto con correcciones de seguridad en marcha, priorizar la integridad de datos y dividir cambios en PR independientes.

---

# 4. REQUISITOS TRANSVERSALES DE INGENIERÍA

## 4.1. Inspección obligatoria antes de modificar

1. Localizar componentes de **todos los módulos**, incluidos Ventas, Clientes, Inventario, Configuración, Producción de núcleos y Exportaciones; elaborar el mapa global de tablas y desplegables (UX-01, UX-07).
2. Localizar las funciones que guardan ventas, registran movimientos, calculan stock reservable/comprometido y determinan estados.
3. Revisar esquema real de base de datos, validadores, transacciones, permisos y auditoría.
4. Determinar qué comportamientos ya existen, cuáles están parcialmente implementados y cuáles son errores verificables.
5. Redactar una matriz `requisito → archivo(s) → prueba(s)`; para UX-01/UX-07 añadir `módulo → tabla/selector → tipo/orden → cobertura` antes de implementar.
6. **No asumir** nombres de tablas, endpoints, frameworks ni flujos que no se hayan verificado en el repositorio.

## 4.2. Integridad y compatibilidad

- No eliminar ventas, pagos, producciones, costos, lotes ni movimientos históricos por un ajuste UX.
- No alterar de manera retroactiva la estructura económica de ventas ya finalizadas.
- No generar stock negativo; no prometer cantidades reservadas en exceso al inventario realmente asignable.
- Movimientos y reservas sensibles requieren validación **en servidor** y operación atómica.
- Evitar duplicaciones por doble clic, reenvío de formularios, reintentos de red y edición concurrente; cuando corresponda, usar mecanismos idempotentes.
- No permitir que una reorganización visual otorgue permisos a usuarios no autorizados.
- Mantener trazabilidad de operaciones que cambian reservas, existencias o asociaciones comerciales.
- Conservar correctamente las diferentes unidades físicas: saco, kilogramo, frasco y las futuras que admita el catálogo.
- No confundir **producto existente**, **disponible para venta**, **físicamente disponible**, **reservado**, **pendiente por stock** y **entregado**.
- Si aparecen requisitos que exigen una migración, documentarla y ensayarla con datos ficticios; no improvisar una modificación irreversible del esquema.

## 4.3. Calidad de interfaz

- Seguir el lenguaje visual actual: minimalismo, jerarquía tipográfica, contornos suaves y señalización cromática contenida.
- Evitar mensajes repetidos por fila cuando un icono y un encabezado resuelven la acción.
- Asegurar uso por teclado, nombres accesibles, estados de foco y mensajes comprensibles.
- Usar diseño responsivo, especialmente para diálogos, tablas ordenables, desplegables y campos de fechas.
- En todas las tablas ordenables emplear indicadores y acceso por teclado uniformes. En todas las listas nominales, orden A–Z automático; conservar el orden natural de secuencias de negocio, meses y horas.
- No introducir animaciones que oculten estados o impidan operar rápidamente.

## 4.4. Pruebas locales requeridas

**Pruebas unitarias:** incrementar cantidades, eliminar última línea, normalización de nombres, **comparadores tipados (texto/moneda/fecha/estado/nulos), orden alfabético natural de etiquetas `es-PE`**, prioridad de entregas, fórmulas de faltantes, reglas de unidades físicas y selección de periodo.

**Pruebas de integración:** creación/edición de venta, reserva parcial, producción confirmada, ingreso directo de frascos, liberación de reserva, clientes homónimos, vínculo cliente-sede y edición de producto histórico.

**Pruebas E2E:** ejecutar desde interfaz los casos representativos; verificar mensaje global tras navegar entre módulos y recargar; confirmar que una venta sin productos no se registra. **Recorrer todas las tablas y selectores inventariados** para probar ordenamiento, paginación/filtros y conservación de selección.

**Controles generales:** types, lint, formato, build, pruebas existentes y empaquetado local, conforme al flujo real del repositorio.

**Datos de prueba:** usar fixtures sintéticos. No depender de información empresarial privada para dar por aprobada la implementación.

---

# 5. MATRIZ DE ESCENARIOS OPERATIVOS (ACEPTACIÓN FINAL)

| Caso | Acción | Resultado esperado | Prioridad |
|---|---|---|---|
| C01 | Pulsar Potripregnant 4 veces | Una línea, 4 sacos; subtotales correctos. | P0 |
| C02 | Pulsar CascoPlus+ 3 veces | Una línea, 3 frascos de 2,2 kg c/u; sin duplicados. | P0 |
| C03 | Agregar solo Nutrelin y eliminarlo | Cero líneas; se puede seguir editando; no registrar vacío. | P0 |
| C04 | Solicitar 7 sacos con 2 reservables | Se reservan 2 y quedan 5 pendientes; ningún stock negativo. | P0 |
| C05 | Registrar dos pedidos pendientes con distintas fechas | Entradas nuevas asignadas por fecha de entrega próxima. | P0 |
| C06 | Confirmar producción terminada | Se cubren pendientes de sacos según prioridad; se actualiza la alerta. | P0 |
| C07 | Ingresar CascoPlus+ directamente | Se cubren frascos pendientes, no «sacos por producir». | P0 |
| C08 | Realizar un pago parcial de venta pendiente | El pago se guarda; el estado de stock sigue pendiente hasta cobertura. | P0 |
| C09 | Seleccionar sede no vinculada | Aparece propuesta de asociación; «Solo esta venta» no crea vínculo. | P1 |
| C10 | Escribir nombre de cliente ya registrado | Aviso destacado y confirmación explícita de homónimo. | P1 |
| C11 | Modificar fecha de entrega | Se guarda el cambio; se respeta en prioridad de pedidos futuros. | P1 |
| C12 | Navegar fuera de Ventas con faltantes | Aviso global compacto sigue visible con cantidades netas correctas. | P1 |
| C13 | Abrir selectores de clientes, sedes, productos e insumos | Cada lista nominal se muestra A–Z por etiqueta visible, no por ID/creación. | P2 |
| C14 | Ordenar tabla Clientes por deuda | Orden numérico correcto en todas las páginas. | P2 |
| C15 | Crear producto en Inventario | Producto válido y único, disponible donde corresponda. | P2 |
| C16 | Seleccionar octubre 2026 en exportación | PDF correspondiente a 2026-10 sin escribir texto. | P2 |
| C17 | Ver acciones de Clientes | Papelera roja accesible y con confirmación. | P3 |
| C18 | Ver descuentos de núcleos | Solo checkbox por fila; cálculo intacto. | P3 |
| C19 | Ver formulario de venta | Botón «+ Nuevo» con borde sutil y misma acción de crear cliente. | P3 |
| C20 | Ordenar tabla Ventas por fecha, monto y estado | Fechas cronológicas, montos numéricos y estados en orden tipado; todas las páginas. | P2 |
| C21 | Ordenar tablas Inventario y Producción por cantidad/fecha/nombre | Comparadores correctos sin modificar el stock ni el orden real de prioridades. | P2 |
| C22 | Usar filtros y paginación en tabla ordenada | El orden se conserva en el conjunto filtrado completo; resultado determinista. | P2 |
| C23 | Abrir selectores nominales tras crear/editar entidades | Se mantienen A–Z automáticamente, sin perder selección ni IDs. | P2 |
| C24 | Abrir selectores de mes, año, hora o estados secuenciales | Se conserva su orden natural de tiempo o de negocio, no A–Z forzado. | P2 |
| C25 | Revisar catálogos y tablas restantes según inventario técnico | Todos los componentes elegibles cumplen UX-01 y UX-07, sin excepciones silenciosas. | P2 |

---

# 6. ENTREGABLES SOLICITADOS A CODEX

Para cada fase o PR:

1. **Diagnóstico breve** de archivos afectados, causa raíz y efectos colaterales potenciales.
2. **Implementación acotada**, sin refactorizaciones cosméticas ajenas al objetivo.
3. **Pruebas nuevas y existentes**, con comandos usados y resultado verificable.
4. **Capturas o descripción reproducible** del antes/después cuando la modificación sea visual.
5. **Notas de compatibilidad**: cambios de esquema, contratos, permisos, migraciones, auditoría e impacto sobre datos anteriores.
6. **Checklist de aceptación** con referencia a IDs de esta especificación.
7. **PR independiente y no fusionado automáticamente**, cuando encaje con la política vigente del repositorio.
8. **Reporte de bloqueos reales**, sin inventar implementaciones ni afirmar cobertura que no se ejecutó.

## Condición de cierre

Una tarea solo se marca `Completada` cuando el comportamiento pedido **existe y funciona localmente**, sus escenarios relevantes están probados y no rompe ventas, pagos, stock, producción ni historia contable. Una modificación visual terminada con lógica rota **no cuenta como terminada**.

---

## 7. NOTAS DE ALCANCE Y DECISIONES PARA NO INTRODUCIR AMBIGÜEDADES

1. **«Una tarjeta por producto»** se aplica a la combinación producto/presentación compatible, para no fusionar accidentalmente pesos o precios heterogéneos.
2. **«+ Nuevo»** se solicita explícitamente para el control de creación de cliente en la venta. No extender el cambio a toda la aplicación por extrapolación.
3. **«Solo Entrega»** se interpreta como simplificación del bloque emergente de entrega, **no** como eliminación de la lógica necesaria para ventas pendientes ni del vínculo a lote.
4. **«Fecha de entrega»** es un dato persistente independiente que comienza copiando «Fecha de venta» y sirve para priorizar faltantes futuros.
5. **«Sacos pendientes de producir»** significa faltante **neto** de productos fabricables expresados en sacos, no la suma de todas las unidades comercializadas. **CascoPlus+ se mantiene fuera de ese agregado.**
6. **«Pendiente por stock»**, **«lista por stock»** y **«entregada»** son condiciones diferentes. No equipararlas por conveniencia visual.
7. Las producciones y consumos históricos de microinsumos permanecen intactos salvo migración histórica expresamente definida en otra tarea. La actualización de UX no es autorización para reconstruirlos.
8. Esta especificación **no autoriza despliegue a internet**, modificación de credenciales, conexión con bases reales ni fusión automática de ramas.

9. **UX-01 y UX-07 son globales, sin excepción por módulo**: los controles de ordenamiento se extienden a todas las tablas con columnas comparables, y el orden A–Z automático a todos los selectores nominales actuales y futuros. Solo se exceptúan, con justificación, listas de orden cronológico, numérico o de negocio. No convertir una regla transversal en una corrección exclusiva de Clientes.
10. **Cantidad de tareas:** la generalización amplía el **alcance de UX-01 y UX-07**, pero no agrega IDs de tarea: siguen siendo 15. Los escenarios de aceptación se amplían a 25.

**Resultado deseado:** una NutrequinePro más clara para el operador, con **tablas ordenables y selectores nominales A–Z de manera consistente en toda la aplicación**, sin duplicaciones de productos, capaz de gestionar ventas con existencias insuficientes de forma rigurosa, mostrando correctamente qué falta producir, qué falta abastecer y qué está listo para ser entregado.
