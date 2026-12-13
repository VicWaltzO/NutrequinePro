# NQP26-22 — ORDEN DE EJECUCIÓN PARA CODEX

**Resultado esperado:** compras **operativas posteriores al corte** de microinsumos, con comprobante multirrenglón y **un solo gasto por factura**, recepción física y valoración exacta transaccionales. **Prioridad P1**. **50 controles** de aceptación adjuntos, inicialmente pendientes.

## 0. Precondiciones verificables

1. Leer íntegramente el paquete, especialmente esta orden, matriz, `Kit/02_TAREAS/NQP26-22.md` incluida en evidencias, contratos reales NQP26-21 y NQP26-23, AGENTS raíz/app y fuentes A/B (R29–R31, R49–R50, R53). Priorizar la ficha del proyecto y el negocio ante ambigüedad; no inventar campos contables.
2. **Reconsultar GitHub ahora.** En la revisión 2026-11-08, PR **#33 y #34 ya aparecen fusionados**, `main`=`6e17ade3df3f115ff2f4942fb26e57668868ecd0`. La entrega de NQP26-23 decía draft, pero quedó desactualizada. Crear worktree aislado sobre `origin/main` vigente, **NO** apilar automáticamente en ramas de #33/#34. No fusionar otros PR.
3. Inspeccionar `features/microinsumos/domain/valuation.mjs`, `historical-purchases.mjs`, `commands.mjs`, `app/lib/state-schema.mjs`, `app/db/schema.ts`, `app/drizzle`, `application-store.mjs`, `expenses`, `balanceSummary`, permisos, UI y auditoría. Documentar brecha concreta antes de editar.
4. Leer contrato del motor: gramos enteros, costo total en céntimos, racionales JSON con BigInt, eventos `RECEIPT` y `ISSUE`, libro versionado, límites representables y replay. El arnés `tests/helpers/valuation-sqlite.mjs` **NO puede ser usado como persistencia productiva**.

## 1. Arquitectura obligatoria

**Separar tres ejes**:

- **Apertura de stock** NQP26-20: cantidad física de la fecha de corte y costo conocido/desconocido.
- **Compra histórica NQP26-21**: comprobante económico con fecha anterior o igual al corte; **no recibe mercancía**, no altera costo promedio, no crea movimientos físicos.
- **Compra operativa NQP26-22**: fecha posterior al corte individual; crea recepción física **una sola vez**, actualiza valor/costo promedio de cada microinsumo, registra un gasto por factura y deja auditoría y trazabilidad de sus líneas.

El flujo mínimo atómico:

```mermaid
flowchart TD
  A[Factura nueva al contado] --> B{Identidad / duplicado / cortes por línea}
  B -- inválido --> X[422 / ninguna escritura]
  B -- válido --> C[Validar todos los importes y saldos]
  C --> D[Transacción SQLite única + CAS]
  D --> E[Cabecera y renglones]
  D --> F[1 gasto de compra]
  D --> G[1 RECEIPT por artículo en libro duradero]
  E --> H[Auditoría vinculada]
  F --> H
  G --> H
  H --> I[Commit único; stock y valoración actualizados]
```

### Diseño de persistencia

- **Crear modelo duradero propio** para libros/eventos de valoración por microinsumo y recepción, con FK, unicidad y aislamiento. No almacenar un libro de producción en filas `audit` como el arnés sintético; se permite una migración aditiva real de código, probada en copia sintética desde migración 0002. Mantener intactas migraciones anteriores y datos históricos.
- Un comprobante puede tener **N renglones**; se genera exactamente **un gasto** por factura, nunca N gastos. La relación cabecera–renglones–gasto–eventos debe ser inequívoca y durable. El mismo comprobante no puede duplicarse cruzando el flujo histórico y el operativo, aunque ambas tablas tengan unicidad independiente.
- Usar la transacción SQLite del `application-store` y control de revisión/CAS, `request_id` global, versiones e identidad documental normalizada. Un error en el último renglón debe revertir **todos** los efectos de las líneas anteriores, gasto, libro y auditoría. Bajo concurrencia solo una compra prevalece.
- `MICRO_CORRECT` debe rechazarse si el insumo ya posee eventos RECEIPT/ISSUE aceptados en libro; no alterar precios/saldos retrospectivamente. Una corrección/anulación posterior de compra confirmada pertenece a NQP26-35, no se improvisa una reversión destructiva.
- **Separación patrimonial:** no mezclar `microIngredients` con `ingredients`, ni crear movimientos de terminado al recibir microinsumos, ni imputar gastos al costo de producción/venta histórica.

