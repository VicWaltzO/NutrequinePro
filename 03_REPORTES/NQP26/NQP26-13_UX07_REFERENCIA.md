# UX-07 · Fuente del backlog operativo (sección C.5–C.7)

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
