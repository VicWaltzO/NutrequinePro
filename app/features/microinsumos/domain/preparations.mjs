import { microPhysicalStock } from "./stock-balances.mjs";
import { microAlerts } from "./alerts.mjs";
import { activeAssignment, assignedHundredths } from "./assignment-balances.mjs";
import { date, pick, requireValue, text } from "../../../shared/domain/core.mjs";
import { nucleusHundredths } from "../../../shared/domain/production-quantities.mjs";
import { MICRO_FAMILIES, microFormulaRequirement } from "./formulas.mjs";
import { canonicalCompositionHash } from "../../../shared/domain/micro-composition-hash.mjs";

function fields(value, keys) {
  requireValue(
    value && typeof value === "object" && !Array.isArray(value),
    "Datos de preparación inválidos.",
  );
  requireValue(
    Object.keys(value).every((key) => keys.includes(key)),
    "Campo de preparación no permitido.",
  );
}
function literal(value, label) {
  requireValue(typeof value === "string", `${label} debe ser texto explícito.`);
  return text(value, label);
}
// Private, explicit approval of an exact published recipe; no business defaults or seeds.
/** @param {unknown} value */
export function validatePreparationPolicies(value = []) {
  requireValue(Array.isArray(value) && value.length <= 1000, "Políticas de preparación inválidas.");
  const seen = new Set();
  return value.map((policy) => {
    fields(policy, ["formula_id", "family", "reference", "lines"]);
    const formula_id = literal(policy.formula_id, "Fórmula");
    requireValue(!seen.has(formula_id), "Política de fórmula duplicada.");
    seen.add(formula_id);
    requireValue(Object.hasOwn(MICRO_FAMILIES, policy.family), "Familia inválida.");
    requireValue(
      Array.isArray(policy.lines) && policy.lines.length > 0 && policy.lines.length <= 1000,
      "Política sin ingredientes válidos.",
    );
    const ingredients = new Set();
    const lines = policy.lines.map((line) => {
      fields(line, ["micro_ingredient_id", "dose_grams"]);
      const id = literal(line.micro_ingredient_id, "Microinsumo");
      requireValue(!ingredients.has(id), "Ingrediente de política duplicado.");
      ingredients.add(id);
      requireValue(
        Number.isSafeInteger(line.dose_grams) && line.dose_grams > 0 && line.dose_grams <= 1e12,
        "Dosis de política inválida.",
      );
      return { micro_ingredient_id: id, dose_grams: line.dose_grams };
    });
    return {
      formula_id,
      family: policy.family,
      reference: literal(policy.reference, "Referencia de autorización"),
      lines,
    };
  });
}
export function preparationAuthorization(s, formula, policies = []) {
  const policy = policies.find((p) => p.formula_id === formula.id && p.family === formula.family);
  const lines = s.microFormulaLines.filter((line) => line.formula_id === formula.id);
  return policy &&
    formula.published_at &&
    lines.length > 0 &&
    lines.length === policy.lines.length &&
    lines.every((line) =>
      policy.lines.some(
        (p) => p.micro_ingredient_id === line.micro_ingredient_id && p.dose_grams === line.dose_grams,
      ),
    )
    ? policy
    : null;
}
export function hasDatabaseAuthorization(s, formula, policies = []) {
  const source = s.config?.micro_authorization_source ?? "LEGACY";
  if (source === "CONFLICT") return false;
  const events = (s.microAuthorizations ?? []).filter((row) => row.formula_id === formula.id);
  const latest = events.at(-1);
  if (!latest || latest.decision !== "AUTHORIZE" || latest.family !== formula.family) return false;
  const lines = s.microFormulaLines.filter((line) => line.formula_id === formula.id);
  const currentHash = canonicalCompositionHash(formula, lines);
  const legacy = policies.find((row) => row.formula_id === formula.id && row.family === formula.family);
  if (source === "LEGACY" && legacy) {
    const matches =
      lines.length === legacy.lines.length &&
      lines.every((line) =>
        legacy.lines.some(
          (entry) =>
            entry.micro_ingredient_id === line.micro_ingredient_id && entry.dose_grams === line.dose_grams,
        ),
      );
    const legacyHash = canonicalCompositionHash(formula, legacy.lines);
    if (!matches || legacyHash !== latest.composition_hash) return false;
  }
  return (
    formula.published_at &&
    lines.length > 0 &&
    lines.every((line) =>
      s.microIngredients.some((item) => item.id === line.micro_ingredient_id && item.is_active),
    ) &&
    latest.composition_hash === currentHash
  );
}
export function microPreparationCreate({
  s,
  p,
  add,
  request_id,
  microPreparationPolicies,
  microLegacyPreparationPolicies = [],
}) {
  const source = s.config?.micro_authorization_source ?? "LEGACY";
  requireValue(
    s.config?.micro_authorization_source !== "CONFLICT",
    "AUTHORIZATION_MISMATCH: resuelva el conflicto entre políticas JSON y SQLite.",
  );
  fields(p, ["family", "formula_id", "nuclei", "date", "expected_revision"]);
  requireValue(
    Number.isSafeInteger(p.expected_revision) && p.expected_revision === s.revision,
    "Los datos cambiaron. Recargue antes de planificar.",
  );
  requireValue(Object.hasOwn(MICRO_FAMILIES, p.family), "Familia de núcleo inválida.");
  const formula = pick(s, "microFormulas", literal(p.formula_id, "Fórmula"));
  const head = s.microFormulaHeads.find((h) => h.family === p.family);
  requireValue(
    formula.family === p.family && formula.published_at && head?.active_formula_id === formula.id,
    "Seleccione la fórmula publicada activa de esta familia.",
  );
  requireValue(
    typeof request_id === "string" && request_id.length > 0 && request_id.length <= 100,
    "Falta identificador de operación.",
  );
  const dbEvents = (s.microAuthorizations ?? []).filter((row) => row.formula_id === formula.id);
  const latestDb = dbEvents.at(-1);
  const legacyPoliciesToCompare = source === "LEGACY" ? microLegacyPreparationPolicies : [];
  const legacy = legacyPoliciesToCompare.find(
    (row) => row.formula_id === formula.id && row.family === formula.family,
  );
  if (legacy && latestDb) {
    const lines = s.microFormulaLines.filter((line) => line.formula_id === formula.id);
    const matches =
      lines.length === legacy.lines.length &&
      lines.every((line) =>
        legacy.lines.some(
          (entry) =>
            entry.micro_ingredient_id === line.micro_ingredient_id && entry.dose_grams === line.dose_grams,
        ),
      );
    const legacyHash = canonicalCompositionHash(formula, legacy.lines);
    if (latestDb.decision === "AUTHORIZE" ? !matches || legacyHash !== latestDb.composition_hash : matches)
      requireValue(
        false,
        "AUTHORIZATION_MISMATCH: resuelva la discrepancia entre configuración heredada y SQLite.",
      );
  }
  const legacyPolicies = dbEvents.length ? [] : microPreparationPolicies;
  const approval = preparationAuthorization(s, formula, validatePreparationPolicies(legacyPolicies));
  const dbApproval =
    dbEvents.length > 0 && hasDatabaseAuthorization(s, formula, microLegacyPreparationPolicies);
  requireValue(approval || dbApproval, "Fórmula incompleta o sin política de autorización vigente.");
  const lines = s.microFormulaLines.filter((line) => line.formula_id === formula.id);
  requireValue(
    lines.every((line) => pick(s, "microIngredients", line.micro_ingredient_id).is_active),
    "La fórmula contiene microinsumos inactivos.",
  );
  requireValue(typeof p.nuclei === "string", "Cantidad de núcleos debe ser un decimal explícito.");
  const nuclei_hundredths = nucleusHundredths(p.nuclei);
  requireValue(nuclei_hundredths > 0, "Planifique al menos 0.01 núcleo.");
  microFormulaRequirement(lines, p.nuclei); // Validate exact range before persisting.
  return add("microPreparations", {
    family: p.family,
    formula_id: formula.id,
    nuclei_hundredths,
    date: date(literal(p.date, "Fecha")),
    status: "PENDING",
    authorization_reference: approval?.reference_hash ?? approval?.reference ?? `DB:${dbEvents.at(-1).id}`,
    request_id,
  }).id;
}
export function evaluatePreparation(s, order, evaluated_at) {
  const lines = s.microFormulaLines.filter((line) => line.formula_id === order.formula_id);
  const requirements = microFormulaRequirement(lines, String(order.nuclei_hundredths / 100));
  const assignment = activeAssignment(s, order.id);
  const items = requirements.map((requirement, i) => {
    const id = requirement.micro_ingredient_id;
    const { physical_hundredths: available, stock_source } = microPhysicalStock(s, id);
    const committed = assignedHundredths(s, id);
    const own = assignment
      ? (s.microAssignmentLines.find((l) => l.assignment_id === assignment.id && l.micro_ingredient_id === id)
          ?.quantity_hundredths ?? 0)
      : 0;
    const free = Math.max(0, available - committed);
    return {
      micro_ingredient_id: id,
      name: lines[i].name_snapshot,
      operational_id: lines[i].operational_id_snapshot,
      required_hundredths: requirement.grams_hundredths,
      physical_hundredths: available,
      assigned_hundredths: committed,
      own_assigned_hundredths: own,
      available_hundredths: free,
      missing_hundredths: Math.max(0, requirement.grams_hundredths - own - free),
      stock_source,
    };
  });
  let status = "PENDING";
  if (s.microSupersessions.some((e) => e.source_id === order.id)) status = "SUPERSEDED";
  if (s.microConfirmations.some((c) => c.preparation_id === order.id)) status = "CONFIRMED";
  return {
    id: order.id,
    status,
    confirmation_id: s.microConfirmations.find((c) => c.preparation_id === order.id)?.id ?? null,
    assignment_id: assignment?.id ?? null,
    assignment_status: assignment ? "ASSIGNED" : "UNASSIGNED",
    evaluated_at,
    revision: s.revision,
    sufficiency:
      items.length && items.every((item) => item.missing_hundredths === 0)
        ? "POTENTIALLY_RESUMABLE"
        : "MISSING",
    items,
  };
}
export function preparationOverview(s, policies, evaluated_at) {
  const orders = s.microPreparations.map((order) => evaluatePreparation(s, order, evaluated_at));
  const authorized = s.microFormulas.filter(
    (f) => preparationAuthorization(s, f, policies) || hasDatabaseAuthorization(s, f, policies),
  );
  return {
    alerts: microAlerts(s, authorized, orders),
    evaluated_at,
    revision: s.revision,
    authorizations: authorized.map((f) => ({
      formula_id: f.id,
      family: f.family,
    })),
    diagnostics: [],
    orders,
  };
}
