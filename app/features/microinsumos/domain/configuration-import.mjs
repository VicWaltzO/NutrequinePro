import { canonicalCompositionHash, sha256 } from "../../../shared/domain/micro-composition-hash.mjs";
import { microFormulaRequirement, MICRO_FAMILIES } from "./formulas.mjs";
import { requireValue } from "../../../shared/domain/core.mjs";

export const OPERATIONAL_IDS = Object.freeze([...Array(13)].map((_, i) => i + 1).concat([15, 16, 17, 18]));
/** @typedef {{package_id:string;source_reference:string;catalog:object[];formulas:object[];diagnostics:object[];content_hash:string}} MicroPackagePreview */
const FAMILIES = Object.keys(MICRO_FAMILIES);
const hash = (value) => sha256(value);
function canonical(value) {
  if (Array.isArray(value)) return value.map(canonical);
  if (value && typeof value === "object")
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, canonical(value[key])]),
    );
  return value;
}
const digest = (value) => hash(JSON.stringify(canonical(value)));
function exactFields(value, allowed, label) {
  requireValue(value && typeof value === "object" && !Array.isArray(value), `${label} inválido.`);
  requireValue(
    Object.keys(value).every((key) => allowed.includes(key)),
    `Campo ${label} no permitido.`,
  );
}
function safeText(value, label, max = 200) {
  requireValue(
    typeof value === "string" && value.trim() === value && value.length > 0 && value.length <= max,
    `${label} inválido.`,
  );
  return value;
}