## 2. Reglas de compra y costo

1. Compra al contado **PEN**. No implementar crédito, pagos parciales ni cuentas por pagar. Comprobante documentado con proveedor, fecha, referencia, fuente/observaciones y precio/importe **por cada microinsumo**.
2. Entrada en kg con precisión hasta 0,001 kg (persistencia en gramos enteros). Cada cantidad positiva debe ser **posterior al corte individual** y cronológicamente compatible con el último evento del libro; cualquier mezcla inválida rechaza la factura **entera**. No importar compras históricas como entradas.
3. Los importes de factura, descuentos y precios siguen comprobantes válidos, **sin asignaciones ficticias**. Definir regla explícita y verificada para descuentos reales multirrenglón y su reflejo en costo de recepción, preservando el gasto total pagado. No asignar un descuento ambiguo arbitrariamente. Gramos y céntimos exactos.
4. `RECEIPT.total_cost_cents` deberá excluir flete; el valor reconocido debe conciliar con el desembolso por insumos según datos probados. El **flete** se registra, si corresponde, como gasto `LOGISTICS` independiente; no capitalizarlo ni repartirlo en el promedio.
5. Apertura **positiva** con `unit_cost_cents=null` bloquea RECEIPT/ISSUE hasta corrección verificada anterior al primer evento. `S/0.00` comprobado no es `null`. No derivar costos desde `known_price_per_kg`, nombres, fórmulas, compras históricas o supuestos.
6. Ejemplo test: 5 kg a S/2/kg + recepción 5 kg a S/4/kg → **10 kg / S/30 / S/3 por kg**. Otro micro de la misma factura recibe su costo sin mezclar promedios. Si falla ese segundo renglón, el primer micro y el gasto tampoco cambian.
7. Emplear la API pura actual sin alterar aritmética racional, snapshots, carry acumulado ni redondeo por transacción. Preservar gastos e inventarios de otras áreas. No implementar todavía consumo automático de NQP26-28 ni reescribir costos cerrados.

## 3. Interfaz y validación

- Agregar el flujo **«Compras operativas»** bajo Inventario → Microinsumos, visual y semánticamente **distinto** de «Compras históricas documentales». Fecha, referencia, proveedor, varias líneas editables, precio por línea, importe, estado y confirmación explícita de recepción/compra. Selectores nominales orden A–Z.
- ADMIN escribe según política actual; OPERATOR/VIEWER consultan. Mantener etiquetas, foco visible, teclado, estados vacíos, errores concisos, claro/oscuro, escritorio 1440 y móvil emulado 390. No aprovechar para reestructurar secciones ajenas ni realizar retoques UX pendientes de autorización.
- Ejecutar `npm.cmd run verify`, `npm.cmd run test:e2e`, chequeos TypeScript/lint/formato/build; pruebas directas dominio, HTTP 401/403/422, SQLite transacciones/CAS, migración desde 0002, respaldo/restauración, integración del gasto y revisión independiente. Baseline 524 PASS+6 TODO y E2E44/44; agregar tests sin ocultar regresiones.
- Independiente ejecuta pruebas propias de **doble gasto, doble recepción, segundo renglón inválido, fecha cruzada, descontado, carry, bloqueo de apertura y modificación de gasto vinculado**. Cerrar P0–P2; cotejar CI push y PR en SHA final exacto.

## 4. Límites absolutos y entregables

**NO** fusionar, desplegar, usar datos reales, activar reservas I14–I19, cargar las recetas comerciales o modificar registros/productos históricos. Nada de crédito, compensaciones de compras o consumos de núcleos.

Carpeta oficial:

`C:\Users\vicve\Documents\ChatGPT\Nutrequine Pro\Actualizacion_2026-10-24_Codex`

**Exactamente 4 entregables** con prefijo `NQP26-22_`:

- `03_REPORTES/NQP26-22_REPORTE.md`
- `03_REPORTES/NQP26-22_MATRIZ.csv` (50 controles completos)
- `04_EVIDENCIAS/NQP26-22_EVIDENCIAS.zip` (CI, logs, migraciones sintéticas, capturas, acta, manifiesto de hashes)
- `05_BITACORA/NQP26-22_ORDEN_CODEX.md` (copia de la orden, decisiones y commits)

