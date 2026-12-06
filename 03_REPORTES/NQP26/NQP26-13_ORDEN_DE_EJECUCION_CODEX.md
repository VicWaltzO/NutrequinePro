# NQP26-13 · ORDEN DE EJECUCIÓN PARA CODEX

**Tipo:** auditoría documental exhaustiva previa al cambio global de desplegables. **Prioridad:** P2. **Fuente:** `Kit/02_TAREAS/NQP26-13.md`, requisito transversal UX-07 (C.5–C.7). **Dependencia oficial:** NQP26-01. **NQP26-14** implementa la ordenación; **13 NO implementa**.

## 0. Rutas obligatorias en Windows

Raíz exclusiva de reportes de todo NQP26:

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

- `03_REPORTES`: `NQP26-13_DIAGNOSTICO.md`, `NQP26-13_REPORTE.md`, `NQP26-13_INVENTARIO_SELECTORES.csv`, `NQP26-13_MATRIZ_ACEPTACION.csv`, `NQP26-13_CONCILIACION_FUENTES.md`, `NQP26-13_EXCLUSIONES.md`, `NQP26-13_REVISION_INDEPENDIENTE.md`, resumen de rutas y contrato NQP26-14.
- `04_EVIDENCIAS`: logs completos de comandos, capturas e inspecciones sintéticas; no subir a GitHub si contienen datos no aptos.
- `05_BITACORA`: fecha, rama, base, SHA final, PR, CI, decisiones, incidencias, aprobación.

No crear una carpeta `C:\Users\vicve\Documents\ChatGPT\NQP26-13-entrega` como nuevo destino de informes. Si existe, **copiar y cotejar, nunca borrar ni sobrescribir silenciosamente**. Revisar y centralizar también los originales de NQP26-12 que permanecieran fuera de la raíz oficial; registrar origen y checksum si se copian, sin sustituir los logs.

## 1. Antes de editar

1. Leer en este orden: `NQP26-12_REVISION_TECNICA_CHATGPT.md`, `NQP26-13_FICHA_OFICIAL.md`, `NQP26-13_UX07_REFERENCIA.md`, matriz inicial, plantilla y mapa semilla; después AGENTS, código actual, NQP26-01, NQP26-10 y NQP26-12 si se relacionan con la selección.
2. Consultar GitHub **en vivo**, `git fetch origin`, verificar PR #24 **ya fusionado**, `main` actual y estado del checkout; evitar suponer que un PR todavía está abierto por un informe histórico.
3. Crear worktree independiente desde la rama base real: sugerencia `codex/nqp26-13-inventario-selectores`. No modificar checkout ajeno ni fusionar ramas.
4. **Primero generar** `NQP26-13_DIAGNOSTICO.md`: componentes de selección existentes, fuente de opciones, contexto, peligros de regresión y plan de búsqueda. No dar por completo el inventario semilla.

## 2. Descubrimiento exhaustivo

Recorrer **toda** la aplicación efectiva, no solo `Select.tsx` ni el módulo de Ventas:

- `<select>`, `<Select>`, `<option>`, `<optgroup>`, `datalist`, combobox, listbox, menús personalizados, listas filtrables con opciones nominales, selección accesible por teclado, selectores dentro de modales, filas editables y componentes reusados en rutas distintas.
- Opciones construidas inline, callbacks, hooks, `map` sobre catálogos, arreglos literales, resultados de filtros, datos de `GET /api/state`, resultados de altas rápidas, selecciones agrupadas y opciones derivadas de otras selecciones.
- Pestañas/rutas: Dashboard, Ventas, Clientes/Sedes, Producción/Formulas/Insumos, Inventario, Cobranza, Gastos, Balance, Configuración/Usuarios/Productos, exportaciones y detalles. Inspeccionar componentes indirectos y roles ADMIN/OPERATOR/VIEWER.
- Buscar también menús sin `<select>` pero con semántica equivalente. Documentar exclusiones con justificación, sin inflar los conteos.
- Exponer comandos reproducibles `rg` y, si se usa un extractor AST temporal, contrastarlo manualmente con rutas/consumidores. Nunca concluir exhaustividad solo por una regex.

## 3. Estructura del CSV final (1 fila por instancia/contexto)