export function validateMicroPackage(input) {
  const raw = typeof input === "string" ? input : JSON.stringify(input);
  requireValue(Buffer.byteLength(raw, "utf8") <= 2_000_000, "El paquete supera el límite permitido.");
  let source;
  try {
    source = typeof input === "string" ? JSON.parse(input) : structuredClone(input);
  } catch {
    throw new Error("El paquete JSON no se puede leer.");
  }
  exactFields(
    source,
    ["schema_version", "package_id", "source_reference", "catalog", "formulas", "acceptance_profile"],
    "paquete",
  );
  requireValue(source.schema_version === 1, "Versión de paquete no admitida.");
  const package_id = safeText(source.package_id, "Identificador de paquete", 100);
  const source_reference = safeText(source.source_reference, "Referencia de origen", 200);
  requireValue(
    Array.isArray(source.catalog) && source.catalog.length === 17,
    "El catálogo debe contener 17 identidades.",
  );
  requireValue(
    Array.isArray(source.formulas) && source.formulas.length === 2,
    "Se requieren dos familias de fórmula.",
  );
  const ids = new Set();
  const catalog = source.catalog.map((row) => {
    exactFields(row, ["operational_id", "name", "aliases"], "elemento de catálogo");
    const id = row.operational_id;
    requireValue(
      Number.isSafeInteger(id) && OPERATIONAL_IDS.includes(id) && !ids.has(id),
      "Identidad de catálogo duplicada, inválida o reservada.",
    );
    ids.add(id);
    const name = safeText(row.name, "Nombre de catálogo", 2000);
    requireValue(
      Array.isArray(row.aliases ?? []) && (row.aliases ?? []).length <= 30,
      "Alias de catálogo inválidos.",
    );
    const aliases = (row.aliases ?? []).map((alias) => safeText(alias, "Alias", 2000));
    return { operational_id: id, name, aliases };
  });
  requireValue(
    OPERATIONAL_IDS.every((id) => ids.has(id)) && !ids.has(14),
    "El conjunto de identidades operativas está incompleto.",
  );
  const formulas = source.formulas.map((formula) => {
    exactFields(formula, ["family", "reference", "expected_total_grams", "lines"], "fórmula");
    requireValue(FAMILIES.includes(formula.family), "Familia inválida.");
    safeText(formula.reference, "Referencia de fórmula", 200);
    requireValue(
      Number.isSafeInteger(formula.expected_total_grams) && formula.expected_total_grams > 0,
      "Total esperado inválido.",
    );
    requireValue(
      Array.isArray(formula.lines) && formula.lines.length === 17,
      "La fórmula debe incluir 17 renglones.",
    );
    const lineIds = new Set();
    const lines = formula.lines.map((line) => {
      exactFields(line, ["operational_id", "dose_grams"], "renglón de fórmula");
      requireValue(
        OPERATIONAL_IDS.includes(line.operational_id) && !lineIds.has(line.operational_id),
        "ID repetido, no operativo o reservado en fórmula.",
      );
      requireValue(
        Number.isSafeInteger(line.dose_grams) && line.dose_grams > 0 && line.dose_grams <= 1_000_000,
        "Dosis inválida.",
      );
      lineIds.add(line.operational_id);
      return { operational_id: line.operational_id, dose_grams: line.dose_grams };
    });
    requireValue(
      OPERATIONAL_IDS.every((id) => lineIds.has(id)),
      "Hay ingredientes operativos ausentes.",
    );
    const total = lines.reduce((sum, line) => sum + line.dose_grams, 0);
    requireValue(total === formula.expected_total_grams, "El total no coincide con la suma de renglones.");
    return { family: formula.family, reference: formula.reference, expected_total_grams: total, lines };
  });
  requireValue(
    new Set(formulas.map((formula) => formula.family)).size === 2 &&
      FAMILIES.every((id) => formulas.some((f) => f.family === id)),
    "Familia faltante o duplicada.",
  );
  const lookup = new Map(catalog.map((row) => [row.operational_id, row]));
  const diagnostics = formulas.map((formula) => {
    const lines = formula.lines.map((line) => ({
      micro_ingredient_id: `synthetic:${line.operational_id}`,
      operational_id_snapshot: line.operational_id,
      name_snapshot: lookup.get(line.operational_id).name,
      dose_grams: line.dose_grams,
    }));
    microFormulaRequirement(lines, "1");
    return {
      family: formula.family,
      count: lines.length,
      total_grams_per_nucleus: formula.expected_total_grams,
    };
  });
  if (source.acceptance_profile === "NQP26-41-INITIAL")
    for (const formula of formulas) {
      const total = formula.family === "ROSADO" ? 16650 : 17450;
      requireValue(
        formula.expected_total_grams === total,
        "Total por núcleo distinto al criterio de aceptación inicial.",
      );
      requireValue(
        total * 20 === (formula.family === "ROSADO" ? 333000 : 349000),
        "Lote estándar distinto al criterio de aceptación inicial.",
      );
      requireValue(
        formula.lines.find((line) => line.operational_id === 13)?.dose_grams === 150,
        "Dosis de ID 13 distinta al criterio de aceptación inicial.",
      );
    }
  requireValue(
    source.acceptance_profile === undefined || source.acceptance_profile === "NQP26-41-INITIAL",
    "Perfil de aceptación no admitido.",
  );
  const canonicalHash = digest({
    schema_version: 1,
    package_id,
    source_reference,
    catalog,
    formulas,
    ...(source.acceptance_profile ? { acceptance_profile: source.acceptance_profile } : {}),
  });
  return {
    package_id,
    source_reference,
    catalog,
    formulas,
    diagnostics,
    acceptance_profile: source.acceptance_profile ?? null,
    content_hash: canonicalHash,
  };
}

