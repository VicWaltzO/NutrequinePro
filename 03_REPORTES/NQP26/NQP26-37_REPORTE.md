# NQP26-37 — Diagnóstico previo

Base verificada: origin/main ba3a675227e96c1669add42d996d8971053f8ab3. PR49 fusionado; HEAD 1a64032df418384dc36352f6968e1e337018d1b7. GitHub comentario 6907432488: code_review completed, has_any_findings=false, has_unresolved_findings=false. Worktree independiente; checkout original intacto.

Fuentes: ficha oficial NQP26-37, orden y 53 controles del ZIP; fuentes A/B del kit, R05 y R48; contratos NQP05/25/34/35 y pruebas existentes. La orden y controles son especificaciones subordinadas a la petición y a la ficha. Sin autorización de ampliar alcance, merge o despliegue.

## Diagnóstico antes de modificar código

El dispatcher contiene 55 comandos. assertCommandPermission niega VIEWER y mantiene una lista ADMIN; el resto pasa por omisión. POST /api/command autentica sesión y CSRF y comprueba permisos antes del store; runCommand vuelve a obtener actor activo y verifica permisos antes de replay y despacho. PRODUCTION_RECONCILE impone ADMIN en dominio; PRODUCTION_SAVE con confirm=true exige ADMIN. Las sustituciones exigen política privada exacta y consentimiento; la rectificación de núcleos exige actor activo ADMIN/OPERATOR; compras y rectificaciones requieren ADMIN. Reservas siguen desactivadas por guardCoverageMode.

La auditoría común añade autor, rol, fecha servidor, operación y entidad; store incorpora request_id y contrato de replay. Rectificaciones conservan correcciones antes/después y referencias mediante contratos y guardas SQLite existentes. No se justifica crear tablas, endpoints ni migraciones.

Decisión humana recibida en este chat: conservar CUSTOMER_DELETE para ADMIN y OPERATOR (borrado lógico auditado). Para otras acciones se preserva el permiso efectivo previo y las guardas de dominio; no se inventan concesiones.

Solución mínima propuesta: enumerar todos los comandos existentes con permisos explícitos y rechazar tipos desconocidos; incluir PRODUCTION_RECONCILE como ADMIN reflejando su guarda vigente. Añadir pruebas de correspondencia entre registro y política y matriz HTTP completa de rechazos con instantánea SQLite. Mantener payloads, snapshots históricos, replay, CAS, transacciones y migraciones.

Riesgos: alias de conciliación, confirmación por SAVE, sustitución interna publica fórmulas bajo autorización técnica y no debe confundirse con publicación maestra; no imponer ADMIN a esa llamada interna. No anticipar NQP38/39/40 ni habilitar I14–I19.

## Inventario previo completo

