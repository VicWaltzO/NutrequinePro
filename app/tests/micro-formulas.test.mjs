import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { executeCommand, TABLES } from "../lib/domain.mjs";
import { fixture, actor, identity } from "./helpers/receipt-fixture.mjs";
import { MICRO_FAMILIES, microFormulaRequirement } from "../features/microinsumos/domain/formulas.mjs";
import { initializeDatabase, migrateDatabase, inspectDatabase } from "../lib/sqlite/migrations.mjs";
import { migrationCatalog } from "../lib/sqlite/schema.mjs";
import { backupDatabase, restoreDatabase } from "../lib/sqlite/recovery.mjs";
import { openSqliteDatabase } from "../lib/adapters/node-sqlite.mjs";
import { createStore } from "../lib/application-store.mjs";
import { createPrivateDirectory } from "../lib/sqlite/files.mjs";
import { writePlan } from "../lib/persistence.mjs";
import { createLocalServer } from "../server/application.mts";
import { provisionAuthentication } from "../server/provision.mts";
import {
  validateMicroPackage,
  previewMicroPackage,
  buildMicroImportDraft,
  compositionHash,
  authorizedDatabasePolicies,
  familyDiagnostics,
  OPERATIONAL_IDS,
} from "../features/microinsumos/domain/configuration-import.mjs";
import { preparationOverview } from "../features/microinsumos/domain/preparations.mjs";
const cmd = (type, payload) => ({ type, payload, request_id: randomUUID() });
const payload = (extra = {}) => ({
  family: "ROSADO",
  expected_version: 0,
  lines: [
    { micro_ingredient_id: "m1", dose_kg: "0.05" },
    { micro_ingredient_id: "m2", dose_kg: "0.15" },
  ],
  ...extra,
});
const save = (s, extra) => executeCommand(s, cmd("MICRO_FORMULA_SAVE", payload(extra)), actor);
const activate = (s, id, family = "ROSADO") =>
  executeCommand(
    s,
    cmd("MICRO_FORMULA_ACTIVATE", {
      family,
      formula_id: id,
      expected_version: s.microFormulaHeads.find((h) => h.family === family)?.version ?? 0,
    }),
    actor,
  );
