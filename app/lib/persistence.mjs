import { TABLES, SQL_NAMES, RELATIONS } from "./state-schema.mjs";
export function writePlan(before, after, guardId = crypto.randomUUID()) {
  const plan = [];
  const publications = [];
  if (before)
    plan.push({
      sql: "INSERT INTO transaction_guards(id,accepted) SELECT ?, CASE WHEN revision = ? THEN 1 ELSE 0 END FROM settings WHERE id = 'company'",
      args: [guardId, before.revision],
    });
  else
    plan.push({
      sql: "INSERT INTO settings(id,data,revision) VALUES ('company',?,?)",
      args: [JSON.stringify(after.config), after.revision],
    });
  // Imported links need physical rectifications already present. Audit-only
  // rectifications follow historical links because they prohibit new links.
  const isPhysicalRectification = (row) =>
    row.entity_type === "MICRO_PREPARATION_RECTIFY" && row.new_snapshot?.mode === "PHYSICAL";
  const writes = TABLES.flatMap((table) => {
    if (!before && table === "productionJourneyLinks")
      return [
        { table: "corrections", rows: after.corrections.filter(isPhysicalRectification) },
        { table, rows: after[table] },
      ];
    return [
      {
        table,
        rows:
          !before && table === "corrections"
            ? after.corrections.filter((row) => !isPhysicalRectification(row))
            : after[table],
      },
    ];
  });
  for (const { table, rows } of writes) {
    const previousRows = new Map((before?.[table] ?? []).map((x) => [x.id, JSON.stringify(x)]));
    for (const row of rows)
      if (previousRows.get(row.id) !== JSON.stringify(row)) {
        const newPublication = table === "microFormulas" && !previousRows.has(row.id) && row.published_at;
        const columns = ["id", "data", ...(RELATIONS[table] ?? [])];
        if (table === "microImportReceipts")
          columns.push(
            "package_id",
            "content_hash",
            "catalog_count",
            "formula_count",
            "actor_id",
            "imported_at",
          );
        const values = [
          row.id,
          JSON.stringify(newPublication ? { ...row, published_at: null, published_by: null } : row),
          ...(RELATIONS[table] ?? []).map((k) => row[k] ?? null),
        ];
        if (table === "microImportReceipts")
          values.push(
            row.package_id,
            row.content_hash,
            row.catalog_count,
            row.formula_count,
            row.actor_id,
            row.imported_at,
          );
        const columnNames = columns.join(",");
        const placeholders = columns.map(() => "?").join(",");
        const updates = columns
          .slice(1)
          .map((column) => `${column}=excluded.${column}`)
          .join(",");
        const conflict =
          table === "microImportReceipts"
            ? " ON CONFLICT(id) DO NOTHING"
            : ` ON CONFLICT(id) DO UPDATE SET ${updates}`;
        plan.push({
          sql: `INSERT INTO ${SQL_NAMES[table]} (${columnNames}) VALUES (${placeholders})${conflict}`,
          args: values,
        });
        if (newPublication)
          publications.push({
            sql: "UPDATE micro_formulas SET data=? WHERE id=?",
            args: [JSON.stringify(row), row.id],
          });
      }
    if (table === "microFormulaLines") plan.push(...publications);
  }
  if (before) {
    plan.push({
      sql: "UPDATE settings SET data = ?, revision = ? WHERE id = 'company'",
      args: [JSON.stringify(after.config), after.revision],
    });
    plan.push({ sql: "DELETE FROM transaction_guards WHERE id = ?", args: [guardId] });
  }
  return plan;
}