| Comando                       | ADMIN           | OPERATOR efectivo | VIEWER | Handler / guarda de dominio                          | Auditoría                                                                                             |
| ----------------------------- | --------------- | ----------------- | ------ | ---------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| MICRO_RECEIPT_RECTIFY         | SI condicionado | NO                | NO     | microReceiptRectify; invariantes de dominio          | audit.action=MICRO_RECEIPT_RECTIFY, entity_id, created_by, actor_role, created_at, request_id         |
| MICRO_PREPARATION_RECTIFY     | SI condicionado | SI condicionado   | NO     | microPreparationRectify; invariantes de dominio      | audit.action=MICRO_PREPARATION_RECTIFY, entity_id, created_by, actor_role, created_at, request_id     |
| COST_START                    | SI condicionado | NO                | NO     | commercialCostCommand; invariantes de dominio        | audit.action=COST_START, entity_id, created_by, actor_role, created_at, request_id                    |
| COST_RECOGNIZE                | SI condicionado | NO                | NO     | commercialCostCommand; invariantes de dominio        | audit.action=COST_RECOGNIZE, entity_id, created_by, actor_role, created_at, request_id                |
| COST_SETTLE                   | SI condicionado | NO                | NO     | commercialCostCommand; invariantes de dominio        | audit.action=COST_SETTLE, entity_id, created_by, actor_role, created_at, request_id                   |
| COST_ADJUST                   | SI condicionado | NO                | NO     | commercialCostCommand; invariantes de dominio        | audit.action=COST_ADJUST, entity_id, created_by, actor_role, created_at, request_id                   |
| MILL_COST_INPUT               | SI condicionado | SI condicionado   | NO     | millCostInputs; invariantes de dominio               | audit.action=MILL_COST_INPUT, entity_id, created_by, actor_role, created_at, request_id               |
| MILL_RECONCILE                | SI condicionado | SI condicionado   | NO     | millReconcile; invariantes de dominio                | audit.action=MILL_RECONCILE, entity_id, created_by, actor_role, created_at, request_id                |
| MILL_CLOSE                    | SI condicionado | SI condicionado   | NO     | millClose; invariantes de dominio                    | audit.action=MILL_CLOSE, entity_id, created_by, actor_role, created_at, request_id                    |
| JOURNEY_CREATE                | SI condicionado | SI condicionado   | NO     | journeyCreate; invariantes de dominio                | audit.action=JOURNEY_CREATE, entity_id, created_by, actor_role, created_at, request_id                |
| JOURNEY_LINK                  | SI condicionado | SI condicionado   | NO     | journeyLink; invariantes de dominio                  | audit.action=JOURNEY_LINK, entity_id, created_by, actor_role, created_at, request_id                  |
| MICRO_SUBSTITUTE              | SI condicionado | SI condicionado   | NO     | microSubstitute; autorización técnica privada        | audit.action=MICRO_SUBSTITUTE, entity_id, created_by, actor_role, created_at, request_id              |
| MICRO_ADOPT                   | SI condicionado | SI condicionado   | NO     | microAdopt; autorización técnica privada             | audit.action=MICRO_ADOPT, entity_id, created_by, actor_role, created_at, request_id                   |
| MICRO_GROUP_LINK              | SI condicionado | SI condicionado   | NO     | microGroupLink; autorización técnica privada         | audit.action=MICRO_GROUP_LINK, entity_id, created_by, actor_role, created_at, request_id              |
| MICRO_PREPARATION_CONFIRM     | SI condicionado | SI condicionado   | NO     | microPreparationConfirm; invariantes de dominio      | audit.action=MICRO_PREPARATION_CONFIRM, entity_id, created_by, actor_role, created_at, request_id     |
| MICRO_ASSIGN                  | SI condicionado | SI condicionado   | NO     | microAssign; invariantes de dominio                  | audit.action=MICRO_ASSIGN, entity_id, created_by, actor_role, created_at, request_id                  |
| MICRO_ASSIGNMENT_REVERSE      | SI condicionado | SI condicionado   | NO     | microAssignmentReverse; invariantes de dominio       | audit.action=MICRO_ASSIGNMENT_REVERSE, entity_id, created_by, actor_role, created_at, request_id      |
| MICRO_PREPARATION_CREATE      | SI condicionado | SI condicionado   | NO     | microPreparationCreate; autorización técnica privada | audit.action=MICRO_PREPARATION_CREATE, entity_id, created_by, actor_role, created_at, request_id      |
| MICRO_FORMULA_SAVE            | SI condicionado | NO                | NO     | microFormulaSave; invariantes de dominio             | audit.action=MICRO_FORMULA_SAVE, entity_id, created_by, actor_role, created_at, request_id            |
| MICRO_FORMULA_ACTIVATE        | SI condicionado | NO                | NO     | microFormulaActivate; invariantes de dominio         | audit.action=MICRO_FORMULA_ACTIVATE, entity_id, created_by, actor_role, created_at, request_id        |
| MICRO_RECEIPT_SAVE            | SI condicionado | NO                | NO     | operationalSave; invariantes de dominio              | audit.action=MICRO_RECEIPT_SAVE, entity_id, created_by, actor_role, created_at, request_id            |
| MICRO_PURCHASE_SAVE           | SI condicionado | NO                | NO     | historicalSave; invariantes de dominio               | audit.action=MICRO_PURCHASE_SAVE, entity_id, created_by, actor_role, created_at, request_id           |
| MICRO_PURCHASE_CANCEL         | SI condicionado | NO                | NO     | historicalCancel; invariantes de dominio             | audit.action=MICRO_PURCHASE_CANCEL, entity_id, created_by, actor_role, created_at, request_id         |
| MICRO_SAVE                    | SI condicionado | NO                | NO     | microSave; invariantes de dominio                    | audit.action=MICRO_SAVE, entity_id, created_by, actor_role, created_at, request_id                    |
| MICRO_OPEN                    | SI condicionado | NO                | NO     | microOpen; invariantes de dominio                    | audit.action=MICRO_OPEN, entity_id, created_by, actor_role, created_at, request_id                    |
| MICRO_CORRECT                 | SI condicionado | NO                | NO     | microCorrect; invariantes de dominio                 | audit.action=MICRO_CORRECT, entity_id, created_by, actor_role, created_at, request_id                 |
| SALE_COVERAGE_ADOPT           | SI condicionado | NO                | NO     | saleCoverageAdopt; invariantes de dominio            | audit.action=SALE_COVERAGE_ADOPT, entity_id, created_by, actor_role, created_at, request_id           |
| SALE_DELIVERY_DATE_UPDATE     | SI condicionado | NO                | NO     | saleDeliveryDateUpdate; invariantes de dominio       | audit.action=SALE_DELIVERY_DATE_UPDATE, entity_id, created_by, actor_role, created_at, request_id     |
| CUSTOMER_SAVE                 | SI condicionado | SI condicionado   | NO     | customerSave; invariantes de dominio                 | audit.action=CUSTOMER_SAVE, entity_id, created_by, actor_role, created_at, request_id                 |
| CUSTOMER_SITES_SAVE           | SI condicionado | SI condicionado   | NO     | customerSitesSave; invariantes de dominio            | audit.action=CUSTOMER_SITES_SAVE, entity_id, created_by, actor_role, created_at, request_id           |
| SITE_SAVE                     | SI condicionado | SI condicionado   | NO     | customerSave; invariantes de dominio                 | audit.action=SITE_SAVE, entity_id, created_by, actor_role, created_at, request_id                     |
| PRODUCT_SAVE                  | SI condicionado | NO                | NO     | customerSave; invariantes de dominio                 | audit.action=PRODUCT_SAVE, entity_id, created_by, actor_role, created_at, request_id                  |
| INGREDIENT_SAVE               | SI condicionado | NO                | NO     | customerSave; invariantes de dominio                 | audit.action=INGREDIENT_SAVE, entity_id, created_by, actor_role, created_at, request_id               |
| CUSTOMER_DELETE               | SI condicionado | SI condicionado   | NO     | customerDelete; invariantes de dominio               | audit.action=CUSTOMER_DELETE, entity_id, created_by, actor_role, created_at, request_id               |
| FORMULA_SAVE                  | SI condicionado | SI condicionado   | NO     | formulaSave; invariantes de dominio                  | audit.action=FORMULA_SAVE, entity_id, created_by, actor_role, created_at, request_id                  |
| PRODUCTION_SAVE               | SI condicionado | SI condicionado   | NO     | productionSave; confirm=true ADMIN                   | audit.action=PRODUCTION_SAVE, entity_id, created_by, actor_role, created_at, request_id               |
| PRODUCTION_CONFIRM            | SI condicionado | NO                | NO     | productionConfirm; invariantes de dominio            | audit.action=PRODUCTION_CONFIRM, entity_id, created_by, actor_role, created_at, request_id            |
| PRODUCTION_RECONCILE          | SI condicionado | NO                | NO     | productionReconcile; ADMIN en dominio                | audit.action=PRODUCTION_RECONCILE, entity_id, created_by, actor_role, created_at, request_id          |
| PRODUCTION_CORRECT            | SI condicionado | NO                | NO     | productionReconcile; invariantes de dominio          | audit.action=PRODUCTION_CORRECT, entity_id, created_by, actor_role, created_at, request_id            |
| PRODUCTION_CORRECT_QUANTITIES | SI condicionado | NO                | NO     | productionCorrectQuantities; invariantes de dominio  | audit.action=PRODUCTION_CORRECT_QUANTITIES, entity_id, created_by, actor_role, created_at, request_id |
| PRODUCTION_CLOSE              | SI condicionado | NO                | NO     | productionClose; invariantes de dominio              | audit.action=PRODUCTION_CLOSE, entity_id, created_by, actor_role, created_at, request_id              |
| PRODUCTION_CANCEL             | SI condicionado | NO                | NO     | productionCancel; invariantes de dominio             | audit.action=PRODUCTION_CANCEL, entity_id, created_by, actor_role, created_at, request_id             |
| SALE_SAVE                     | SI condicionado | SI condicionado   | NO     | saleSave; invariantes de dominio                     | audit.action=SALE_SAVE, entity_id, created_by, actor_role, created_at, request_id                     |
| SALE_DELIVER                  | SI condicionado | SI condicionado   | NO     | saleDeliver; invariantes de dominio                  | audit.action=SALE_DELIVER, entity_id, created_by, actor_role, created_at, request_id                  |
| PAYMENT_CREATE                | SI condicionado | SI condicionado   | NO     | paymentCreate; invariantes de dominio                | audit.action=PAYMENT_CREATE, entity_id, created_by, actor_role, created_at, request_id                |
| PAYMENT_APPLY_CREDIT          | SI condicionado | SI condicionado   | NO     | paymentApplyCredit; invariantes de dominio           | audit.action=PAYMENT_APPLY_CREDIT, entity_id, created_by, actor_role, created_at, request_id          |
| PAYMENT_REVERSE               | SI condicionado | NO                | NO     | paymentReverse; invariantes de dominio               | audit.action=PAYMENT_REVERSE, entity_id, created_by, actor_role, created_at, request_id               |
| SALE_CORRECT                  | SI condicionado | NO                | NO     | saleCorrect; invariantes de dominio                  | audit.action=SALE_CORRECT, entity_id, created_by, actor_role, created_at, request_id                  |
| SALE_CANCEL                   | SI condicionado | NO                | NO     | saleCancel; invariantes de dominio                   | audit.action=SALE_CANCEL, entity_id, created_by, actor_role, created_at, request_id                   |
| RETURN_CREATE                 | SI condicionado | SI condicionado   | NO     | returnCreate; invariantes de dominio                 | audit.action=RETURN_CREATE, entity_id, created_by, actor_role, created_at, request_id                 |
| EXPENSE_CREATE                | SI condicionado | SI condicionado   | NO     | expenseCreate; invariantes de dominio                | audit.action=EXPENSE_CREATE, entity_id, created_by, actor_role, created_at, request_id                |
| EXPENSE_CANCEL                | SI condicionado | NO                | NO     | expenseCancel; invariantes de dominio                | audit.action=EXPENSE_CANCEL, entity_id, created_by, actor_role, created_at, request_id                |
| INVENTORY_ADJUST              | SI condicionado | NO                | NO     | inventoryAdjust; invariantes de dominio              | audit.action=INVENTORY_ADJUST, entity_id, created_by, actor_role, created_at, request_id              |
| CONFIG_SAVE                   | SI condicionado | NO                | NO     | configSave; invariantes de dominio                   | audit.action=CONFIG_SAVE, entity_id, created_by, actor_role, created_at, request_id                   |
| USER_SAVE                     | SI condicionado | NO                | NO     | userSave; invariantes de dominio                     | audit.action=USER_SAVE, entity_id, created_by, actor_role, created_at, request_id                     |