export function previewMicroPackage(state, input) {
  const packet = validateMicroPackage(input);
  const conflicts = [];
  for (const row of packet.catalog) {
    const existing = state.microIngredients.find((item) => item.operational_id === row.operational_id);
    if (existing && existing.name !== row.name)
      conflicts.push({ kind: "IDENTITY_MISMATCH", operational_id: row.operational_id });
    if (existing && !existing.is_active)
      conflicts.push({ kind: "INACTIVE_IDENTITY", operational_id: row.operational_id });
    if (
      existing &&
      existing.name === row.name &&
      existing.aliases &&
      JSON.stringify([...existing.aliases].sort()) !== JSON.stringify([...row.aliases].sort())
    )
      conflicts.push({ kind: "ALIAS_MISMATCH", operational_id: row.operational_id });
  }
  for (const formula of packet.formulas) {
    const head = state.microFormulaHeads.find((row) => row.family === formula.family);
    const active = state.microFormulas.find((row) => row.id === head?.active_formula_id);
    if (active) conflicts.push({ kind: "ACTIVE_FORMULA_EXISTS", family: formula.family });
    const incoming = formula.lines
      .map((line) => `${line.operational_id}:${line.dose_grams}`)
      .sort()
      .join("|");
    const duplicateFromOtherPackage = state.microFormulas.some((existing) => {
      if (
        existing.family !== formula.family ||
        !existing.source_hash ||
        existing.source_hash === packet.content_hash
      )
        return false;
      const existingLines = state.microFormulaLines
        .filter((line) => line.formula_id === existing.id)
        .map((line) => `${line.operational_id_snapshot}:${line.dose_grams}`)
        .sort()
        .join("|");
      return existingLines === incoming;
    });
    if (duplicateFromOtherPackage)
      conflicts.push({ kind: "DUPLICATE_COMPOSITION_OTHER_PACKAGE", family: formula.family });
  }
  const classifications = packet.catalog.map((row) => {
    const existing = state.microIngredients.find((item) => item.operational_id === row.operational_id);
    if (!existing) return "NEW";
    return existing.name === row.name ? "IDENTICAL" : "CONFLICT";
  });
  const prior = state.microImportReceipts.find((row) => row.package_id === packet.package_id);
  if (prior && prior.content_hash !== packet.content_hash) conflicts.push({ kind: "PACKAGE_ID_REUSED" });
  return {
    package_id: packet.package_id,
    content_hash: packet.content_hash,
    base_revision: state.revision,
    catalog: {
      new: classifications.filter((x) => x === "NEW").length,
      identical: classifications.filter((x) => x === "IDENTICAL").length,
      conflicts: conflicts.length,
    },
    formulas: packet.formulas.map((formula) => ({
      family: formula.family,
      lines: formula.lines.length,
      total_grams_per_nucleus: formula.expected_total_grams,
    })),
    conflicts,
    can_import: conflicts.length === 0,
    replayed: !!prior && prior.content_hash === packet.content_hash,
  };
}

export function buildMicroImportDraft(state, input, actor, clock) {
  const packet = validateMicroPackage(input);
  const preview = previewMicroPackage(state, input);
  requireValue(preview.can_import, "El paquete contiene conflictos; revise el diagnóstico.");
  const next = structuredClone(state);
  const add = (table, value) => {
    const row = { id: crypto.randomUUID(), created_at: clock, created_by: actor.id, ...value };
    next[table].push(row);
    return row;
  };
  importMicroPackage(
    {
      s: next,
      p: {
        package: input,
        expected_revision: state.revision,
        preview_hash: packet.content_hash,
        confirm: true,
      },
      actor,
      clock,
      add,
    },
    { skipAudit: false },
  );
  next.revision++;
  return next;
}

export function importMicroPackage({ s, p, actor, clock, add }, { skipAudit = false } = {}) {
  exactFields(p, ["package", "expected_revision", "preview_hash", "confirm"], "importación");
  requireValue(
    p.confirm === true && p.expected_revision === s.revision,
    "La revisión cambió o falta confirmación explícita.",
  );
  const packet = validateMicroPackage(p.package);
  requireValue(packet.content_hash === p.preview_hash, "El paquete cambió después de la previsualización.");
  const preview = previewMicroPackage(s, p.package);
  requireValue(preview.can_import, "El paquete contiene conflictos; revise el diagnóstico.");
  const previous = s.microImportReceipts.find((row) => row.package_id === packet.package_id);
  if (previous) {
    requireValue(
      previous.content_hash === packet.content_hash,
      "El identificador de paquete ya tiene otro contenido.",
    );
    return previous.id;
  }
  const idByOperational = new Map();
  for (const row of packet.catalog) {
    let existing = s.microIngredients.find((item) => item.operational_id === row.operational_id);
    if (!existing) {
      existing = add("microIngredients", {
        name: row.name,
        aliases: row.aliases,
        operational_id: row.operational_id,
        unit: "KG",
        is_active: true,
        known_price_per_kg: null,
      });
    }
    idByOperational.set(row.operational_id, existing.id);
  }
  const formulaIds = [];
  for (const formula of packet.formulas) {
    const head = s.microFormulaHeads.find((item) => item.family === formula.family);
    const expected_version = head?.version ?? 0;
    const version =
      Math.max(
        0,
        ...s.microFormulas.filter((item) => item.family === formula.family).map((item) => item.version),
      ) + 1;
    const record = add("microFormulas", {
      family: formula.family,
      version,
      notes: "Importación empresarial · borrador",
      published_at: null,
      published_by: null,
      total_grams: formula.expected_total_grams,
      source_hash: packet.content_hash,
    });
    for (const line of formula.lines) {
      const ingredient = s.microIngredients.find(
        (item) => item.id === idByOperational.get(line.operational_id),
      );
      add("microFormulaLines", {
        formula_id: record.id,
        micro_ingredient_id: ingredient.id,
        operational_id_snapshot: ingredient.operational_id,
        name_snapshot: ingredient.name,
        dose_grams: line.dose_grams,
      });
    }
    if (head) Object.assign(head, { version: expected_version + 1, updated_at: clock });
    else add("microFormulaHeads", { family: formula.family, active_formula_id: null, version: 1 });
    formulaIds.push(record.id);
  }
  const receipt = add("microImportReceipts", {
    package_id: packet.package_id,
    content_hash: packet.content_hash,
    catalog_count: packet.catalog.length,
    formula_count: formulaIds.length,
    actor_id: actor.id,
    imported_at: clock,
  });
  if (!skipAudit)
    add("audit", {
      action: "MICRO_CONFIGURATION_IMPORT",
      entity_id: receipt.id,
      payload: {
        package_id: packet.package_id,
        content_hash: packet.content_hash,
        catalog_count: packet.catalog.length,
        formula_count: formulaIds.length,
      },
      actor_name: actor.name,
      actor_role: actor.role,
    });
  return receipt.id;
}