function syntheticPackage(packageId = "synthetic-nqp41") {
  const catalog = Array.from({ length: 17 }, (_, i) => ({
    operational_id: i < 13 ? i + 1 : i + 2,
    name: `Synthetic ingredient ${i + 1}`,
    aliases: [],
  }));
  const makeFormula = (family, total) => {
    const dose = Math.floor((total - 150) / 16);
    const lines = catalog.map((row, i) => ({
      operational_id: row.operational_id,
      dose_grams: i === 12 ? 150 : dose,
    }));
    lines[0].dose_grams += total - lines.reduce((sum, line) => sum + line.dose_grams, 0);
    return { family, reference: `SYN-${family}`, expected_total_grams: total, lines };
  };
  return {
    schema_version: 1,
    package_id: packageId,
    source_reference: "synthetic-test-source",
    acceptance_profile: "NQP26-41-INITIAL",
    catalog,
    formulas: [makeFormula("ROSADO", 16650), makeFormula("VERDE_AMARILLO", 17450)],
  };
}
test("NQP26-41 synthetic import: strict package, preview, drafts, replay and no stock effects", () => {
  const before = fixture();
  before.microIngredients = [];
  before.microOpenings = [];
  const packet = syntheticPackage();
  const preview = previewMicroPackage(before, packet);
  assert.equal(preview.can_import, true);
  assert.equal(preview.catalog.new, 17);
  const imported = buildMicroImportDraft(before, packet, actor, "2026-12-06T00:00:00.000Z");
  assert.equal(imported.microIngredients.length, 17);
  assert.equal(imported.microFormulas.length, 2);
  assert.ok(imported.microFormulas.every((row) => row.published_at === null));
  assert.deepEqual(imported.microOpenings, before.microOpenings);
  assert.deepEqual(imported.microLedgers, before.microLedgers);
  assert.deepEqual(imported.microReceipts, before.microReceipts);
  assert.deepEqual(imported.microPreparations, before.microPreparations);
  for (const table of [
    "microOpenings",
    "microReceipts",
    "microReceiptLines",
    "microLedgers",
    "microValuationEvents",
    "microPurchases",
    "microPurchaseLines",
    "inventoryMovements",
    "expenses",
    "productions",
    "productionProducts",
    "productionIngredients",
    "productionCosts",
    "productionJourneys",
    "productionJourneyLines",
    "productionJourneyLinks",
  ])
    assert.deepEqual(imported[table], before[table], table);
  assert.deepEqual(
    imported.microImportReceipts.map((row) => row.content_hash),
    [preview.content_hash],
  );
  const repeated = previewMicroPackage(imported, packet);
  assert.equal(repeated.replayed, true);
  const otherPackage = structuredClone(packet);
  otherPackage.package_id = "synthetic-nqp41-other-package";
  const duplicate = previewMicroPackage(imported, otherPackage);
  assert.equal(duplicate.can_import, false);
  assert.ok(duplicate.conflicts.some((row) => row.kind === "DUPLICATE_COMPOSITION_OTHER_PACKAGE"));
  const futureFormula = structuredClone(packet);
  delete futureFormula.acceptance_profile;
  futureFormula.package_id = "synthetic-nqp41-future-formula";
  futureFormula.formulas[0].lines[0].dose_grams++;
  futureFormula.formulas[0].lines[1].dose_grams--;
  assert.equal(validateMicroPackage(futureFormula).formulas[0].expected_total_grams, 16650);
  const incompatible = structuredClone(packet);
  incompatible.catalog[0].operational_id = 14;
  assert.throws(() => previewMicroPackage(imported, incompatible), /reservada/);
  const malformed = structuredClone(packet);
  malformed.catalog[0].operational_id = 14;
  assert.throws(() => validateMicroPackage(malformed), /reservada/);
  assert.equal(compositionHash(imported, imported.microFormulas[0]).length, 64);
});
test("NQP26-41 import commits atomically in SQLite and is idempotent", async (t) => {
  const root = createPrivateDirectory(join(mkdtempSync(join(tmpdir(), "nqp41-import-")), "private"));
  const file = join(root, "business.sqlite");
  initializeDatabase(file);
  const db = openSqliteDatabase(file);
  const store = createStore(() => db);
  const initial = fixture();
  initial.microIngredients = [];
  initial.microOpenings = [];
  await store.persistState(null, initial);
  t.after(() => db.close());
  const packet = syntheticPackage("nqp41-sqlite-synthetic");
  const preview = await store.previewMicroConfiguration(packet);
  const result = await store.importMicroConfiguration(
    packet,
    identity,
    preview.base_revision,
    preview.content_hash,
    "nqp41-import-1",
  );
  assert.equal(result.state.microImportReceipts.length, 1);
  assert.equal((await store.loadState()).microFormulas.length, 2);
  const repeated = await store.previewMicroConfiguration(packet);
  assert.equal(repeated.replayed, true);
  assert.equal(repeated.catalog.new, 0);
  const check = inspectDatabase(file);
  assert.equal(check.status, "managed");
  assert.equal(check.pending.length, 0);
  const raw = new (await import("node:sqlite")).DatabaseSync(file);
  try {
    assert.equal(raw.prepare("PRAGMA integrity_check").get().integrity_check, "ok");
    assert.deepEqual(raw.prepare("PRAGMA foreign_key_check").all(), []);
    assert.equal(raw.prepare("SELECT count(*) AS n FROM micro_import_receipts").get().n, 1);
    assert.throws(() => raw.prepare("DELETE FROM micro_import_receipts").run(), /Immutable/);
  } finally {
    raw.close();
  }
});
test("NQP26-41 failed late SQL statement rolls back catalogue, drafts, receipt and audit", async (t) => {
  const root = createPrivateDirectory(join(mkdtempSync(join(tmpdir(), "nqp41-rollback-")), "private"));
  const file = join(root, "business.sqlite");
  initializeDatabase(file);
  const db = openSqliteDatabase(file),
    initial = fixture();
  initial.microIngredients = [];
  initial.microOpenings = [];
  const store = createStore(() => db);
  await store.persistState(null, initial);
  t.after(() => db.close());
  const before = await store.loadState(),
    packet = syntheticPackage("nqp41-rollback-synthetic"),
    preview = await store.previewMicroConfiguration(packet);
  await db.batch([
    db.prepare(
      "CREATE TRIGGER fail_import_audit BEFORE INSERT ON audit WHEN json_extract(NEW.data,'$.action')='MICRO_CONFIGURATION_IMPORT' BEGIN SELECT RAISE(ABORT,'Injected late audit failure'); END",
    ),
  ]);
  await assert.rejects(
    store.importMicroConfiguration(
      packet,
      identity,
      preview.base_revision,
      preview.content_hash,
      "nqp41-fail",
    ),
    /Injected late audit failure/,
  );
  assert.deepEqual(await store.loadState(), before);
});
test("microfórmulas: dos familias, historial separado, identidad estable y cero efectos colaterales", () => {
  const before = fixture();
  assert.deepEqual(Object.keys(MICRO_FAMILIES), ["ROSADO", "VERDE_AMARILLO"]);
  let { state: s, result: id } = save(before);
  assert.equal(s.microFormulaHeads[0].active_formula_id, null);
  s = activate(s, id).state;
  const old = structuredClone(s.microFormulas[0]),
    oldLines = structuredClone(s.microFormulaLines);
  let next = save(s, { expected_version: 2, lines: [{ micro_ingredient_id: "m1", dose_kg: "0.017" }] });
  s = activate(next.state, next.result).state;
  assert.deepEqual(s.microFormulas[0], old);
  assert.deepEqual(s.microFormulaLines.slice(0, 2), oldLines);
  assert.notEqual(s.microFormulaHeads[0].active_formula_id, id);
  assert.throws(() => activate(s, id), /historial/);
  next = save(s, { family: "VERDE_AMARILLO" });
  s = activate(next.state, next.result, "VERDE_AMARILLO").state;
  assert.equal(s.microFormulaHeads.filter((h) => h.active_formula_id).length, 2);
  for (const table of TABLES.filter(
    (t) => !["microFormulas", "microFormulaLines", "microFormulaHeads", "audit"].includes(t),
  ))
    assert.deepEqual(s[table], before[table], table);
  assert.equal(s.microFormulaLines[0].micro_ingredient_id, "m1");
  assert.equal(s.microFormulaLines[0].dose_grams, 50);
  assert.equal(s.microFormulaLines[1].dose_grams, 150);
  assert.deepEqual(microFormulaRequirement(s.microFormulaLines.slice(0, 2), "20"), [
    { micro_ingredient_id: "m1", grams_hundredths: 100000 },
    { micro_ingredient_id: "m2", grams_hundredths: 300000 },
  ]);
  assert.deepEqual(microFormulaRequirement([{ micro_ingredient_id: "m1", dose_grams: 1 }], "0.01"), [
    { micro_ingredient_id: "m1", grams_hundredths: 1 },
  ]);
});
test("microfórmulas: validación estricta, borrador incompleto, activos y permisos", () => {
  const s = fixture(),
    snapshot = structuredClone(s);
  for (const value of ["0", "-1", "NaN", "0.0001", "Infinity", "1e2", null, {}, 0.05])
    assert.throws(() => save(s, { lines: [{ micro_ingredient_id: "m1", dose_kg: value }] }));
  for (const extra of [
    { family: "VERDE" },
    { expected_version: 1 },
    { id: "old" },
    { lines: null },
    { lines: [{ micro_ingredient_id: "ing-1", dose_kg: "1" }] },
    { lines: [payload().lines[0], payload().lines[0]] },
  ])
    assert.throws(() => save(s, extra));
  for (const role of ["OPERATOR", "VIEWER"])
    assert.throws(() => executeCommand(s, cmd("MICRO_FORMULA_SAVE", payload()), { ...actor, role }));
  assert.deepEqual(s, snapshot);
  const draft = save(s, { lines: [] });
  assert.throws(() => activate(draft.state, draft.result), /vacía/);
  let next = save(s);
  next.state.microIngredients[0].is_active = false;
  assert.throws(() => activate(next.state, next.result), /inactivos/);
  next = save(s);
  next.state = activate(next.state, next.result).state;
  next.state.microIngredients[0].is_active = false;
  assert.equal(next.state.microFormulaLines[0].name_snapshot, "Micro ficticio 1");
  assert.throws(() => save(next.state, { expected_version: 2 }), /inactivo/);
  assert.throws(
    () =>
      executeCommand(
        s,
        cmd("MICRO_SAVE", { operational_id: 14, name: "Micro sintético", is_active: true }),
        actor,
      ),
    /14/,
  );
});
test("NQP26-41 authorization events bind to active composition and revocation is append-only", () => {
  const s = fixture();
  let saved = save(s, {
    lines: [
      { micro_ingredient_id: "m1", dose_kg: "0.050" },
      { micro_ingredient_id: "m2", dose_kg: "0.150" },
    ],
  });
  let state = activate(saved.state, saved.result).state;
  const formulaId = saved.result;
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: formulaId,
      family: "ROSADO",
      reference: "sintética-01",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  assert.equal(state.microAuthorizations.at(-1).decision, "AUTHORIZE");
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_REVOKE", {
      formula_id: formulaId,
      family: "ROSADO",
      reference: "sintética-02",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  assert.deepEqual(
    state.microAuthorizations.map((event) => event.decision),
    ["AUTHORIZE", "REVOKE"],
  );
  assert.equal(state.config.micro_authorization_source, undefined);
  assert.equal(state.audit.at(-1).action, "MICRO_FORMULA_REVOKE");
  assert.equal(state.microAuthorizations.at(-1).reference_hash.length, 64);
  for (const role of ["OPERATOR", "VIEWER"])
    assert.throws(() =>
      executeCommand(
        state,
        cmd("MICRO_FORMULA_AUTHORIZE", {
          formula_id: formulaId,
          family: "ROSADO",
          reference: "x",
          expected_revision: state.revision,
        }),
        { ...actor, role },
      ),
    );
});
test("NQP26-41 server.json cutover waits for both families and conflicts block preparation", () => {
  let state = fixture();
  const rosado = save(state, {
    lines: [
      { micro_ingredient_id: "m1", dose_kg: "0.050" },
      { micro_ingredient_id: "m2", dose_kg: "0.150" },
    ],
  });
  state = activate(rosado.state, rosado.result).state;
  const verde = executeCommand(
    state,
    cmd("MICRO_FORMULA_SAVE", {
      family: "VERDE_AMARILLO",
      expected_version: 0,
      lines: [
        { micro_ingredient_id: "m1", dose_kg: "0.040" },
        { micro_ingredient_id: "m2", dose_kg: "0.160" },
      ],
    }),
    actor,
  );
  state = executeCommand(
    verde.state,
    cmd("MICRO_FORMULA_ACTIVATE", {
      family: "VERDE_AMARILLO",
      formula_id: verde.result,
      expected_version: 1,
    }),
    actor,
  ).state;
  const legacyPolicies = state.microFormulas
    .filter((formula) => formula.published_at)
    .map((formula) => ({
      formula_id: formula.id,
      family: formula.family,
      reference: "synthetic-legacy-policy",
      lines: state.microFormulaLines
        .filter((line) => line.formula_id === formula.id)
        .map(({ micro_ingredient_id, dose_grams }) => ({ micro_ingredient_id, dose_grams })),
    }));
  // An authorization on a now-superseded version must not count as cutover
  // coverage for the active family formula.
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: verde.result,
      family: "VERDE_AMARILLO",
      reference: "synthetic-approval-old-verde",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  const nextVerde = executeCommand(
    state,
    cmd("MICRO_FORMULA_SAVE", {
      family: "VERDE_AMARILLO",
      expected_version: state.microFormulaHeads.find((h) => h.family === "VERDE_AMARILLO").version,
      lines: [
        { micro_ingredient_id: "m1", dose_kg: "0.045" },
        { micro_ingredient_id: "m2", dose_kg: "0.155" },
      ],
    }),
    actor,
  );
  state = executeCommand(
    nextVerde.state,
    cmd("MICRO_FORMULA_ACTIVATE", {
      family: "VERDE_AMARILLO",
      formula_id: nextVerde.result,
      expected_version: nextVerde.state.microFormulaHeads.find((h) => h.family === "VERDE_AMARILLO").version,
    }),
    actor,
  ).state;
  const legacyOnly = structuredClone(state);
  const oldGreenEventIds = legacyOnly.microAuthorizations
    .filter((event) => event.formula_id === verde.result)
    .map((event) => event.id);
  legacyOnly.microAuthorizations = legacyOnly.microAuthorizations.filter(
    (event) => event.formula_id !== verde.result,
  );
  legacyOnly.audit = legacyOnly.audit.filter((event) => !oldGreenEventIds.includes(event.entity_id));
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: rosado.result,
      family: "ROSADO",
      reference: "synthetic-approval-rosado",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  assert.equal(state.config.micro_authorization_source, undefined);
  assert.equal(authorizedDatabasePolicies(state, legacyPolicies).length, 2);
  const mismatchedLegacyPolicies = structuredClone(legacyPolicies);
  mismatchedLegacyPolicies.find((policy) => policy.formula_id === rosado.result).lines[0].dose_grams++;
  const blockedPolicies = authorizedDatabasePolicies(state, mismatchedLegacyPolicies);
  assert.ok(!blockedPolicies.some((policy) => policy.formula_id === rosado.result));
  assert.ok(
    familyDiagnostics(state, mismatchedLegacyPolicies).some(
      (item) => item.family === "ROSADO" && item.reasons.includes("AUTHORIZATION_MISMATCH"),
    ),
    JSON.stringify(familyDiagnostics(state, mismatchedLegacyPolicies)),
  );
  assert.throws(
    () =>
      executeCommand(
        state,
        cmd("MICRO_PREPARATION_CREATE", {
          family: "ROSADO",
          formula_id: rosado.result,
          nuclei: "20",
          date: "2026-12-07",
          expected_revision: state.revision,
        }),
        actor,
        undefined,
        { microPreparationPolicies: mismatchedLegacyPolicies },
      ),
    /AUTHORIZATION_MISMATCH/,
  );
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: nextVerde.result,
      family: "VERDE_AMARILLO",
      reference: "synthetic-approval-verde",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  assert.equal(state.config.micro_authorization_source, "SQLITE");
  const transitioned = authorizedDatabasePolicies(state, legacyPolicies);
  assert.equal(transitioned.length, 3);
  assert.ok(transitioned.every((policy) => policy.reference.startsWith("DB:")));

  // H05 reproduction: after cutover, stale JSON still contaminates diagnostics
  // and is re-read during authorization of a later formula version.
  const postCutoverPolicies = structuredClone(legacyPolicies);
  postCutoverPolicies.find((policy) => policy.formula_id === rosado.result).lines[0].dose_grams++;
  const dbPoliciesBeforeJsonEdit = authorizedDatabasePolicies(state, legacyPolicies);
  assert.deepEqual(authorizedDatabasePolicies(state, postCutoverPolicies), dbPoliciesBeforeJsonEdit);
  assert.ok(
    familyDiagnostics(state, postCutoverPolicies).every(
      (item) => !item.reasons.includes("AUTHORIZATION_MISMATCH"),
    ),
  );
  const laterRosado = executeCommand(
    state,
    cmd("MICRO_FORMULA_SAVE", {
      family: "ROSADO",
      expected_version: state.microFormulaHeads.find((h) => h.family === "ROSADO").version,
      lines: [
        { micro_ingredient_id: "m1", dose_kg: "0.060" },
        { micro_ingredient_id: "m2", dose_kg: "0.140" },
      ],
    }),
    actor,
  );
  state = executeCommand(
    laterRosado.state,
    cmd("MICRO_FORMULA_ACTIVATE", {
      family: "ROSADO",
      formula_id: laterRosado.result,
      expected_version: laterRosado.state.microFormulaHeads.find((h) => h.family === "ROSADO").version,
    }),
    actor,
  ).state;
  const adoptionCount = state.audit.filter(
    (event) => event.action === "MICRO_FORMULA_AUTHORIZATION_ADOPT",
  ).length;
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: laterRosado.result,
      family: "ROSADO",
      reference: "synthetic-post-cutover-version",
      expected_revision: state.revision,
    }),
    actor,
    undefined,
    { microPreparationPolicies: postCutoverPolicies },
  ).state;
  assert.equal(
    state.audit.filter((event) => event.action === "MICRO_FORMULA_AUTHORIZATION_ADOPT").length,
    adoptionCount,
  );
  assert.equal(state.config.micro_authorization_source, "SQLITE");

  const revoked = executeCommand(
    state,
    cmd("MICRO_FORMULA_REVOKE", {
      formula_id: laterRosado.result,
      family: "ROSADO",
      reference: "synthetic-post-cutover-revoke",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  assert.ok(
    !authorizedDatabasePolicies(revoked, postCutoverPolicies).some(
      (policy) => policy.formula_id === laterRosado.result,
    ),
  );
  assert.deepEqual(
    authorizedDatabasePolicies(
      { ...revoked, config: { ...revoked.config, micro_authorization_source: "CONFLICT" } },
      postCutoverPolicies,
    ),
    [],
  );
  assert.ok(
    familyDiagnostics(
      { ...revoked, config: { ...revoked.config, micro_authorization_source: "CONFLICT" } },
      postCutoverPolicies,
    ).every((item) => item.status !== "READY"),
  );
  state.config.micro_authorization_source = "CONFLICT";
  assert.throws(
    () =>
      executeCommand(
        state,
        cmd("MICRO_PREPARATION_CREATE", {
          family: "ROSADO",
          formula_id: rosado.result,
          nuclei: "20",
          date: "2026-12-07",
          expected_revision: state.revision,
        }),
        actor,
        undefined,
        { microPreparationPolicies: legacyPolicies },
      ),
    /AUTHORIZATION_MISMATCH/,
  );

  let adopted = executeCommand(
    legacyOnly,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: rosado.result,
      family: "ROSADO",
      reference: "synthetic-adopt-rosado",
      expected_revision: legacyOnly.revision,
    }),
    actor,
    undefined,
    { microPreparationPolicies: legacyPolicies },
  ).state;
  adopted = executeCommand(
    adopted,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: nextVerde.result,
      family: "VERDE_AMARILLO",
      reference: "synthetic-adopt-verde",
      expected_revision: adopted.revision,
    }),
    actor,
    undefined,
    { microPreparationPolicies: legacyPolicies },
  ).state;
  assert.equal(adopted.config.micro_authorization_source, "SQLITE");
  assert.ok(
    adopted.microAuthorizations.some(
      (event) => event.formula_id === verde.result && event.decision === "AUTHORIZE",
    ),
  );
  assert.ok(adopted.audit.some((event) => event.action === "MICRO_FORMULA_AUTHORIZATION_ADOPT"));

  const revokedLegacy = structuredClone(legacyOnly);
  const oldComposition = compositionHash(
    revokedLegacy,
    revokedLegacy.microFormulas.find((row) => row.id === verde.result),
  );
  for (const decision of ["AUTHORIZE", "REVOKE"]) {
    const event = {
      id: randomUUID(),
      formula_id: verde.result,
      family: "VERDE_AMARILLO",
      composition_hash: oldComposition,
      decision,
      reference_hash: "f".repeat(64),
      created_at: "2026-12-07T00:00:00.000Z",
      created_by: actor.id,
    };
    revokedLegacy.microAuthorizations.push(event);
    revokedLegacy.audit.push({
      id: randomUUID(),
      action: decision === "AUTHORIZE" ? "MICRO_FORMULA_AUTHORIZE" : "MICRO_FORMULA_REVOKE",
      entity_id: event.id,
      payload: { formula_id: verde.result, family: event.family, composition_hash: oldComposition },
      actor_name: actor.name,
      actor_role: actor.role,
      created_at: event.created_at,
      created_by: actor.id,
    });
  }
  const revokedCutoverFirst = executeCommand(
    revokedLegacy,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: rosado.result,
      family: "ROSADO",
      reference: "synthetic-revoke-guard-rosado",
      expected_revision: revokedLegacy.revision,
    }),
    actor,
    undefined,
    { microPreparationPolicies: legacyPolicies },
  ).state;
  const beforeRejectedCutover = structuredClone(revokedCutoverFirst);
  assert.throws(
    () =>
      executeCommand(
        revokedCutoverFirst,
        cmd("MICRO_FORMULA_AUTHORIZE", {
          formula_id: nextVerde.result,
          family: "VERDE_AMARILLO",
          reference: "synthetic-revoke-guard-verde",
          expected_revision: revokedCutoverFirst.revision,
        }),
        actor,
        undefined,
        { microPreparationPolicies: legacyPolicies },
      ),
    /AUTHORIZATION_MISMATCH/,
  );
  assert.deepEqual(revokedCutoverFirst, beforeRejectedCutover);
  assert.equal(revokedCutoverFirst.config.micro_authorization_source, undefined);
});
test("NQP26-41 family diagnostics disclose statuses only", () => {
  const state = fixture();
  const packet = syntheticPackage("diagnostic-only");
  const imported = buildMicroImportDraft(
    { ...state, microIngredients: [], microOpenings: [] },
    packet,
    actor,
    "2026-12-06T00:00:00.000Z",
  );
  const overview = preparationOverview(imported, [], "2026-12-06T00:00:00.000Z");
  assert.ok(
    overview.diagnostics?.every((item) => ["DRAFT_PENDING", "CATALOG_INCOMPLETE"].includes(item.status)),
  );
  const publicText = JSON.stringify(overview.diagnostics);
  assert.doesNotMatch(publicText, /Synthetic ingredient|SYN-|dose_grams/);
});
test("NQP26-41 guide reports a newer draft while the current formula remains ready", () => {
  let initial = fixture();
  for (const id of OPERATIONAL_IDS.filter(
    (operationalId) => !initial.microIngredients.some((row) => row.operational_id === operationalId),
  ))
    initial.microIngredients.push({
      id: `guide-synthetic-${id}`,
      operational_id: id,
      name: `Synthetic guide ingredient ${id}`,
      unit: "KG",
      is_active: true,
      known_price_per_kg: null,
    });
  const saved = save(initial, {});
  let state = activate(saved.state, saved.result).state;
  state = executeCommand(
    state,
    cmd("MICRO_FORMULA_AUTHORIZE", {
      formula_id: saved.result,
      family: "ROSADO",
      reference: "synthetic-active-approval",
      expected_revision: state.revision,
    }),
    actor,
  ).state;
  state = save(state, {
    expected_version: state.microFormulaHeads.find((head) => head.family === "ROSADO").version,
  }).state;
  const rosado = familyDiagnostics(state, []).find((row) => row.family === "ROSADO");
  assert.equal(rosado.status, "READY");
  assert.ok(rosado.reasons.includes("DRAFT_PENDING"));
});
test("microfórmulas SQLite: migración0003, CAS dos conexiones, 17 líneas atómicas, replay y recovery", async (t) => {
  const root = createPrivateDirectory(join(mkdtempSync(join(tmpdir(), "nqp24-db-")), "private"));
  const file = join(root, "synthetic.sqlite"),
    catalog = migrationCatalog();
  const old = {
    ...catalog,
    migrations: catalog.migrations.slice(0, 4),
    schemas: catalog.schemas.slice(0, 5),
  };
  initializeDatabase(file, { catalog: old });
  let c = openSqliteDatabase(file);
  const s = fixture();
  s.microIngredients = Array.from({ length: 18 }, (_, i) => i + 1)
    .filter((id) => id !== 14)
    .map((id) => ({
      id: `synth-${id}`,
      operational_id: id,
      name: `Ingrediente ficticio ${id}`,
      unit: "KG",
      is_active: true,
      known_price_per_kg: null,
    }));
  s.microOpenings = [];
  await c.batch(writePlan(null, s).map((r) => c.prepare(r.sql).bind(...r.args)));
  c.close();
  const prior = inspectDatabase(file, { catalog: old });
  migrateDatabase(file);
  for (const table of prior.tables.filter((r) => r.name !== "nutrequine_migrations"))
    assert.deepEqual(
      inspectDatabase(file).tables.find((r) => r.name === table.name),
      table,
    );
  c = openSqliteDatabase(file);
  const c2 = openSqliteDatabase(file);
  t.after(() => {
    c.close();
    c2.close();
  });
  const a = createStore(() => c),
    b = createStore(() => c2);
  const p = payload({
    lines: s.microIngredients.map((m, i) => ({
      micro_ingredient_id: m.id,
      dose_kg: `0.${String(21 + i).padStart(3, "0")}`,
    })),
  });
  const command = cmd("MICRO_FORMULA_SAVE", p);
  const outcome = await a.runCommand(command, identity);
  assert.equal(outcome.state.microFormulaLines.length, 17);
  assert.deepEqual((await b.runCommand(command, identity)).state, outcome.state);
  await assert.rejects(b.runCommand({ ...command, payload: { ...p, notes: "different" } }, identity));
  const draft = outcome.result;
  await a.runCommand(
    cmd("MICRO_FORMULA_ACTIVATE", { family: "ROSADO", formula_id: draft, expected_version: 1 }),
    identity,
  );
  const race = await Promise.allSettled(
    [a, b].map((st) => st.runCommand(cmd("MICRO_FORMULA_SAVE", { ...p, expected_version: 2 }), identity)),
  );
  assert.equal(race.filter((r) => r.status === "fulfilled").length, 1);
  let concurrentState = await a.loadState();
  const greenDraft = await a.runCommand(
    cmd("MICRO_FORMULA_SAVE", { family: "VERDE_AMARILLO", expected_version: 0, lines: p.lines }),
    identity,
  );
  const greenActive = await a.runCommand(
    cmd("MICRO_FORMULA_ACTIVATE", {
      family: "VERDE_AMARILLO",
      formula_id: greenDraft.result,
      expected_version: greenDraft.state.microFormulaHeads.find((h) => h.family === "VERDE_AMARILLO").version,
    }),
    identity,
  );
  const authSnapshot = greenActive.state;
  const authorizeRosado = cmd("MICRO_FORMULA_AUTHORIZE", {
    formula_id: draft,
    family: "ROSADO",
    reference: "synthetic-concurrent-rosado",
    expected_revision: authSnapshot.revision,
  });
  const authorizeVerde = cmd("MICRO_FORMULA_AUTHORIZE", {
    formula_id: greenDraft.result,
    family: "VERDE_AMARILLO",
    reference: "synthetic-concurrent-verde",
    expected_revision: authSnapshot.revision,
  });
  const authorizationRace = await Promise.allSettled([
    a.runCommand(authorizeRosado, identity),
    b.runCommand(authorizeVerde, identity),
  ]);
  assert.equal(authorizationRace.filter((result) => result.status === "fulfilled").length, 1);
  const afterOneAuthorization = await a.loadState();
  assert.equal(afterOneAuthorization.microAuthorizations.length, 1);
  const loser = authorizationRace[0].status === "rejected" ? authorizeRosado : authorizeVerde;
  const loserStore = authorizationRace[0].status === "rejected" ? a : b;
  await loserStore.runCommand(
    { ...loser, payload: { ...loser.payload, expected_revision: afterOneAuthorization.revision } },
    identity,
  );
  concurrentState = await a.loadState();
  assert.equal(concurrentState.microAuthorizations.length, 2);
  assert.equal(concurrentState.config.micro_authorization_source, "SQLITE");
  const revocationSnapshot = concurrentState;
  const revokeRosado = cmd("MICRO_FORMULA_REVOKE", {
    formula_id: draft,
    family: "ROSADO",
    reference: "synthetic-revoke-rosado",
    expected_revision: revocationSnapshot.revision,
  });
  const revokeVerde = cmd("MICRO_FORMULA_REVOKE", {
    formula_id: greenDraft.result,
    family: "VERDE_AMARILLO",
    reference: "synthetic-revoke-verde",
    expected_revision: revocationSnapshot.revision,
  });
  const revocationRace = await Promise.allSettled([
    a.runCommand(revokeRosado, identity),
    b.runCommand(revokeVerde, identity),
  ]);
  assert.equal(revocationRace.filter((result) => result.status === "fulfilled").length, 1);
  const afterOneRevocation = await a.loadState();
  assert.equal(afterOneRevocation.microAuthorizations.length, 3);
  const revokeLoser = revocationRace[0].status === "rejected" ? revokeRosado : revokeVerde;
  const revokeLoserStore = revocationRace[0].status === "rejected" ? a : b;
  await revokeLoserStore.runCommand(
    {
      ...revokeLoser,
      payload: { ...revokeLoser.payload, expected_revision: afterOneRevocation.revision },
    },
    identity,
  );
  concurrentState = await a.loadState();
  assert.equal(concurrentState.microAuthorizations.length, 4);
  assert.equal(concurrentState.microAuthorizations.filter((row) => row.decision === "REVOKE").length, 2);
  const before = await a.loadState();
  const next = save(before, { ...p, expected_version: 3 }).state;
  next.microFormulaLines.at(-1).micro_ingredient_id = "invalid-fk";
  await assert.rejects(a.persistState(before, next));
  assert.deepEqual(await a.loadState(), before);
  for (const sql of [
    "DELETE FROM micro_formulas",
    "DELETE FROM micro_formula_lines",
    "UPDATE micro_formula_lines SET dose_grams=2",
    "UPDATE micro_formulas SET version=99",
  ])
    await assert.rejects(c.batch([c.prepare(sql)]));
  const backup = join(root, "backup.sqlite"),
    restored = join(root, "restored.sqlite");
  await backupDatabase(file, backup);
  await restoreDatabase(backup, restored);
  const r = openSqliteDatabase(restored);
  try {
    assert.deepEqual(await createStore(() => r).loadState(), before);
  } finally {
    r.close();
  }
  console.log("NQP26-24 SQLite integrity/FK/CAS/recovery PASS", root);
});
test("microfórmulas HTTP: 401/403/422, CSRF, ADMIN escribe y lectores consultan", async (t) => {
  const root = createPrivateDirectory(join(mkdtempSync(join(tmpdir(), "nqp24-http-")), "private"));
  const database = join(root, "synthetic.sqlite"),
    auth_database = join(root, "auth.sqlite");
  initializeDatabase(database);
  const c = openSqliteDatabase(database);
  await createStore(() => c).persistState(null, fixture());
  c.close();
  const password = randomUUID() + "Aa!";
  await provisionAuthentication(database, auth_database, "link", {
    user_id: actor.id,
    login: "formula.admin",
    password,
  });
  const app = await createLocalServer({ database, auth_database, port: 0 });
  t.after(() => app.close());
  const url = await app.start();
  const login = await fetch(url + "/api/auth/login", {
    method: "POST",
    headers: { origin: url, "content-type": "application/json" },
    body: JSON.stringify({ login: "formula.admin", password }),
  });
  let cookie = login.headers.get("set-cookie").split(";")[0],
    csrf = (await login.json()).csrf_token;
  const send = (command, token = csrf, authenticated = true) =>
    fetch(url + "/api/command", {
      method: "POST",
      headers: {
        origin: url,
        "content-type": "application/json",
        ...(authenticated ? { cookie, "x-csrf-token": token } : {}),
      },
      body: JSON.stringify(command),
    });
  assert.equal((await send(cmd("MICRO_FORMULA_SAVE", payload()), csrf, false)).status, 401);
  assert.equal((await send(cmd("MICRO_FORMULA_SAVE", payload()), "bad")).status, 403);
  assert.equal(
    (await send(cmd("MICRO_FORMULA_SAVE", payload({ lines: [{ micro_ingredient_id: "m1", dose_kg: "0" }] }))))
      .status,
    422,
  );
  assert.equal((await send(cmd("MICRO_FORMULA_SAVE", payload()))).status, 200);
  for (const role of ["OPERATOR", "VIEWER"]) {
    const db = openSqliteDatabase(database);
    const store = createStore(() => db);
    const before = await store.loadState();
    const after = structuredClone(before);
    after.users[0].role = role;
    after.revision++;
    await store.persistState(before, after);
    db.close();
    const relogin = await fetch(url + "/api/auth/login", {
      method: "POST",
      headers: { origin: url, "content-type": "application/json" },
      body: JSON.stringify({ login: "formula.admin", password }),
    });
    cookie = relogin.headers.get("set-cookie").split(";")[0];
    csrf = (await relogin.json()).csrf_token;
    assert.equal((await send(cmd("MICRO_FORMULA_SAVE", payload({ expected_version: 1 })))).status, 403);
    assert.equal(
      (
        await send(
          cmd("MICRO_FORMULA_ACTIVATE", { family: "ROSADO", expected_version: 1, formula_id: "bad" }),
        )
      ).status,
      403,
    );
    assert.equal((await fetch(url + "/api/state", { headers: { cookie } })).status, 200);
  }
});