Las autorizaciones de esta tabla no sustituyen validaciones de referencias, saldos, versiones, cierres ni feature flags. SALE_COVERAGE_ADOPT permanece inaccesible con reservas desactivadas. Otros endpoints: GET de estado/micropreparaciones/valoración y documentos requieren sesión; credenciales y respaldo/restauración exigen ADMIN en servidor. UI usa controles de escritura y proyecciones por rol; se verificará mediante E2E.

## Validación y entrega

La matriz explícita cubre los 55 handlers y preserva los permisos efectivos previos. PRODUCTION_RECONCILE queda explícitamente ADMIN reflejando su guarda de dominio existente; no se amplían las facultades del operador. CUSTOMER_DELETE conserva ambos roles por decisión humana expresa. Se rechazan tipos desconocidos antes de ejecutar handlers. La auditoría y sus contratos antes/después, referencias, replay, CAS y persistencia no se reescriben.

`npm.cmd run verify` final completo: 773 pruebas, 767 PASS, 0 FAIL, 6 TODO históricos I14–I19 sin habilitar. Tres chequeos TypeScript, lint, formato, build y auditoría de distribución PASS: 2126 archivos, 69 paquetes runtime, 0 archivos privados.

La prueba HTTP nueva compara todas las tablas de negocio de SQLite después de cada rechazo; recorre denegaciones de los 55 comandos para VIEWER y administrativas para OPERATOR, 401/403/409/422, CSRF, sesión desactivada, GET puro, autor/rol/fecha/operación, replay y borrado lógico auditado. Sustituciones exigen aprobación técnica exacta; ADMIN/OPERATOR mantienen guardas de dominio. Los casos positivos completos están distribuidos en las suites existentes, no se afirma un caso HTTP positivo nuevo por cada handler.