**Flujo:** implementar → pruebas → code review distinto → correcciones → verificación técnica ChatGPT → **aprobación expresa del usuario** → integración autorizada. No asumir que los merges anteriores #33/#34 autorizan futuros merges.

## 5. PROMPT DE EJECUCIÓN PARA CODEX (copiable)

Lee los cuatro archivos del paquete y la ficha oficial incluida en evidencias. NQP26-22 requiere compras operativas multirrenglón al contado con un único gasto y recepción real por microinsumo usando motor exacto NQP26-23. Reconsulta origin/main: #33/#34 ya se fusionaron según cotejo del 8-nov; trabaja desde main actualizado, no apilado obsoleto. Diseña persistencia real propia (no audit sintética), migración aditiva, una transacción por factura con todos los renglones, gasto, libro de valoración y auditoría; comprueba claves documentales entre histórico/operativo, `request_id`, fechas de corte, correcciones de apertura, descuentos explícitos, flete independiente y stock/costo promedio. Conserva históricos y seis TODO. Ejecuta 50 controles, verify, E2E, revisión independiente y ambas CI del SHA final. Entrega solo cuatro NQP26-22_ en rutas oficiales y abre PR **borrador, sin fusionar ni desplegar**. No utilices datos reales ni actives reservas.
## Decisiones de ejecución NQP26-22

2026-11-08: GitHub confirmó #33/#34 fusionados; base origin/main 6e17ade3. El paquete registra una observación de gobernanza por integración anterior a su revisión. Esta ejecución no autoriza ni realiza integración: se abrirá exclusivamente PR draft pendiente de revisión ChatGPT y aprobación expresa.

Worktree independiente: C:\Users\vicve\.codex\worktrees\nqp26-22-compras\Nutrequine Pro; rama codex/nqp26-22-compras. Cambios locales originales ajenos conservados.

Sección de diagnóstico/reversión escrita en reporte ANTES de editar esquema. Persistencia propia de cuatro tablas, transacción batch/CAS existente, motor puro intacto. Descuentos explícitos por línea con conciliación; cero monetario documentado permitido. Flete solo gasto LOGISTICS externo. Confirmado inmutable, sin correcciones NQP35/consumos NQP28/reservas. DRAFT completo validado sin efectos; confirmación exige recepción y revisión de gastos previos. Se rechaza candidato de gasto coincidente hasta revisión de procedencia.

Revisión independiente separada: dos P2 corregidos (índices Drizzle/snapshot y replay entre creador del borrador y confirmante). Pruebas propias adicionales SQL directo y dos administradores. Sin P0-P2 abiertos confirmados en acta.

Intentos iniciales conservados: falta navegador headless local (se seleccionó Chrome instalado); E2E debía abrir detalle del borrador; se detectó interferencia al ejecutar E2E mientras pruebas de distribución cambiaban binarios de ensayo. La validación final se ejecuta verify → build final → E2E en secuencia. Regresión inicial detectó fixtures con conteos/migración ordinal antiguos: se actualizaron sin eliminar aserciones ni seis TODO. No se interpretaron esos intentos fallidos como aprobación.

En espera de verificación final y CI exactas. No merge, no despliegue, no bases empresariales.

## Cierre técnico final

Commit `bc6182dd886f2bddf5f306e5c89224f8b652f90c`; rama codex/nqp26-22-compras sincronizada. PRdraft https://github.com/VicWaltzO/NutrequinePro/pull/35. Verify EXIT0, E2E final EXIT 0 / 45 PASS; revisión propia 6/6 y revisión visual independiente. CI push/PR del mismo SHA completed/success.50 controles APROBADO. Sin P0–P2 abiertos; P3 visual opcional documentado. Sin merge/despliegue/datos reales/reservas/consumo28. Revisión ChatGPT y aprobación del usuario pendientes.

La ampliación E2E detectó selector ambiguo por aviso y notificación; se limitó al primer alert coincidente y se repitió E2E completo. Logs de intentos preservados. El caso de lectura usa cuentas independientes: no degrada el último administrador con credenciales.

CI pull_request: run 42524012584, job 128863435343, https://github.com/VicWaltzO/NutrequinePro/actions/runs/42524012584.

CI push: run 42523946606, job 128863236646, https://github.com/VicWaltzO/NutrequinePro/actions/runs/42523946606.
