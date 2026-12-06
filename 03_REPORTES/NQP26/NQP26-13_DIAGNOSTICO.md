# NQP26-13 · Diagnóstico previo

Fecha: 2026-10-31, America/Bogota. Base comprobada en vivo: origin/main fa6a7eadb95aca1d7fc6cd434c24854a76821ec0; PR24 fusionado. Worktree independiente C:/Users/vicve/.codex/worktrees/nqp26-13-inventario/Nutrequine Pro; rama codex/nqp26-13-inventario-selectores. Checkout original con cambios ajenos preservado.

Lectura: revisión técnica NQP26-12, ficha NQP26-13, UX-07, mapa semilla, diagrama, matrices, plantilla y orden de ejecución del ZIP. AGENTS raíz/app y fichas 01/10/12 consultadas; contrastar sus reportes versionados, pues las fichas históricas no acreditan estado vigente.

Comportamiento observado antes de editar: Select compartido renderiza opciones sin ordenarlas; existen consumidores en filtros, maestros y formularios. SaleForm genera cliente/sede mediante una declaración parametrizada y optgroups; FormulaForm y SaleLineEditor tienen selects nativos. Hay selección de sede por lista filtrable y mes temporal. El mapa semilla no es inventario definitivo.

Brecha: falta correspondencia completa declaración → consumidores → contextos → proveedor → orden semántico. Riesgos: IDs new:index de sedes, selección por ID en refrescos, primer ingrediente por defecto, grupos de sedes y condiciones de pago/entrega, formularios reutilizados de alta/edición y permisos.

Plan: barrer todo TS/TSX runtime, trazar navegación y proveedores de opciones, separar contextos condicionales, registrar exclusiones con fuente. Contrastar manualmente búsquedas y extractor AST; usar exclusivamente fixtures sintéticos externos. Verificar CSV, ejecutar verify y después E2E, solicitar revisión independiente sin historial de implementación, corregir hallazgos documentales. Publicar exclusivamente documentación segura en PR draft.

No se modifica runtime, API, esquemas ni datos. NQP26-14 queda pendiente; reservas y despliegue no autorizados.
