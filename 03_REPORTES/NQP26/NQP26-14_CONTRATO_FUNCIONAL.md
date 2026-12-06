# NQP26-14 — Contrato de comportamiento y arquitectura

**Fuente de verdad:** `NQP26-13_INVENTARIO_SELECTORES.csv`, 64 contextos: 41 NOMINAL_AZ + 2 AGRUPADO_AZ_INTERNO = **43 contextos objetivo**. Otros 20 SECUENCIA_NEGOCIO y 1 CRONOLOGICO no deben cambiar de orden semántico. Cumplimiento es sobre contextos, no sobre número de componentes únicos.

## 1. Comparador y opción visible

- Crear una **única utilidad pura y testeable** que ordene una **copia** de opciones nominales por texto **realmente visible**, no por ID ni posición. `Intl.Collator('es-PE',{sensitivity:'base',numeric:true})`. Para `Select`: strings se muestran mediante `label(code)` y objetos por `.name`; los selects nativos respetan el texto de `<option>`. Usar desempate **estable y determinista**: etiqueta normalizada, ID estable cuando lo haya, posición fuente solo como último recurso.
- Nada de `state.customers.sort`, `state.sites.sort`, mutación de arrays React, `new_sites`, colecciones del dominio o reescrituras de propiedades. No usar DOM parsing de opciones ya renderizadas. La ordenación es un derivado de presentación.
- Comparación de referencia: `Árbol 2` antes `arbol 10` con la comparación natural de español; códigos de lotes `PR-2` antes `PR-10`; `A` antes `Z`; casos duplicados y empates de tildes/caso no deben alternar entre renders.
- Los resultados se reordenan cuando cambia `options`: alta rápida, edición, carga/recarga de `GET /api/state`, filtro, condición o proveedor. No se produce comando HTTP por el ordenamiento.

## 2. Select compartido y selects especiales

- `shared/ui/Select.tsx` hoy preserva orden recibido. Una estrategia segura es `order="nominal" | "preserve"` **explícita**, default `preserve`, marcada en cada consumidor con opciones nominales según la matriz. Si se elige otra API, documentar y probar los 64 contextos; jamás ordenar globalmente sin distinguir 20 secuencias.
- `SaleForm`: `Sedes del cliente` continúa **antes** `Otras sedes`, con A–Z **interno**. El predeterminado de principal y las aceptaciones ONE_TIME/LINK y `confirm_site_link` no cambian; no crear vínculos al abrir un menú. Reusar el collator común si la equivalencia es exacta.
- `CustomerSiteFields`: la lista buscable de Check se ordena en una proyección filtrada; el selector de principal sólo ordena `choices` visuales, preservando `ids`, `new_sites`, `new:index` y `default_site_id`; no comparar el sufijo `(nueva)` como criterio principal si altera el orden nominal por sede.
- `FormulaForm`: `<select>` nativo de ingredientes por fila; ordenar vista sin cambiar el primer ingrediente del arreglo fuente cuando se agrega una fila, ni la selección/dosis/versión de fórmula. El `product` inicial proviene de fuente y no debe derivarse de la lista alfabetizada. Acreditar la falta de nombre accesible por fila; corrección mínima local opcional documentada y testeada.
- `CostRows`, `PaymentFields`: segmentos nominales ordenados **por etiqueta traducida**; opción `OTHER` **última y fija**, no dentro de A–Z; `CompanyFields` (método predeterminado) no incorpora OTHER. `ExpenseFields`: no alterar filtros de lote/sede/insumo. `ProductFields`: Unidad BAG/BOTTLE/UNIT nominal por etiqueta, pero `FIXED/VARIABLE` y `DIRECT_STOCK/NUCLEUS_PRODUCTION` conservan secuencia; dependencias del producto intactas.
- `RecordFilters` conserva placeholders y filtros; no asignar automáticamente primer cliente o sede. Pago mantiene clientes activos o con deuda. Los valores elegidos quedan vinculados a ID/string, no a índice de opción.

## 3. Excepciones negativas obligatorias

- Los **20 SECUENCIA_NEGOCIO** (roles, estados, confirmación, entrega, pago, políticas, etc.) conservan su secuencia definida en inventario y sus funcionalidades.
- El **único CRONOLOGICO** es `input type=month`, no representa opción nominal, ni se reescribe.
- Placeholder fijo «Seleccionar», «Todos/Todas», «Elegir en cada operación», «Sin asignar» permanece fijo. `OTHER` al final en contextos indicados; no se cambia selección vacía válida.
- Tarjetas de producto, tabs, listas de coincidencia por relevancia, botones de acciones de carrito, cronología, History, tablas, filas de rectificación y confirmaciones de radios quedan sin ordenamiento automático por UX-07.
- No modificar la lógica comercial ni formularios por supuesta corrección de negocio. No crear catálogos de compras, proveedores ni microinsumos futuros que no existan en el runtime.

## 4. Pruebas y aceptación

**Unitarias:** Collator, empate/determinismo, copia sin mutar, strings traducidas, objetos `{id,name}`, codes numéricos, placeholder/OTHER, cambios de catálogo, colación y duplicados.

**Integración de 64:** instrumentar y comprobar en los 43 contextos nominables (incluidos repetidos por alta/edición) que `options` ya está ordenado o correctamente agrupado, y en 21 restantes que el orden inicial sigue exactamente igual. Reconciliar declaration→consumer→context mediante el CSV; agregar detección de deriva si aparecen nuevos selectores.

**E2E Chrome real:** teclado (Tab/Arrow/Enter/Espacio según elemento), foco, viewport 1440 y 390, temas claro/oscuro, ADMIN/OPERATOR/VIEWER donde exista lectura, alta rápida de cliente/sede, catálogo editado, sede principal nueva `new:index`, formularios con varios ingredientes, cambio de producto, entrega/pago/roles sin reordenar. Verificar valores e identidad **del payload en servidor** en fixtures sintéticos, antes/después de recarga.

**No basta con 43/43 marcado:** pruebas de varias opciones por contexto, empates, vacíos, activos/inactivos, actualización y errores. Contrastar el estado completo antes y después de **solo ordenar**, sin comandos, sin revisión/auditoría adicional.

**Condiciones de cierre:** revisión independiente real del código y pruebas; `npm run verify`; `npm run test:e2e` secuencial después del build; CI de SHA funcional y final; matrices completas, cero P0-P2 abiertos. I14–I19 TODO siguen si no cambia su alcance. Sin merge/despliegue/datos reales/activación de reservas.
