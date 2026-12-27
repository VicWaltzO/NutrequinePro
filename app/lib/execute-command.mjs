import { microReceiptRectify } from "../features/microinsumos/domain/purchase-rectifications.mjs";
import { microPreparationRectify } from "../features/microinsumos/domain/rectifications.mjs";
import {
  commercialCostCommand,
  captureCommercialCosts,
} from "../features/inventario/domain/commercial-cost.mjs";
import { assertPhysicalUnitWeight } from "../features/inventario/domain/stock.mjs";
import { millCostInputs } from "../features/produccion/domain/mill-cost.mjs";
import { millClose } from "../features/produccion/domain/mill-close.mjs";
import { millReconcile } from "../features/produccion/domain/mill-charge.mjs";
import { journeyCreate, journeyLink } from "../features/produccion/domain/journeys.mjs";
import {
  microSubstitute,
  microAdopt,
  microGroupLink,
} from "../features/microinsumos/domain/substitutions.mjs";
import { microPreparationConfirm } from "../features/microinsumos/domain/confirmations.mjs";
import { microAssign, microAssignmentReverse } from "../features/microinsumos/domain/assignments.mjs";
import { microPreparationCreate } from "../features/microinsumos/domain/preparations.mjs";
import { microFormulaSave, microFormulaActivate } from "../features/microinsumos/domain/formulas.mjs";
import { historicalSave, historicalCancel } from "../features/microinsumos/domain/historical-purchases.mjs";
import { microSave, microOpen, microCorrect } from "../features/microinsumos/domain/commands.mjs";
import { fail, safe, scaled } from "../shared/domain/core.mjs";
import { nucleusHundredths } from "../shared/domain/production-quantities.mjs";
import { saleSummary } from "../features/ventas/domain/summary.mjs";
import { TABLES } from "./state-schema.mjs";
import { customerSave, configSave, userSave } from "../features/configuracion/domain/commands.mjs";
import { customerDelete } from "../features/clientes/domain/commands.mjs";
import { customerSitesSave } from "../features/clientes/domain/sites.mjs";
import {
  formulaSave,
  productionSave,
  productionConfirm,
  productionReconcile,
  productionCorrectQuantities,
  productionClose,
  productionCancel,
} from "../features/produccion/domain/commands.mjs";
import {
  saleSave,
  saleDeliveryMethodUpdate,
  saleDeliver,
  saleCorrect,
  saleCancel,
  returnCreate,
} from "../features/ventas/domain/commands.mjs";
import { paymentCreate, paymentApplyCredit, paymentReverse } from "../features/cobranza/domain/commands.mjs";
import { expenseCreate, expenseCancel } from "../features/gastos/domain/commands.mjs";
import { inventoryAdjust } from "../features/inventario/domain/commands.mjs";
import { createPaymentOperations } from "../features/cobranza/domain/operations.mjs";
import { createSaleOperations } from "../features/ventas/domain/operations.mjs";
import { createProductionOperations } from "../features/produccion/domain/operations.mjs";
import { createCommandContext } from "./command-context.mjs";
import { assertCommandPermission } from "../shared/domain/permissions.mjs";
import { validateMasterCommand } from "./master-command-contracts.mjs";
import {
  guardCoverageMode,
  allocatePendingCoverage,
  assertCoverageIntegrity,
} from "../features/ventas/domain/coverage.mjs";
import { saleDeliveryDateUpdate } from "../features/ventas/domain/update-delivery-date.mjs";
import { saleCoverageAdopt } from "../features/ventas/domain/adopt-coverage.mjs";
import { operationalSave } from "../features/microinsumos/domain/operational-purchases.mjs";
import { decideMicroAuthorization } from "../features/microinsumos/domain/configuration-import.mjs";
const handlers = {
  MICRO_RECEIPT_RECTIFY: microReceiptRectify,
  MICRO_PREPARATION_RECTIFY: microPreparationRectify,
  COST_START: commercialCostCommand,
  COST_RECOGNIZE: commercialCostCommand,
  COST_SETTLE: commercialCostCommand,
  COST_ADJUST: commercialCostCommand,
  MILL_COST_INPUT: millCostInputs,
  MILL_RECONCILE: millReconcile,
  MILL_CLOSE: millClose,
  JOURNEY_CREATE: journeyCreate,
  JOURNEY_LINK: journeyLink,
  MICRO_SUBSTITUTE: microSubstitute,
  MICRO_ADOPT: microAdopt,
  MICRO_GROUP_LINK: microGroupLink,
  MICRO_PREPARATION_CONFIRM: microPreparationConfirm,
  MICRO_ASSIGN: microAssign,
  MICRO_ASSIGNMENT_REVERSE: microAssignmentReverse,
  MICRO_PREPARATION_CREATE: microPreparationCreate,
  MICRO_FORMULA_SAVE: microFormulaSave,
  MICRO_FORMULA_ACTIVATE: microFormulaActivate,
  MICRO_FORMULA_AUTHORIZE: (context) => decideMicroAuthorization(context, "AUTHORIZE"),
  MICRO_FORMULA_REVOKE: (context) => decideMicroAuthorization(context, "REVOKE"),
  MICRO_RECEIPT_SAVE: operationalSave,
  MICRO_PURCHASE_SAVE: historicalSave,
  MICRO_PURCHASE_CANCEL: historicalCancel,
  MICRO_SAVE: microSave,
  MICRO_OPEN: microOpen,
  MICRO_CORRECT: microCorrect,
  SALE_COVERAGE_ADOPT: saleCoverageAdopt,
  SALE_DELIVERY_DATE_UPDATE: saleDeliveryDateUpdate,
  SALE_DELIVERY_METHOD_UPDATE: saleDeliveryMethodUpdate,
  CUSTOMER_SAVE: customerSave,
  CUSTOMER_SITES_SAVE: customerSitesSave,
  SITE_SAVE: customerSave,
  PRODUCT_SAVE: customerSave,
  INGREDIENT_SAVE: customerSave,
  CUSTOMER_DELETE: customerDelete,
  FORMULA_SAVE: formulaSave,
  PRODUCTION_SAVE: productionSave,
  PRODUCTION_CONFIRM: productionConfirm,
  PRODUCTION_RECONCILE: productionReconcile,
  PRODUCTION_CORRECT: productionReconcile,
  PRODUCTION_CORRECT_QUANTITIES: productionCorrectQuantities,
  PRODUCTION_CLOSE: productionClose,
  PRODUCTION_CANCEL: productionCancel,
  SALE_SAVE: saleSave,
  SALE_DELIVER: saleDeliver,
  PAYMENT_CREATE: paymentCreate,
  PAYMENT_APPLY_CREDIT: paymentApplyCredit,
  PAYMENT_REVERSE: paymentReverse,
  SALE_CORRECT: saleCorrect,
  SALE_CANCEL: saleCancel,
  RETURN_CREATE: returnCreate,
  EXPENSE_CREATE: expenseCreate,
  EXPENSE_CANCEL: expenseCancel,
  INVENTORY_ADJUST: inventoryAdjust,
  CONFIG_SAVE: configSave,
  USER_SAVE: userSave,
};
export function executeCommand(original, command, actor, clock = new Date().toISOString(), options = {}) {
  const state = structuredClone(original);
  const { type, payload: payload = {} } = command;
  assertCommandPermission(actor, type);
  guardCoverageMode(state, type, options.partialReservations === true);
  validateMasterCommand(state, type, payload);
  const context = createCommandContext(state, type, payload, actor, clock, {
    ...options,
    request_id: command.request_id,
  });
  Object.assign(
    context,
    createPaymentOperations(context),
    createSaleOperations(context),
    createProductionOperations(context),
  );
  const { add } = context;
  const refresh = () => {
    for (const sale of state.sales) {
      sale.financial_status = saleSummary(state, sale).financial_status;
    }
  };
  const handler = Object.hasOwn(handlers, type) ? handlers[type] : null;
  if (!handler) fail("Operación desconocida.");
  const result = handler(context);
  if (context.partialReservations) {
    const changedInventory = state.inventoryMovements.length !== original.inventoryMovements.length;
    if (changedInventory) allocatePendingCoverage(context);
    assertCoverageIntegrity(state);
  }
  assertPhysicalUnitWeight(original, state);
  captureCommercialCosts(original, context);
  for (const table of TABLES)
    for (const row of state[table])
      for (const [field, value] of Object.entries(row)) {
        if (typeof value !== "number") continue;
        if (table === "productionProducts" && field === "nuclei_count") nucleusHundredths(value);
        else if (table === "productionCosts" && row.category === "NUCLEUS" && field === "quantity")
          scaled(value);
        else if (["microIssues", "microAssignmentLines"].includes(table) && field.endsWith("hundredths")) {
          if (!Number.isSafeInteger(value) || value < 0 || value > 1e14)
            fail("Cantidad centesimal fuera de rango.");
        } else safe(value);
      }
  if (!type.startsWith("MICRO_")) refresh();
  add("audit", {
    action: type,
    entity_id: result,
    payload: structuredClone(payload),
    actor_name: actor.name,
    actor_role: actor.role,
  });
  state.revision++;
  return { state: state, result };
}
