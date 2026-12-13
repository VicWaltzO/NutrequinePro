import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { writeFileSync } from "node:fs";
import { join } from "node:path";
import { localAppFixture } from "../helpers/local-app-server.mjs";

function packageFixture() {
  const catalog = Array.from({ length: 17 }, (_, i) => ({
    operational_id: i < 13 ? i + 1 : i + 2,
    name: `Synthetic NQP41 ${i + 1}`,
    aliases: [],
  }));
  const formula = (family, total) => {
    const dose = Math.floor((total - 150) / 16);
    const lines = catalog.map((row, i) => ({
      operational_id: row.operational_id,
      dose_grams: i === 12 ? 150 : dose,
    }));
    lines[0].dose_grams += total - lines.reduce((sum, line) => sum + line.dose_grams, 0);
    return { family, reference: `synthetic-${family}`, expected_total_grams: total, lines };
  };
  return {
    schema_version: 1,
    acceptance_profile: "NQP26-41-INITIAL",
    package_id: "nqp41-e2e-synthetic",
    source_reference: "synthetic fixture",
    catalog,
    formulas: [formula("ROSADO", 16650), formula("VERDE_AMARILLO", 17450)],
  };
}

test(
  "NQP26-41 UI: guide, private preview, draft import, production navigation and explicit authorization",
  { timeout: 180000 },
  async (t) => {
    const f = await localAppFixture({ emptyBusiness: true });
    t.after(f.stop);
    const { chromium, expect } = await import("playwright/test");
    const browser = await chromium.launch({ channel: process.env.REGRESSION_BROWSER_CHANNEL || undefined });
    t.after(() => browser.close());
    const context = await browser.newContext();
    const login = await context.request.post(f.baseURL + "/api/auth/login", {
      headers: { Origin: f.baseURL },
      data: { login: "admin.local", password: f.password },
    });
    assert.equal(login.status(), 200);
    const page = await context.newPage();
    await page.goto(f.baseURL + "/#dashboard");
    await expect(page.getByRole("heading", { name: "Configuración inicial de microinsumos" })).toBeVisible();
    const packetPath = join(f.evidence, "synthetic-nqp41.json");
    writeFileSync(packetPath, JSON.stringify(packageFixture()));
    await page.getByLabel("Paquete JSON privado").setInputFiles(packetPath);
    await expect(page.getByRole("heading", { name: "Previsualización" })).toBeVisible();
    await expect(page.getByText("17 nuevos · 0 idénticos · 0 conflictos")).toBeVisible();
    await page.getByRole("button", { name: "Importar como borrador" }).click();
    await expect(page.getByRole("heading", { name: "Configuración inicial de microinsumos" })).toBeVisible();
    await expect(page.getByText(/Publicar el borrador de esta familia/).first()).toBeVisible();
    const stateResponse = await context.request.get(f.baseURL + "/api/state");
    const state = (await stateResponse.json()).state;
    assert.equal(state.microOpenings.length, 0);
    assert.equal(state.microFormulas.length, 2);
    await page.goto(f.baseURL + "/#productions/formulas");
    const formulas = page.locator(".micro-formulas");
    await expect(formulas).toBeVisible();
    const rosado = formulas.getByRole("region", { name: "Fórmula Rosado", exact: true });
    await rosado.locator("summary").filter({ hasText: "Borradores Rosado" }).click();
    await formulas.getByRole("button", { name: "Activar Rosado versión 1" }).click();
    await formulas.getByLabel("Referencia de aprobación").first().fill("referencia sintética");
    await formulas.getByRole("button", { name: "Autorizar preparación" }).first().click();
    await expect(formulas.getByText("Autorización vigente").first()).toBeVisible();
    const diagnostics = await (await context.request.get(f.baseURL + "/api/micro-preparations")).json();
    assert.equal(diagnostics.diagnostics.find((row) => row.family === "ROSADO").status, "READY");
    await formulas.getByRole("button", { name: "Revocar autorización" }).first().click();
    const revoked = await (await context.request.get(f.baseURL + "/api/micro-preparations")).json();
    assert.equal(revoked.diagnostics.find((row) => row.family === "ROSADO").status, "AUTHORIZATION_MISSING");
    const previewNoCsrf = await context.request.post(f.baseURL + "/api/micro-configuration/preview", {
      headers: { Origin: f.baseURL, Cookie: login.headers()["set-cookie"]?.split(";")[0] ?? "" },
      data: { package: packageFixture() },
    });
    assert.equal(previewNoCsrf.status(), 403);
    assert.ok(randomUUID());
  },
);
