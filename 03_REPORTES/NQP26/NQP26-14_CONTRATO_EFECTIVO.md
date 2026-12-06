# NQP26-14 · Contrato efectivo
Implementación de presentación React/Vite. `shared/lib/nominal-order.mjs` centraliza Intl.Collator(es-PE, sensitivity base, numeric true), copia decorada, desempate texto NFC/minúsculas es-PE, ID binario estable, posición fuente. No modifica objetos ni colecciones originales. fixedLast conserva orden relativo fuente de controles fijos.

Select recibe `order="nominal"` explícito; valor predeterminado preserve. Strings usan label(code), objetos name. Placeholder se renderiza fuera de la proyección. OTHER fijo final exclusivamente en PaymentFields y CostRows; CompanyFields no lo incorpora. Alta/edición/recarga recalculan la proyección en cada render.

SaleForm ordena clientes por name; saleSiteContext reutiliza helper para sedes activas y mantiene Sedes del cliente antes Otras sedes, con default principal por enlace. No modifica ONE_TIME/LINK ni aceptación. SaleLineEditor ordena solo select por línea, conserva tarjetas de acción y filas.

CustomerSiteFields construye IDs new:index antes de ordenar. choices fuente y fallback principal conservan orden original; proyección del selector compara sortName sin sufijo (nueva), muestra name con sufijo. Lista Check filtra antes de ordenar; no se modifica consulta ni vínculos. Resumen de vínculos conserva su orden.

FormulaForm mantiene producto inicial y ingrediente de nueva fila del primer elemento FUENTE. Solo opciones se ordenan. Se añade nombre accesible Insumo N por fila; selección/dosis/carga de fórmula/creación de versiones no cambian. No se corrige el fallback histórico del producto anterior al filtro de fabricables.

Filtros de activos/deuda/producciones y opciones dependientes BOTTLE/BAG se conservan. Las veinte secuencias mantienen orden fuente con Select preserve; mes nativo permanece intacto. Sin cambios servidor/API/esquema/migraciones/comandos de dominio/reservas.

Verificación: integración por IDs SEL13-001–064 con render de componentes y contenedores reales; hooks SSR inertes y estados de UI iniciales inyectados en memoria, sin atribuirles interacción ni permisos. Chrome local con HTTP SQLite sintético comprueba interacción y persistencia. Recorridos por roles y viewport son automatizados; no equivalen a dispositivo físico ni lector de pantalla.

Referencia SSR: 66 escenarios base/cambio cotejados. Antes de regenerar 20 hashes, igualdad canónica de HTML ignorando exclusivamente permutaciones de opciones contiguas y aria-label Insumo N; cero deltas fuera de esos dos cambios. No se normaliza ni debilita la prueba de regresión permanente. Evidencia golden-delta.json.
