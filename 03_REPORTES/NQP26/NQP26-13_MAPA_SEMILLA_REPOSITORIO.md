# NQP26-13 · Mapa inicial de candidatos (no exhaustivo)

**Estado: PRELIMINAR.** Basado en consultas de búsqueda de código al `main` de `VicWaltzO/NutrequinePro` y lectura selectiva. **No constituye el inventario de NQP26-13.** Codex debe recontar sobre el SHA real de su rama, barrer grafo runtime, recorrer rutas, consumidores indirectos, variantes y estados vacíos.

## A. Selector compartido y origen de opciones

- `app/shared/ui/Select.tsx`: recibe `options` como strings u objetos `{id,name}`, añade placeholder opcional, muestra strings mediante `label(x)` u objetos por `name`. No ordena internamente. **No agregar auto-ordenamiento en NQP26-13**.
- `app/client/admin/RecordFilters.tsx`: `<Select>` de Cliente y Sede (**candidatos nominales**) y Estado (**requiere analizar secuencia de negocio antes de clasificar**); opciones `Todos/Todas` deben ser fijas.
- `app/features/ventas/components/SaleForm.tsx`: `<select>` nativos de Cliente y Sede destino; Sede usa `<optgroup>` «Sedes del cliente» y «Otras sedes» y ya aplica `saleSiteContext` para orden natural dentro de grupos. Mantener aceptación/selección y las opciones de entrega/condición de pago.
- `app/features/clientes/components/CustomerSiteFields.tsx`: selector Sede principal, con IDs `new:index` para sedes pendientes; además lista filtrable de Check para vincular sede. **Alto riesgo de desalinear índice de nuevas sedes si se cambia la relación entre ID y arrays**.
- `app/features/produccion/components/FormulaForm.tsx`: `<Select>` Producto; `<select>` nativo de ingrediente por fila. Cambiar producto carga fórmula/ingredientes, por lo que selección no es decorativa. El primer elemento tiene papel en default y en fila creada.
- `app/features/produccion/components/ProductionForm.tsx`: `<Select>` «Guardar como» con secuencia de proceso borrador→confirmar (**no lista nominal**).
- `app/features/configuracion/components/UserFields.tsx`: `<Select>` Rol, con valores ADMIN/OPERATOR/VIEWER (evaluar orden semántico; no alfabetizar sin justificación de proceso).
- `app/features/documentos/components/MonthlyBalanceExport.tsx`: `<input type="month">`, selector temporal **fuera de A–Z**; coordinación con NQP26-16 sin modificarlo.
- `app/features/ventas/components/SaleLineEditor.tsx`: tarjetas de producto, elección de línea y controles; no clasificar automáticamente como `<select>`. Registrar en exclusiones o grupo específico si se acredita experiencia de elección equiparable a menú nominal.

## B. Archivos con coincidencia de `<select` o `<Select` en GitHub (semilla)

`app/shared/ui/Select.tsx`, `app/shared/ui/PaymentFields.tsx`, `app/client/admin/RecordFilters.tsx`, `app/features/produccion/components/CostRows.tsx`, `app/features/gastos/components/ExpenseFields.tsx`, `app/features/produccion/components/FormulaForm.tsx`, `app/features/configuracion/components/UserFields.tsx`, `app/features/configuracion/components/CompanyFields.tsx`, `app/features/configuracion/components/ProductFields.tsx`, `app/features/inventario/components/InventoryAdjustmentFields.tsx`, `app/features/ventas/components/SaleForm.tsx`, `app/features/cobranza/components/PaymentForm.tsx`, `app/features/produccion/components/ProductionForm.tsx`, `app/features/clientes/components/CustomerSiteFields.tsx`, `app/features/ventas/components/SaleLineEditor.tsx`, `app/features/clientes/components/CustomerDetail.tsx`.

Este conjunto es **una lista de archivos candidatos**, no el número de instancias. Faltan por resolver funciones y componentes que aportan opciones sin contener `<select>` en el propio archivo. Un `<Select>` en varias ramas o contextos puede producir múltiples filas de inventario. La ausencia de combobox/listbox en esta búsqueda tampoco demuestra inexistencia en todo el proyecto.

## C. Taxonomía mínima a comprobar

- **NOMINAL_AZ:** clientes, sedes, productos, insumos, lotes por nombre, categorías y medios nominales cuando realmente corresponda.
- **AGRUPADO_AZ_INTERNO:** conjuntos vinculados/no vinculados, optgroups; preservar categorías y prioridad contextual.
- **CRONOLOGICO:** mes, fecha, año, hora, semana.
- **SECUENCIA_NEGOCIO:** roles, estados comerciales/de producción, pagos/entregas, modos operativos y prioridades: preservar orden lógico y justificarlo.
- **NUMERICO:** rangos, cantidades, índices numéricos.
- **FIJO_CONTROL:** «Seleccionar», «Todos», «Sin asignar», opciones vacías, cancelación y defaults.
- **NO_SELECTOR:** listas/tarjetas/botones que no tienen semántica de menú; deben constar en exclusiones si pueden confundirse.
- **POR_DECIDIR:** casos realmente ambiguos, con recomendación documentada sin tocar runtime.

**Precaución:** el nombre `Proapak BRO`, las 17 entradas de insumos, compras y proveedores futuros **no deben inventarse** como superficies existentes; documentar solo si el componente ya está en el código. El inventario congelado debe permitir descubrir selectores nuevos en tareas 14–40 mediante una futura comprobación de deriva.