export function compositionHash(state, formula) {
  const lines = state.microFormulaLines.filter((line) => line.formula_id === formula.id);
  return canonicalCompositionHash(formula, lines);
}

export function decideMicroAuthorization(
  { s, p, actor, add, microLegacyPreparationPolicies = [] },
  decision,
) {
  exactFields(p, ["formula_id", "family", "reference", "expected_revision"], "autorización");
  requireValue(
    p.expected_revision === s.revision && Number.isSafeInteger(p.expected_revision),
    "Los datos cambiaron. Recargue antes de decidir.",
  );
  const family = p.family;
  requireValue(FAMILIES.includes(family), "Familia inválida.");
  const formula = s.microFormulas.find((row) => row.id === p.formula_id && row.family === family);
  requireValue(formula?.published_at, "Solo una fórmula publicada puede autorizarse.");
  const head = s.microFormulaHeads.find((row) => row.family === family);
  const composition_hash = compositionHash(s, formula);
  const source = s.config?.micro_authorization_source ?? "LEGACY";
  requireValue(source !== "CONFLICT", "La configuración JSON y SQLite discrepan; resuelva el conflicto.");
  const current = s.microAuthorizations.filter((row) => row.formula_id === formula.id).at(-1);
  if (decision === "AUTHORIZE") {
    requireValue(head?.active_formula_id === formula.id, "Solo la versión activa puede autorizarse.");
    const lines = s.microFormulaLines.filter((row) => row.formula_id === formula.id);
    requireValue(
      lines.length > 0 &&
        lines.every((line) =>
          s.microIngredients.some((i) => i.id === line.micro_ingredient_id && i.is_active),
        ),
      "La fórmula está incompleta o tiene ingredientes inactivos.",
    );
    requireValue(
      current?.decision !== "AUTHORIZE" || current.composition_hash !== composition_hash,
      "La fórmula ya cuenta con autorización vigente.",
    );
    // Historic approvals for superseded versions must not silently switch the
    // source of authority. Cut over only when each active family formula has
    // a current SQLite authorization.
    const latest = latestAuthorizations(s);
    const familyCoverage = new Set(
      FAMILIES.map((coveredFamily) => {
        const head = s.microFormulaHeads.find((row) => row.family === coveredFamily);
        const activeFormula =
          coveredFamily === family
            ? formula
            : s.microFormulas.find((item) => item.id === head?.active_formula_id);
        const event =
          activeFormula?.id === formula.id
            ? { decision: "AUTHORIZE", composition_hash }
            : activeFormula && latest.get(activeFormula.id);
        return activeFormula?.published_at &&
          event?.decision === "AUTHORIZE" &&
          event.composition_hash === compositionHash(s, activeFormula)
          ? coveredFamily
          : null;
      }).filter(Boolean),
    );
    if (source !== "SQLITE" && FAMILIES.every((family) => familyCoverage.has(family))) {
      adoptLegacyAuthorizations({
        s,
        actor,
        add,
        policies: microLegacyPreparationPolicies,
        currentFormulaId: formula.id,
      });
      s.config.micro_authorization_source = "SQLITE";
    }
  } else
    requireValue(
      current?.decision === "AUTHORIZE" && current.composition_hash === composition_hash,
      "La fórmula no tiene autorización vigente para revocar.",
    );
  const reference = safeText(p.reference, "Referencia de aprobación", 200);
  const row = add("microAuthorizations", {
    formula_id: formula.id,
    family,
    composition_hash,
    decision,
    reference_hash: hash(reference),
  });
  add("audit", {
    action: decision === "AUTHORIZE" ? "MICRO_FORMULA_AUTHORIZE" : "MICRO_FORMULA_REVOKE",
    entity_id: row.id,
    payload: { formula_id: formula.id, family, composition_hash, reference_hash: row.reference_hash },
    actor_name: actor.name,
    actor_role: actor.role,
  });
  return row.id;
}

