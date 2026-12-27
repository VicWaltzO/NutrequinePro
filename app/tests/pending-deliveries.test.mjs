import { test } from "node:test";
import assert from "node:assert/strict";
import {
  deliveryMessage,
  loadSummary,
  pendingDeliveries,
} from "../features/ventas/domain/pending-deliveries.ts";
import { regressionFixture, rejectsWithoutChange, salePayload } from "./helpers/regression-scenarios.mjs";
import { persistenceTest } from "./helpers/persistence-fixtures.mjs";

const maps = "https://maps.app.goo.gl/ejemplo";
function scenario() {
  const state = {
    customers: [
      { id: "a", name: "Ana", phone: "+51 000", address: "Dirección fiscal" },
      { id: "b", name: "Beto" },
      { id: "c", name: "Solo recojo" },
    ],
    sites: [
      { id: "n", name: "Norte", address: "Puerta 3", maps_url: maps },
      { id: "s", name: "Sur" },
    ],
    products: [
      { id: "p", name: "Potripregnant" },
      { id: "f", name: "Hi-Performance" },
    ],
    sales: [],
    saleItems: [],
  };
  const order = (id, quantity, extra = {}) => {
    state.sales.push({
      id,
      customer_id: "a",
      site_id: "n",
      delivery_date: "2026-11-10",
      delivery_method: "DELIVERY",
      commercial_status: "CONFIRMED",
      fulfillment_status: "PENDING",
      ...extra,
    });
    if (quantity) state.saleItems.push({ sale_id: id, product_id: "p", quantity, unit_weight_kg: 25000 });
  };
  order("1", 2);
  order("2", 3, { commercial_status: "RECTIFIED", financial_status: "PAID" });
  order("3", 8, { site_id: "s" });
  order("4", 1, { delivery_date: "2026-11-13" });
  order("5", 6, { customer_id: "b" });
  order("6", 0, { customer_id: "b", delivery_date: undefined });
  state.saleItems.push(
    { sale_id: "2", product_id: "p", quantity: 900, is_current: false },
    { sale_id: "1", product_id: "f", presentation_unit_snapshot: "BOTTLE", quantity: 1 },
    { sale_id: "6", product_id: "f", presentation_unit_snapshot: "BOTTLE", quantity: 20 },
  );
  order("7", 99, { delivery_method: "PICKUP" });
  order("8", 99, { delivery_method: "PICKUP", customer_id: "c" });
  order("9", 99, { commercial_status: "CANCELLED" });
  order("10", 99, { commercial_status: "DRAFT" });
  order("11", 99, { fulfillment_status: "DELIVERED" });
  order("12", 99, { delivery_method: undefined, notes: "Reparto" });
  return state;
}

test("Solo reparto explícito pendiente: una casilla por cliente y paradas por sede y fecha, sin mutaciones", () => {
  const state = scenario();
  const before = structuredClone(state);
  const { clients, stops, unclassified } = pendingDeliveries(state);
  assert.equal(unclassified, 1);
  assert.deepEqual(
    clients.map(({ customer }) => customer.name),
    ["Ana", "Beto"],
  );
  assert.deepEqual(
    stops.map((stop) => stop.bags),
    [8, 6, 5, 1, 0],
  );
  assert.deepEqual(
    clients[0].stops.map((stop) => stop.site.name),
    ["Sur", "Norte", "Norte"],
  );
  const message = deliveryMessage(clients[0].stops);
  assert.match(message, /\*ENTREGAS PENDIENTES — 2026-11-10 al 2026-11-13\*/);
  assert.match(message, /• Rosado: \*14 sacos\*/);
  assert.match(message, /• Verde: \*1 frasco\*/);
  assert.match(message, /• 5 sacos · color rosado/);
  assert.match(message, /• 1 frasco · color verde/);
  assert.ok(message.includes("📞 *TELÉFONO:* +51 000"));
  assert.ok(message.includes("🏠 *UBICACIÓN:* Puerta 3\n🗺️ *MAPS:* " + maps));
  assert.ok(message.includes("🏠 *UBICACIÓN:* No registrado\n🗺️ *MAPS:* No registrado"));
  assert.doesNotMatch(message, /Beto|Dirección fiscal|99|900|Solo recojo/);
  assert.equal(message.match(/\*CLIENTE:\* Ana/g).length, 3);
  assert.ok(message.indexOf("*CLIENTE:* Ana") < message.indexOf("*SEDE:* Sur"));
  assert.doesNotMatch(message, /Potripregnant|Hi-Performance/);
  assert.deepEqual(state, before);
});

