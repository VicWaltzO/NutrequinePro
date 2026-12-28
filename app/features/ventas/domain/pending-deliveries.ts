import type { AppState, Customer, Site, PresentationUnit, SaleItem } from "../../../shared/types/domain";
import { unitLabels } from "../../../shared/domain/presentation.mjs";
import { productIdentity } from "../../../shared/domain/product-identity.mjs";
import { isPendingDelivery } from "./delivery-method.mjs";

type LoadLine = {
  color: string;
  presentation_unit_snapshot: PresentationUnit;
  grams: number;
  quantity: number;
};

export type OrderLine = Pick<SaleItem, "quantity" | "presentation_unit_snapshot" | "unit_weight_kg"> & {
  key: string;
  name: string;
};

type Stop = {
  customer: Customer;
  site?: Site;
  date?: string;
  bags: number;
  lines: Map<string, LoadLine>;
  orderLines: Map<string, OrderLine>;
};

const missing = "No registrado";
const recorded = (value?: string) => value?.trim() || missing;
const colorLabel = (value: string) => value.charAt(0).toLocaleUpperCase("es-PE") + value.slice(1);
const deliveryColor = (value?: string) => (value === "rosa" ? "rosado" : value || "Color no registrado");

function addLine(lines: Map<string, LoadLine>, line: LoadLine, splitWeight: boolean) {
  const key = JSON.stringify([line.color, line.presentation_unit_snapshot, splitWeight && line.grams]);
  const existing = lines.get(key);
  if (existing) existing.quantity += line.quantity;
  else lines.set(key, { ...line });
}

export function pendingDeliveries(state: AppState) {
  const customers = new Map(state.customers.map((row) => [row.id, row]));
  const sites = new Map(state.sites.map((row) => [row.id, row]));
  const products = new Map(
    state.products.map((row) => [
      row.id,
      { name: row.name, color: deliveryColor(productIdentity(row.name)?.color) },
    ]),
  );
  const items = new Map<string, SaleItem[]>();
  for (const item of state.saleItems) {
    if (item.is_current === false) continue;
    const group = items.get(item.sale_id) ?? [];
    group.push(item);
    items.set(item.sale_id, group);
  }

  let unclassified = 0;
  const grouped = new Map<string, Stop>();
  for (const sale of state.sales) {
    if (!isPendingDelivery(sale) || sale.delivery_method === "PICKUP") continue;
    if (sale.delivery_method !== "DELIVERY") {
      unclassified++;
      continue;
    }
    const customer = customers.get(sale.customer_id);
    const rows = items.get(sale.id);
    if (!customer || !rows) continue;
    // The destination on the sale also covers one-time sites and former links.
    const key = JSON.stringify([customer.id, sale.site_id, sale.delivery_date]);
    const stop = grouped.get(key) ?? {
      customer,
      site: sites.get(sale.site_id),
      date: sale.delivery_date,
      bags: 0,
      lines: new Map<string, LoadLine>(),
      orderLines: new Map<string, OrderLine>(),
    };
    for (const row of rows) {
      const unit = row.presentation_unit_snapshot ?? "BAG";
      const product = products.get(row.product_id);
      const key = JSON.stringify([row.product_id, unit, row.unit_weight_kg]);
      const entry = stop.orderLines.get(key);
      if (entry) entry.quantity += row.quantity;
      else
        stop.orderLines.set(key, {
          key,
          name: product?.name || "Producto sin nombre",
          quantity: row.quantity,
          presentation_unit_snapshot: unit,
          unit_weight_kg: row.unit_weight_kg,
        });
      if (unit === "BAG") stop.bags += row.quantity;
      addLine(
        stop.lines,
        {
          color: product?.color ?? "Color no registrado",
          presentation_unit_snapshot: unit,
          grams: row.unit_weight_kg,
          quantity: row.quantity,
        },
        true,
      );
    }
    grouped.set(key, stop);
  }

  const stops = [...grouped.values()].sort(
    (a, b) => b.bags - a.bags || (a.date || "9999").localeCompare(b.date || "9999"),
  );
  const byCustomer = new Map<string, { customer: Customer; stops: Stop[] }>();
  for (const stop of stops) {
    const entry = byCustomer.get(stop.customer.id) ?? { customer: stop.customer, stops: [] as Stop[] };
    entry.stops.push(stop);
    byCustomer.set(stop.customer.id, entry);
  }
  return { clients: [...byCustomer.values()], stops, unclassified };
}

function amount(line: Pick<LoadLine, "presentation_unit_snapshot" | "quantity">) {
  const labels = unitLabels(line);
  return `${line.quantity} ${line.quantity === 1 ? labels.singular : labels.plural}`;
}

export function loadSummary(stops: Stop[]) {
  const counts: Record<PresentationUnit, number> = { BAG: 0, BOTTLE: 0, UNIT: 0 };
  for (const stop of stops) {
    for (const line of stop.lines.values()) counts[line.presentation_unit_snapshot] += line.quantity;
  }
  return (Object.keys(counts) as PresentationUnit[])
    .filter((unit) => counts[unit] > 0)
    .map((unit) => amount({ presentation_unit_snapshot: unit, quantity: counts[unit] }))
    .join(" · ");
}

export function deliveryMessage(stops: Stop[]) {
  if (!stops.length) return "";
  const dates = stops.flatMap((stop) => (stop.date ? [stop.date] : [])).sort();
  const period = [...new Set([dates[0], dates.at(-1)])].join(" al ") || "Sin fecha";
  const totals = new Map<string, LoadLine>();
  for (const stop of stops) {
    for (const line of stop.lines.values()) addLine(totals, line, false);
  }
  const message = [
    `🚚 *ENTREGAS PENDIENTES — ${period}*`,
    "",
    "📦 *TOTALES*",
    ...Array.from(totals.values(), (line) => `• ${colorLabel(line.color)}: *${amount(line)}*`),
  ];
  for (const { customer, site, date, lines } of stops) {
    message.push(
      "",
      "━━━━━━━━━━━━━━",
      `👤 *CLIENTE:* ${customer.name}`,
      `📍 *SEDE:* ${recorded(site?.name)} · ${date || "Sin fecha"}`,
      `📞 *TELÉFONO:* ${recorded(customer.phone)}`,
      "",
      "🛒 *PEDIDO*",
      ...Array.from(lines.values(), (line) => {
        const weight = line.grams ? ` (${line.grams / 1000} kg c/u)` : "";
        return `• ${amount(line)} · color ${line.color}${weight}`;
      }),
      "",
      `🏠 *UBICACIÓN:* ${recorded(site?.address)}`,
      `🗺️ *MAPS:* ${recorded(site?.maps_url)}`,
    );
  }
  return message.join("\n");
}