function adoptLegacyAuthorizations({ s, actor, add, policies, currentFormulaId }) {
  const latest = latestAuthorizations(s);
  for (const policy of policies) {
    const formula = s.microFormulas.find(
      (row) => row.id === policy.formula_id && row.family === policy.family && row.published_at,
    );
    if (!formula || formula.id === currentFormulaId) continue;
    const lines = s.microFormulaLines.filter((line) => line.formula_id === formula.id);
    const matches =
      lines.length === policy.lines.length &&
      lines.every((line) =>
        policy.lines.some(
          (entry) =>
            entry.micro_ingredient_id === line.micro_ingredient_id && entry.dose_grams === line.dose_grams,
        ),
      );
    const composition_hash = compositionHash(s, formula);
    const previous = latest.get(formula.id);
    if (previous) {
      const conflict =
        previous.decision === "AUTHORIZE"
          ? !matches || previous.composition_hash !== composition_hash
          : matches;
      requireValue(
        !conflict,
        "AUTHORIZATION_MISMATCH: resuelva la política histórica antes del corte SQLite.",
      );
      continue;
    }
    if (!matches) continue;
    const reference_hash = hash(policy.reference);
    const event = add("microAuthorizations", {
      formula_id: formula.id,
      family: formula.family,
      composition_hash,
      decision: "AUTHORIZE",
      reference_hash,
    });
    add("audit", {
      action: "MICRO_FORMULA_AUTHORIZATION_ADOPT",
      entity_id: event.id,
      payload: { formula_id: formula.id, family: formula.family, composition_hash, reference_hash },
      actor_name: actor.name,
      actor_role: actor.role,
    });
  }
}

export function latestAuthorizations(state) {
  const latest = new Map();
  for (const event of state.microAuthorizations) latest.set(event.formula_id, event);
  return latest;
}

export function authorizedDatabasePolicies(state, legacy = [], { includeLegacy = true } = {}) {
  const latest = latestAuthorizations(state);
  const source = state.config?.micro_authorization_source ?? "LEGACY";
  if (source === "CONFLICT") return [];
  const result = [];
  for (const formula of state.microFormulas) {
    const event = latest.get(formula.id);
    const legacyPolicy = legacy.find(
      (policy) => policy.formula_id === formula.id && policy.family === formula.family,
    );
    const lines = state.microFormulaLines.filter((line) => line.formula_id === formula.id);
    const legacyMatches =
      legacyPolicy &&
      lines.length === legacyPolicy.lines.length &&
      lines.every((line) =>
        legacyPolicy.lines.some(
          (policyLine) =>
            policyLine.micro_ingredient_id === line.micro_ingredient_id &&
            policyLine.dose_grams === line.dose_grams,
        ),
      );
    const legacyConflict =
      source === "LEGACY" &&
      event &&
      legacyPolicy &&
      (event.decision === "AUTHORIZE"
        ? !legacyMatches || event.composition_hash !== compositionHash(state, formula)
        : legacyMatches);
    const allowed =
      !legacyConflict &&
      event?.decision === "AUTHORIZE" &&
      formula.published_at &&
      event?.composition_hash === compositionHash(state, formula) &&
      lines.length > 0 &&
      lines.every((line) =>
        state.microIngredients.some((item) => item.id === line.micro_ingredient_id && item.is_active),
      );
    if (allowed)
      result.push({
        formula_id: formula.id,
        family: formula.family,
        reference: `DB:${event.id}`,
        lines: lines.map((line) => ({
          micro_ingredient_id: line.micro_ingredient_id,
          dose_grams: line.dose_grams,
        })),
      });
  }
  if (includeLegacy && source !== "SQLITE" && source !== "CONFLICT")
    for (const policy of legacy) {
      const formula = state.microFormulas.find(
        (item) => item.id === policy.formula_id && item.family === policy.family,
      );
      if (!formula || latest.has(formula.id)) continue;
      result.push(policy);
    }
  return result;
}