test("Los productos sin correspondencia de color no exponen su nombre comercial", () => {
  const state = scenario();
  state.products[0].name = "Alimento sin color asignado";
  const message = deliveryMessage(pendingDeliveries(state).stops);
  assert.match(message, /Color no registrado: \*20 sacos\*/);
  assert.doesNotMatch(message, /Alimento sin color asignado/);
});

test("Los frascos se suman por color sin contar como sacos, incluso sin fecha o sin sacos", () => {
  const { stops } = pendingDeliveries(scenario());
  assert.equal(loadSummary(stops), "20 sacos · 21 frascos");
  assert.equal(loadSummary([stops.at(-1)]), "20 frascos");
  const message = deliveryMessage(stops);
  assert.match(message, /• Verde: \*21 frascos\*/);
  assert.match(message, /• 20 frascos · color verde/);
  assert.ok(
    message.includes("👤 *CLIENTE:* Beto\n📍 *SEDE:* Norte · Sin fecha\n📞 *TELÉFONO:* No registrado"),
  );
  assert.equal(deliveryMessage([]), "");
});

test("Una parada conserva los pesos diferentes y suma el color en el encabezado", () => {
  const state = scenario();
  state.saleItems[0].unit_weight_kg = 50000;
  const message = deliveryMessage(pendingDeliveries(state).stops);
  assert.ok(message.includes("Rosado: *20 sacos*"));
  assert.ok(message.includes("• 2 sacos · color rosado (50 kg c/u)"));
  assert.ok(message.includes("• 3 sacos · color rosado (25 kg c/u)"));
});

persistenceTest(
  "Sedes persisten y las ventas nuevas parten en reparto sin alterar operaciones relacionadas",
  async (t) => {
    const f = await regressionFixture(t);
    const site = { id: "site-1", name: "Sede de prueba" };
    await f.run("SITE_SAVE", { ...site, address: " Puerta 3 ", maps_url: maps });
    await f.run("SITE_SAVE", site);
    await rejectsWithoutChange(
      f,
      () => f.run("SITE_SAVE", { ...site, maps_url: "javascript:alert(1)" }),
      /Google Maps/,
    );
    await rejectsWithoutChange(
      f,
      () => f.run("SALE_SAVE", salePayload(f.customer, { delivery_method: "BAD" })),
      /Modalidad/,
    );
    const id = await f.run("SALE_SAVE", salePayload(f.customer));
    assert.equal((await f.state()).sales.find((row) => row.id === id).delivery_method, "DELIVERY");
    const draft = await f.run(
      "SALE_SAVE",
      salePayload(f.customer, { confirm: false, delivery_method: "PICKUP" }),
    );
    const update = (id, delivery_method, extra = {}) =>
      f.run("SALE_DELIVERY_METHOD_UPDATE", { id, delivery_method, ...extra });
    await rejectsWithoutChange(f, () => update(draft, "DELIVERY"), /pendientes/);
    await rejectsWithoutChange(f, () => update(id, "DELIVERY", { deliver: true }), /modalidad/);
    await rejectsWithoutChange(f, () => update(id, "UNKNOWN"), /Modalidad/);
    await f.run("SALE_SAVE", salePayload(f.customer, { id: draft }));
    const before = await f.state();
    assert.equal(pendingDeliveries(before).clients.length, 1);
    assert.equal(before.sales.find((row) => row.id === draft).delivery_method, "PICKUP");
    await update(id, "PICKUP");
    const after = await f.state();
    assert.equal(after.corrections.at(-1).new_snapshot.delivery_method, "PICKUP");
    assert.equal(pendingDeliveries(after).clients.length, 0);
    assert.ok(deliveryMessage(pendingDeliveries(before).stops).includes("Puerta 3\n🗺️ *MAPS:* " + maps));
    assert.equal(after.sites.filter((s) => s.id === site.id).length, 1);
    for (const table of ["inventoryMovements", "payments", "productions", "saleItems", "customerSites"])
      assert.deepEqual(after[table], before[table]);
    await update(id, "DELIVERY");
    assert.equal(pendingDeliveries(await f.state()).clients.length, 1);
    await f.run("SALE_CANCEL", { id, reason: "Prueba de anulación" });
    await rejectsWithoutChange(f, () => update(id, "DELIVERY"), /pendientes/);
  },
);
