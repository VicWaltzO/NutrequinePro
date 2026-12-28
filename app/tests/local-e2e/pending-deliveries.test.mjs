import { test } from "node:test";
import assert from "node:assert/strict";
import { randomUUID } from "node:crypto";
import { join } from "node:path";
import { chromium, expect } from "playwright/test";
import { localAppFixture } from "../helpers/local-app-server.mjs";
import { salePayload } from "../helpers/regression-scenarios.mjs";

test(
  "Reparto: editar la ficha, clasificar, seleccionar y copiar sin modificar ventas",
  { timeout: 180000 },
  async (t) => {
    const server = await localAppFixture();
    t.after(server.stop);
    console.log("Reparto UI", server.evidence);
    const browser = await chromium.launch({ channel: process.env.REGRESSION_BROWSER_CHANNEL || undefined });
    t.after(() => browser.close());
    const page = await browser.newPage({ viewport: { width: 1440, height: 940 }, locale: "es-PE" });
    const errors = [];
    page.on("pageerror", (error) => errors.push(error.message));
    // Keep the host clipboard untouched and exercise both browser outcomes.
    await page.addInitScript(() => {
      window.copies = [];
      Object.defineProperty(navigator, "clipboard", {
        value: {
          writeText: async (text) => {
            if (window.denyCopy) throw new DOMException("denied", "NotAllowedError");
            window.copies.push(text);
          },
        },
      });
    });
    await page.goto(server.baseURL);
    const dialog = page.getByRole("dialog");
    const button = (name, scope = page) => scope.getByRole("button", { name, exact: true });
    const close = async () => {
      await dialog.getByRole("button", { name: "Cerrar", exact: true }).first().click();
      await expect(dialog).not.toBeVisible();
    };
    await page.getByLabel("Usuario", { exact: true }).fill("admin.local");
    await page.getByLabel("Contraseña", { exact: true }).fill(server.password);
    await button("Entrar").click();
    await expect(page.locator(".sidebar-footer")).toBeVisible();
    const request = page.context().request;
    const session = await (await request.get(server.baseURL + "/api/auth/session")).json();
    const state = async () => (await (await request.get(server.baseURL + "/api/state")).json()).state;
    const run = async (type, payload) => {
      const r = await request.post(server.baseURL + "/api/command", {
        headers: { Origin: server.baseURL, "X-CSRF-Token": session.csrf_token },
        data: { type, payload, request_id: randomUUID() },
      });
      const result = await r.json();
      assert.equal(r.status(), 200, result.error);
      return result.result;
    };
    const action = button("Copiar detalle de entregas");
    await button("Ventas").click();
    await action.click();
    await expect(dialog).toContainText("No hay entregas pendientes de reparto.");
    await close();

    const first = await run("CUSTOMER_SAVE", { name: "Establo Azul", site_ids: ["site-1"] });
    const second = await run("CUSTOMER_SAVE", { name: "Rancho Gris" });
    const pickup = await run("CUSTOMER_SAVE", { name: "Solo recojo" });
    const bottle = await run("PRODUCT_SAVE", {
      name: "Suplemento F",
      presentation_unit: "BOTTLE",
      weight_policy: "FIXED",
      stock_entry_mode: "DIRECT_STOCK",
      unit_weight_grams: 2200,
      is_sellable: true,
      default_sale_price: "12",
    });
    const legacy = await run("SALE_SAVE", salePayload(first));
    assert.equal((await state()).sales.find((row) => row.id === legacy).delivery_method, "DELIVERY");
    await run(
      "SALE_SAVE",
      salePayload(first, {
        delivery_method: "DELIVERY",
        site_id: "site-2",
        items: [{ product_id: bottle, quantity: 3 }],
      }),
    );
    await run("SALE_SAVE", salePayload(second, { delivery_method: "DELIVERY" }));
    await run("SALE_SAVE", salePayload(first, { delivery_method: "PICKUP", site_id: "site-3" }));
    const before = await state();
    const site = before.sites.find((row) => row.id === "site-1").name;
    await page.reload();
    await button("Clientes").click();
    await button("Establo Azul").click();
    await button("Editar cliente", dialog).click();
    await dialog.getByLabel("Teléfono").fill("+51 000 111");
    await button("Guardar", dialog).click();
    await expect(dialog).not.toBeVisible();
    await button("Establo Azul").click();
    await page.screenshot({ path: join(server.evidence, "cliente.png"), animations: "disabled" });
    await button("Editar ubicación de " + site, dialog).click();
    await dialog.getByLabel("Dirección o referencia de entrega").fill("Tranquera norte");
    await dialog.getByLabel("Enlace de Google Maps").fill("https://maps.app.goo.gl/prueba");
    await button("Guardar", dialog).click();
    await expect(dialog).not.toBeVisible();
    await button("Ventas").click();
    await button("Nueva venta").click();
    await expect(dialog.getByLabel("Modalidad de entrega")).toHaveValue("DELIVERY");
    await dialog.getByLabel("Cliente", { exact: true }).selectOption(pickup);
    await dialog.getByLabel("Sede destino", { exact: true }).selectOption("site-1");
    await button("Agregar Potripregnant", dialog).click();
    await dialog.getByLabel("Modalidad de entrega").selectOption("PICKUP");
    await dialog.getByLabel("Entrega", { exact: true }).selectOption("future");
    await dialog.getByLabel("Condición", { exact: true }).selectOption("CREDIT");
    await button("Confirmar venta", dialog).click();
    await expect(dialog.getByLabel("Modalidad de entrega")).toHaveValue("PICKUP");
    await expect(dialog.getByRole("heading", { name: "Detalle de venta" })).toBeVisible();
    await close();
    assert.equal((await state()).sales.find((row) => row.customer_id === pickup).delivery_method, "PICKUP");
    await button("Ventas futuras").click();
    const register = page.locator(".sales-register");
    const bottleOrder = register.locator("tbody tr").filter({ hasText: "Suplemento F" });
    await expect(bottleOrder).toContainText("Establo Azul");
    await expect(bottleOrder).toContainText("3 frascos");
    await expect(bottleOrder).toContainText(before.sites.find((row) => row.id === "site-2").name);
    await page.getByLabel("Sede", { exact: true }).selectOption("site-2");
    await expect(register.locator("tbody tr")).toHaveCount(1);
    await expect(register.locator(".pending-heading")).toContainText("1 pedido");
    await button("Limpiar").click();
    await expect(register.locator("tbody tr")).toHaveCount(5);
    await expect(page.locator(".toast")).toHaveCount(0, { timeout: 10000 });
    for (const width of [1440, 390]) {
      await page.setViewportSize({ width, height: 940 });
      await register.scrollIntoViewIfNeeded();
      await register.screenshot({
        path: join(server.evidence, "pedidos-" + width + ".png"),
        animations: "disabled",
      });
      if (width === 390) {
        await bottleOrder.screenshot({
          path: join(server.evidence, "pedido-movil.png"),
          animations: "disabled",
        });
      }
      assert.ok(
        await register.locator(".table-wrap").evaluate((node) => node.scrollWidth <= node.clientWidth),
      );
    }
    await page.setViewportSize({ width: 1440, height: 940 });
    await action.click();
    await expect(dialog).not.toContainText("pedido por clasificar");
    await page.reload();
    const classified = await state();
    await action.click();
    const copy = button("Copiar detalle", dialog);
    await expect(copy).toBeDisabled();
    await expect(dialog.getByRole("checkbox")).toHaveCount(2);
    await expect(dialog.locator(".delivery-stop").filter({ hasText: "Suplemento F" })).toContainText(
      "3 frascos",
    );
    await expect(dialog).not.toContainText("Solo recojo");
    await expect(dialog).not.toContainText(before.sites.find((row) => row.id === "site-3").name);
    await button("Marcar todos", dialog).click();
    await dialog.getByRole("checkbox", { name: /Rancho Gris/ }).uncheck();
    await expect(dialog.getByRole("status")).toHaveText("2 paradas · 4 sacos · 3 frascos");
    for (const [width, colorScheme] of [
      [1440, "light"],
      [390, "dark"],
    ]) {
      await page.setViewportSize({ width, height: 844 });
      await page.emulateMedia({ colorScheme });
      await page.screenshot({
        path: join(server.evidence, "reparto-" + width + ".png"),
        animations: "disabled",
      });
      assert.ok(await dialog.locator(".modal-body").evaluate((el) => el.scrollWidth <= el.clientWidth));
    }
    await copy.click();
    await expect(dialog.getByRole("status")).toHaveText("Detalle de entregas copiado");
    const copies = await page.evaluate(() => window.copies);
    assert.equal(copies.length, 1);
    const [text] = copies;
    assert.ok(text.includes("ENTREGAS PENDIENTES"));
    assert.ok(text.includes("PENDIENTES"));
    assert.match(text, /Rosado/);
    assert.match(text, /color rosado/);
    assert.doesNotMatch(text, /Potripregnant/);
    assert.ok(text.indexOf("*CLIENTE:*") < text.indexOf("*SEDE:*"));
    assert.doesNotMatch(text, /Rancho Gris|Solo recojo/);
    await page.evaluate(() => {
      window.denyCopy = true;
    });
    await copy.click();
    await expect(dialog.getByRole("alert")).toContainText("no permitió copiar");
    const manual = dialog.getByRole("textbox", { name: "Detalle de entregas" });
    await expect(manual).toHaveValue(text);
    await button("Seleccionar texto", dialog).click();
    assert.ok(await manual.evaluate((el) => el.selectionStart === 0 && el.selectionEnd === el.value.length));
    await dialog.getByRole("checkbox", { name: /Establo Azul/ }).uncheck();
    await expect(manual).toHaveCount(0);
    await expect(copy).toBeDisabled();
    assert.deepEqual(await state(), classified);
    assert.deepEqual(errors, []);
  },
);