Regresiones completas: T01, sustituciones NQP25, rectificaciones NQP34 y compras NQP35/HF01; CAS multiproceso con ID igual/distinto, actor incorrecto en operaciones sensibles, rollback SQLite tardío, importaciones adulteradas, FK y backup/restauración. Para comandos generales se preserva el contrato de replay por actor; las operaciones sensibles conservan la protección global existente. No se amplía esa política transversal.

Las trece migraciones 0000–0012 coinciden byte a byte con origin/main; hashes en evidencia. El ZIP de entrada interno pasó 8/8 hashes. Inventario ampliado en command-inventory.csv de evidencia: archivos dominio, consumidores UI, pruebas y ruta HTTP por comando.

Revisión independiente sin contexto previo: 421 comprobaciones adversariales propias y revalidación de regex, sin hallazgos P0–P2 en el alcance revisado; límites en acta separada. El hash del módulo de permisos coincide con el revisado. Dos ciclos automáticos de dos permitidos: expectativa de test 401→403 para sesión de usuario desactivado; regex de dos espacios expresada mediante {2} por lint. Sin correcciones funcionales ni tercer ciclo. Se conserva el log del verify previo detenido en lint.

E2E global final después del build: 58/58 PASS, 0 FAIL, Chrome instalado. Incluye ADMIN/OPERATOR/VIEWER, sustituciones, rectificaciones, compras/HF01, rollback sin efectos, replay, teclado y vistas 1440/390 claro/oscuro. Cuatro capturas sintéticas de rectificación revisadas visualmente: legibles, sin recortes ni superposición; evidencia fuera de Git.