Usar la plantilla `NQP26-13_PLANTILLA_INVENTARIO_SELECTORES.csv`. Completar IDs estables `SEL13-001...` y 23 campos, sin inflar por cada ID empresarial o duplicar alias. Separar **contextos de un mismo componente reutilizado cuando cambia origen, orden, opciones o condición de montaje**. Documentar las rutas y estados condicionales que habilitan cada instancia.

Para cada selector: módulo, ruta, componente y línea, tipo nativo/personalizado, roles, label accesible, origen/cadena de proveedores, entidad `{id,name}` o string, expresión de etiqueta visible, filtro, grupo, placeholder, valor y default, selección persistida, tipo de orden **propuesto** (nominal A–Z, nominal agrupado interno, cronológico, numérico, secuencia negocio o fijo), orden actual observado, muestras sintéticas y riesgo de identidad. Si hay ambigüedad, clasificar `POR_DECIDIR` y justificar.

**No implementar ordenación en NQP26-13**. Los grupos como «Sedes del cliente» y «Otras sedes» deben conservar separación y orden por etiqueta *dentro del grupo*. IDs `new:index` no deben reasignarse por mover opciones. «Seleccionar», «Todos», «Sin asignar» permanecen fijos. Meses, roles, estados/condiciones y prioridades requieren dictamen semántico, no A–Z ciego. `input type=month` es temporal, no desplegable nominal; coordinación con NQP26-16.

## 4. Evidencia, conciliación y cobertura

1. Documentar la correspondencia `declaración JSX/TSX → consumidor/es → instancia/contexto → fila CSV`. Cotejar cabeceras, proveedores y casos condicionales manualmente.
2. Inventariar explícitamente tipos de opciones nominales como clientes, sedes, productos, ingredientes, lotes, conceptos, categorías, usuarios, medios, proveedores **solo cuando realmente existan** en `main`. No crear selectores de futuras tareas de microinsumos/compras.
3. Completar `NQP26-13_EXCLUSIONES.md`: botones, tarjetas, tabs, listas, selecciones temporales, importes y modos donde A–Z no aplica; explicar con evidencia.
4. Hacer recorrido **de solo lectura** y fixtures sintéticos por rutas/roles, incluir estados condicionales con y sin datos. Registrar casos no montados como límites, no como aprobación visual plena.
5. Validar que los CSV tengan ID único, archivo existente y número de filas coherente; cero contextos sin clasificación o marcar `PARCIAL` si no puede demostrarse.

## 5. Revisión, pruebas y gobernanza

1. Solicitar **review independiente sin contexto de implementación**: encontrar omisiones y falsos positivos, contrastar rutas, componentes reutilizados, orden semántico y CSV; registrar hallazgos por severidad y correcciones.
2. Ejecutar `npm run verify` y E2E completo después del build final (sin paralelizar comandos que alteren `dist-node`); registrar número exacto de aprobadas, TODO, fallidas, intentos fallidos y causas no demostradas.
3. Mantener I14–I19 como TODO si siguen aplicando. No retocar timeouts ni huellas por comodidad. Como NQP26-13 no cambia runtime, no alterar baseline ni pruebas semánticas del negocio.
4. Publicar **solo documentación** aprobada en el PR con el **número asignado realmente por GitHub**; jamás reservar o inventar número de PR. PR en borrador a `main` actual, sin merge. CI del SHA final obligatoria para declarar cierre.
5. Guardar todos los reportes/matriz/evidencia bajo la **raíz oficial**; versión segura y sintética en `app/docs/actualizacion-seguridad/`, si es compatible con AGENTS. Nunca versionar datos privados de negocio ni credenciales.
6. Al terminar entregar el informe, inventario CSV, exclusiones, conciliación, revisión independiente, matriz final, SHA y enlace PR, workflow CI del SHA final. Advertir visual/operativamente cualquier límite.

## 6. Resultado de NQP26-13

Aprobación **solo documental** del inventario y contrato de excepciones de UX-07. NQP26-14 requiere una orden y matriz nuevas, basadas en el CSV verificado: no iniciar 14 automáticamente ni activar reservas empresariales.

## 7. Restricciones absolutas

**No fusionar; no desplegar; no operar con datos empresariales reales; no habilitar reservas; no cambiar esquemas, API, maestros, historial, costos, ventas, nombres originales ni reglas de negocio.** No ejecutar cambios en `main` ni asumir permisos que no existen.
