import type { AppState, Sale, OpenModal } from "@/lib/domain-types";
import { saleSummary } from "@/lib/domain-preview.mjs";
import { deliveryMethodName, isPendingDelivery } from "../domain/delivery-method.mjs";
import { label, Badge, SortableTable, Empty, money, find } from "@/shared/ui";
import { OrderLines } from "./OrderLines";

export default function SaleTable({
  context = "",
  s: state,
  write,
  open,
  rows,
}: {
  context?: string;
  s: AppState;
  write: boolean;
  open: OpenModal;
  rows: Sale[];
}) {
  const salesView = context.startsWith("sales:");
  return rows.length ? (
    <SortableTable
      heads={["Venta / fecha", "Cliente", "Sede", "Total", "Pagado", "Saldo", "Finanzas", "Entrega"]}
      rows={rows}
      values={[
        (x) => [x.sale_date, x.code],
        (x) => find(state, "customers", x.customer_id)?.name,
        (x) => find(state, "sites", x.site_id)?.name,
        (x) => saleSummary(state, x).total,
        (x) => saleSummary(state, x).paid,
        (x) => saleSummary(state, x).balance,
        (x) =>
          label(
            ["DRAFT", "CANCELLED"].includes(x.commercial_status)
              ? x.commercial_status
              : saleSummary(state, x).financial_status,
          ),
        (x) => label(x.fulfillment_status),
      ]}
      tie={(x) => [x.sale_date, x.code, x.id]}
      context={context}
    >
      {(x) => {
        const a = saleSummary(state, x);
        let status = a.financial_status;
        if (x.commercial_status === "CANCELLED") status = "CANCELLED";
        else if (x.commercial_status === "DRAFT") status = "DRAFT";
        return (
          <tr key={x.id}>
            <td>
              <button className="row-link" onClick={() => open("sale-detail", x)}>
                {x.code}
              </button>
              <small>{x.sale_date}</small>
            </td>
            <td>
              {find(state, "customers", x.customer_id)?.name}
              {salesView && (
                <OrderLines
                  lines={a.items.map((item) => ({
                    ...item,
                    key: item.id,
                    name: find(state, "products", item.product_id)?.name || "Producto sin nombre",
                  }))}
                />
              )}
            </td>
            <td data-label={salesView ? "Sede" : undefined}>
              {find(state, "sites", x.site_id)?.name || (salesView ? "Sede no registrada" : "")}
            </td>
            <td data-label={salesView ? "Total" : undefined}>{money(a.total)}</td>
            <td data-label={salesView ? "Pagado" : undefined}>{money(a.paid)}</td>
            <td data-label={salesView ? "Saldo" : undefined} className="strong">
              {money(a.balance)}
            </td>
            <td data-label={salesView ? "Finanzas" : undefined}>
              <Badge value={status} />
            </td>
            <td data-label={salesView ? "Entrega" : undefined}>
              <Badge value={x.fulfillment_status} />
              {salesView && isPendingDelivery(x) && (
                <small>
                  {deliveryMethodName(x.delivery_method)} · {x.delivery_date || "Sin fecha"}
                </small>
              )}
            </td>
          </tr>
        );
      }}
    </SortableTable>
  ) : (
    <Empty
      text="No hay ventas en esta vista."
      action={write && <button onClick={() => open("sale")}>Registrar venta</button>}
    />
  );
}