export function familyDiagnostics(state, legacy = [], supplemental = []) {
  const source = state.config?.micro_authorization_source ?? "LEGACY";
  const policies =
    source === "CONFLICT" ? [] : [...authorizedDatabasePolicies(state, legacy), ...supplemental];
  return FAMILIES.map((family) => {
    const ingredients = OPERATIONAL_IDS.map((id) =>
      state.microIngredients.find((item) => item.operational_id === id),
    );
    const head = state.microFormulaHeads.find((item) => item.family === family);
    const formula = state.microFormulas.find((item) => item.id === head?.active_formula_id);
    const draft = state.microFormulas
      .filter((item) => item.family === family && !item.published_at)
      .sort((a, b) => b.version - a.version)[0];
    const lines = formula ? state.microFormulaLines.filter((item) => item.formula_id === formula.id) : [];
    const reasons = [];
    if (state.config?.micro_authorization_source === "CONFLICT") reasons.push("AUTHORIZATION_MISMATCH");
    if (ingredients.some((item) => !item)) reasons.push("CATALOG_INCOMPLETE");
    if (!formula && draft) reasons.push("DRAFT_PENDING");
    else if (!formula) reasons.push("NO_ACTIVE_FORMULA");
    else if (!formula.published_at) reasons.push("DRAFT_PENDING");
    else if (
      lines.some(
        (line) => !state.microIngredients.find((item) => item.id === line.micro_ingredient_id)?.is_active,
      )
    )
      reasons.push("INGREDIENT_INACTIVE");
    else {
      const dbEvent = latestAuthorizations(state).get(formula.id);
      const legacyPolicy =
        source === "LEGACY"
          ? legacy.find((policy) => policy.formula_id === formula.id && policy.family === family)
          : undefined;
      const exactLegacy =
        legacyPolicy &&
        lines.length === legacyPolicy.lines.length &&
        lines.every((line) =>
          legacyPolicy.lines.some(
            (policyLine) =>
              policyLine.micro_ingredient_id === line.micro_ingredient_id &&
              policyLine.dose_grams === line.dose_grams,
          ),
        );
      if (dbEvent && legacyPolicy && (dbEvent.decision === "AUTHORIZE" ? !exactLegacy : exactLegacy))
        reasons.push("AUTHORIZATION_MISMATCH");
      else if (!policies.some((policy) => policy.formula_id === formula.id && policy.family === family))
        reasons.push("AUTHORIZATION_MISSING");
      else if (lines.reduce((total, line) => total + line.dose_grams, 0) !== formula.total_grams)
        reasons.push("REFERENCE_INCONSISTENT");
      else reasons.push("READY");
    }
    if (
      formula &&
      !reasons.includes("AUTHORIZATION_MISMATCH") &&
      source === "LEGACY" &&
      legacy.some((policy) => policy.formula_id === formula.id && policy.family === family)
    ) {
      const event = latestAuthorizations(state).get(formula.id);
      const policy = legacy.find((row) => row.formula_id === formula.id && row.family === family);
      const exact =
        lines.length === policy.lines.length &&
        lines.every((line) =>
          policy.lines.some(
            (entry) =>
              entry.micro_ingredient_id === line.micro_ingredient_id && entry.dose_grams === line.dose_grams,
          ),
        );
      if (
        event &&
        (event.decision === "AUTHORIZE"
          ? !exact || event.composition_hash !== compositionHash(state, formula)
          : exact)
      ) {
        reasons.splice(0, reasons.length, "AUTHORIZATION_MISMATCH");
      }
    }
    if (formula?.published_at && draft && draft.version > formula.version) reasons.push("DRAFT_PENDING");
    return { family, status: reasons[0], reasons };
  });
}