Publicación: PR independiente en borrador hacia main; URL, SHA final y resultados de ambas CI se consignan en los cuatro entregables oficiales locales. Este resumen público no incluye ZIP, capturas, bases ni configuración privada. Sin merge ni despliegue. La integración queda pendiente de revisión técnica posterior y autorización humana expresa.

## Cierre oficial NQP26-37

SHA final: `749d53bd225c94608779b6a550bdc844017c7653`. [PR #50 en borrador](https://github.com/VicWaltzO/NutrequinePro/pull/50), abierto, sin merge. Rama sincronizada con origin; árbol limpio.

Ambas CI SUCCESS sobre el mismo SHA, con verify y E2E aprobados: https://github.com/VicWaltzO/NutrequinePro/actions/runs/43812090543, https://github.com/VicWaltzO/NutrequinePro/actions/runs/43812025281.

53 controles complementarios acreditados en la matriz, con los límites de alcance y procedencia detallados. El inventario completo de 55 comandos, archivos, UI, pruebas y auditoría está dentro del ZIP. Las cuatro capturas son sintéticas. Los logs locales temporales ya no estaban disponibles al continuar; se incluyen logs remotos del mismo SHA, sin atribuirles origen local. El acta independiente versionada permanece disponible; su copia temporal de prueba no.

No se fusionó ni desplegó ni se usaron bases empresariales reales. I14–I19 siguen desactivadas. Integración pendiente de revisión técnica posterior y autorización humana expresa.
