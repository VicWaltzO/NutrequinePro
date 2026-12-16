import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { chromium, expect } from "playwright/test";
import { localAppFixture } from "../helpers/local-app-server.mjs";
import { scenarioDate } from "../helpers/regression-scenarios.mjs";

test(
  "NQP26 cierre: accesos y filtros corresponden a las operaciones visibles",
  { timeout: 120000 },
  async (t) => {
    const server = await localAppFixture({ emptyBusiness: true });
    t.after(server.stop);
    const browser = await chromium.launch({ channel: process.env.REGRESSION_BROWSER_CHANNEL || undefined });
    t.after(() => browser.close());
    const context = await browser.newContext({ baseURL: server.baseURL, reducedMotion: "reduce" });
    const login = await context.request.post("/api/auth/login", {
      headers: { Origin: server.baseURL },
      data: { login: "admin.local", password: server.password },
    });
    assert.equal(login.status(), 200);
    const { csrf_token } = await login.json();
    const command = async (type, payload) => {
      const response = await context.request.post("/api/command", {
        headers: { Origin: server.baseURL, "X-CSRF-Token": csrf_token },
        data: { type, payload, request_id: randomUUID() },
      });
      const body = await response.json();
      assert.equal(response.status(), 200, type + " " + JSON.stringify(body));
      return body;
    };
    const { result: site } = await command("SITE_SAVE", { name: "Sede de prueba" });
    const { result: customer } = await command("CUSTOMER_SAVE", {
      name: "Cliente de prueba",
      site_ids: [site],
    });
    const { result: product } = await command("PRODUCT_SAVE", {
      name: "Producto de prueba",
      presentation_unit: "UNIT",
      unit_weight_grams: 1000,
      weight_policy: "FIXED",
      stock_entry_mode: "DIRECT_STOCK",
      is_sellable: true,
      default_sale_price: "50.00",
    });
    await command("INVENTORY_ADJUST", {
      product_id: product,
      quantity: 2,
      direction: "IN",
      date: scenarioDate,
      reason: "Entrada sintética",
    });
    const { result: sale, state } = await command("SALE_SAVE", {
      customer_id: customer,
      site_id: site,
      sale_date: scenarioDate,
      payment_condition: "CREDIT",
      items: [{ product_id: product, quantity: 2, unit_price: "50.00", unit_weight_kg: "1.000" }],
      deliver: true,
    });
    const saleCode = state.sales.find((row) => row.id === sale).code;
    await command("PAYMENT_CREATE", {
      customer_id: customer,
      payment_date: scenarioDate,
      payment_method: "TRANSFER",
      total_amount: "30.00",
      applications: [{ sale_id: sale, applied_amount: "30.00" }],
    });
    await command("RETURN_CREATE", {
      sale_id: sale,
      return_date: scenarioDate,
      items: [{ sale_item_id: state.saleItems.find((row) => row.sale_id === sale).id, quantity: 1 }],
      reason: "Devolución sintética",
    });

    const page = await context.newPage();
    await page.goto("/#dashboard");
    await page.getByRole("button", { name: "Ver movimientos", exact: true }).click();
    await expect(page).toHaveURL(/#inventory\/movements$/);
    await expect(page.getByRole("button", { name: "Movimientos", exact: true })).toHaveAttribute(
      "aria-current",
      "page",
    );

    await page.goto("/#collections");
    await page.getByLabel("Sede", { exact: true }).selectOption(site);
    await page.getByRole("button", { name: "Historial de pagos", exact: true }).click();
    await expect(page.getByLabel("Sede", { exact: true })).toHaveCount(0);
    await expect(page.getByLabel("Estado", { exact: true })).toHaveCount(0);
    await expect(page.getByRole("cell", { name: "Cliente de prueba", exact: true })).toBeVisible();
    await page.getByLabel("Cliente", { exact: true }).selectOption(customer);
    await expect(page.getByRole("cell", { name: "Cliente de prueba", exact: true })).toBeVisible();

    await page.locator("nav").getByRole("button", { name: "Ventas", exact: true }).click();
    await page.getByRole("button", { name: "Devoluciones", exact: true }).click();
    await page.getByLabel("Sede", { exact: true }).selectOption(site);
    await page.getByLabel("Cliente", { exact: true }).selectOption(customer);
    await page.getByRole("textbox", { name: "Buscar registros" }).fill(saleCode);
    await expect(page.getByRole("cell", { name: "Devolución sintética", exact: true })).toBeVisible();
    await expect(page.getByLabel("Estado", { exact: true })).toHaveCount(0);

    await page.goto("/#productions/formulas");
    await expect(page.getByRole("heading", { name: "Fórmulas de macroinsumos", exact: true })).toBeVisible();
    await expect(page.getByRole("textbox", { name: "Buscar registros" })).toHaveCount(0);
    await page.getByRole("button", { name: "Nueva fórmula", exact: true }).click();
    await expect(
      page.getByRole("dialog", { name: "Nueva fórmula de macroinsumos", exact: true }),
    ).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByRole("button", { name: "Nueva fórmula", exact: true })).toBeFocused();
  },
);
