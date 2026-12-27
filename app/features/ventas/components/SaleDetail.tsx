import { saleCommercialCost, costMoney } from "@/features/inventario/domain/commercial-cost.mjs";
import { saleSummary, deliveryAvailability } from "@/lib/domain-preview.mjs";
import { useState } from "react";
import { SortableTable, Metrics, Badge, History, money, weight, find, stamp, label } from "@/shared/ui";
import { deliveryMethodName, deliveryMethods, isPendingDelivery } from "../domain/delivery-method.mjs";
import type { DetailProps } from "@/shared/types/details";
import DownloadPdfButton from "@/features/documentos/components/DownloadPdfButton.tsx";
import { unitLabels } from "@/shared/domain/presentation.mjs";
import { SaleSupplyStatus } from "./SaleSupplyStatus";
export default function SaleDetail({ s: state, actor, id, open, run }: DetailProps) {
  const admin = actor.role === "ADMIN";
  const write = actor.role !== "VIEWER";
  const sale = find(state, "sales", id);
  const [method, setMethod] = useState("");
  if (!sale) return null;
  const a = saleSummary(state, sale);
  const economic = saleCommercialCost(state, id);
  const payments = state.paymentApplications.filter((x) => x.sale_id === id);
  const availability = sale.coverage_version === 1 ? [] : deliveryAvailability(state, a.items);
  const shortage =
    sale.coverage_version === 1
      ? a.coverage_status !== "READY_BY_STOCK"
      : availability.some((x) => x.missing_quantity || x.missing_weight);
  return (
    <>
      <div className="detail-heading">
        <div>
          <span className="eyebrow">VENTA · {sale.sale_date}</span>
          <h2>{sale.code}</h2>
          <p>
            {find(state, "customers", sale.customer_id)?.name} · {find(state, "sites", sale.site_id)?.name}
          </p>
        </div>
        <div className="status-group">
          <Badge value={sale.commercial_status} />
          <Badge value={a.financial_status} />
          <Badge value={sale.fulfillment_status} />
        </div>
      </div>
      <dl className="sale-original-client">
        <div>
          <dt>Fecha de venta</dt>
          <dd>{sale.sale_date}</dd>
        </div>
        <div>
          <dt>Fecha de entrega</dt>
          <dd>{sale.delivery_date ?? `${sale.sale_date} (sin fecha propia registrada)`}</dd>
        </div>
        <div>
          <dt id="delivery-method-label">Modalidad de entrega</dt>
          {admin && isPendingDelivery(sale) ? (
            <dd className="delivery-method">
              <select
                aria-labelledby="delivery-method-label"
                value={method || sale.delivery_method || ""}
                onChange={(event) => setMethod(event.target.value)}
              >
                {!sale.delivery_method && <option value="">Por clasificar</option>}
                {deliveryMethods.map(({ id, name }) => (
                  <option key={id} value={id}>
                    {name}
                  </option>
                ))}
              </select>
              {method && method !== sale.delivery_method && (
                <button
                  type="button"
                  onClick={async () => {
                    if (await run("SALE_DELIVERY_METHOD_UPDATE", { id, delivery_method: method }))
                      setMethod("");
                  }}
                >
                  Guardar modalidad
                </button>
              )}
            </dd>
          ) : (
            <dd>{deliveryMethodName(sale.delivery_method)}</dd>
          )}
        </div>
      </dl>
      <Metrics
        items={[
          { label: "Total comercial", value: money(a.total) },
          { label: "Cobrado", value: money(a.paid) },
          { label: "Saldo", value: money(a.balance) },
        ]}
      />
      <section className="panel" aria-label="Costo histórico comercial">
        <h3>Costo y margen de la entrega</h3>
        {economic.status === "RECOGNIZED" ? (
          <p>
            Costo reconocido: {money(costMoney(economic.cost)!)}. Margen comercial:{" "}
            {money(a.total - costMoney(economic.cost)!)}.
          </p>
        ) : (
          <p>
            {economic.status === "PENDING"
              ? "Costo y margen pendientes de valoración. La entrega permanece registrada."
              : "Sin valoración histórica en este registro. Los pedidos pendientes no reconocen costo de venta."}
          </p>
        )}
      </section>
      <div className="detail-actions">
        {admin &&
          ["CONFIRMED", "RECTIFIED"].includes(sale.commercial_status) &&
          sale.fulfillment_status === "PENDING" && (
            <button onClick={() => open("sale-delivery-date", sale)}>Cambiar fecha de entrega</button>
          )}
        <DownloadPdfButton kind="sale" id={id}>
          Descargar nota de venta PDF
        </DownloadPdfButton>
        {sale.commercial_status === "DRAFT" && write && (
          <button onClick={() => open("sale", sale, "sale")}>Editar / confirmar borrador</button>
        )}
        {sale.fulfillment_status === "PENDING" &&
          sale.commercial_status !== "DRAFT" &&
          sale.commercial_status !== "CANCELLED" &&
          write && (
            <button className="primary" disabled={shortage} onClick={() => run("SALE_DELIVER", { id })}>
              Registrar entrega
            </button>
          )}
        {a.balance > 0 && sale.commercial_status !== "DRAFT" && write && (
          <button onClick={() => open("payment", sale)}>Registrar pago</button>
        )}
        {["CONFIRMED", "RECTIFIED"].includes(sale.commercial_status) && admin && (
          <button onClick={() => open("sale", sale, "correct")}>Rectificar</button>
        )}
        {sale.fulfillment_status === "DELIVERED" && write && (
          <button onClick={() => open("return", sale)}>Devolución</button>
        )}
        {sale.commercial_status !== "CANCELLED" && admin && (
          <button
            className="danger"
            onClick={() => open("reason", { ...sale, _operation: "SALE_CANCEL" }, "reason")}
          >
            Anular
          </button>
        )}
      </div>
      <SaleSupplyStatus sale={sale} summary={a} state={state} />
      {sale.coverage_version !== 1 &&
        sale.fulfillment_status === "PENDING" &&
        !["DRAFT", "CANCELLED"].includes(sale.commercial_status) && (
          <section className="panel">
            <h3>Disponibilidad para esta entrega · legacy</h3>
            {shortage ? (
              <p className="warning">
                Falta stock de uno o más productos. Registre el ingreso o la producción pendiente, o
                rectifique las cantidades antes de registrar la entrega.
              </p>
            ) : (
              <p className="notice">
                Saldo suficiente según movimientos. No acredita reserva ni recuento físico; registrar la
                entrega requiere una acción explícita.
              </p>
            )}
            <SortableTable
              heads={[
                "Producto",
                "Venta (cantidad / peso)",
                "Saldo según movimientos (cantidad / peso)",
                "Faltan (cantidad / peso)",
              ]}
              rows={availability}
              values={[
                (x) => find(state, "products", x.product_id)?.name,
                (x) => [x.requested, x.weight],
                (x) => [x.quantity, x.weight_kg],
                (x) => [x.missing_quantity, x.missing_weight],
              ]}
              tie={(x) => [find(state, "products", x.product_id)?.name, x.product_id]}
            >
              {(x) => (
                <tr key={x.product_id}>
                  <td>
                    {find(state, "products", x.product_id)?.name} ·{" "}
                    {unitLabels(a.items.find((row) => row.product_id === x.product_id)).plural}
                  </td>
                  <td>
                    {x.requested} / {weight(x.weight)}
                  </td>
                  <td>
                    {x.quantity} / {weight(x.weight_kg)}
                  </td>
                  <td>
                    {x.missing_quantity} / {weight(x.missing_weight)}
                  </td>
                </tr>
              )}
            </SortableTable>
          </section>
        )}
      <section className="panel">
        <h3>Detalle comercial</h3>
        <SortableTable
          heads={[
            "Producto",
            "Cantidad",
            "Peso / unidad",
            "Peso total",
            "Precio lista",
            "Precio aplicado",
            "Subtotal",
          ]}
          rows={a.items}
          values={[
            (x) => find(state, "products", x.product_id)?.name,
            (x) => [x.quantity, unitLabels(x).singular],
            (x) => [x.unit_weight_kg, unitLabels(x).singular],
            (x) => x.total_weight_kg,
            (x) => x.reference_unit_price,
            (x) => [x.unit_price, unitLabels(x).singular],
            (x) => x.subtotal,
          ]}
          tie={(x) => [find(state, "products", x.product_id)?.name, x.id]}
        >
          {(x) => (
            <tr key={x.id}>
              <td>{find(state, "products", x.product_id)?.name}</td>
              <td>
                {x.quantity} {unitLabels(x).plural}
              </td>
              <td>
                {weight(x.unit_weight_kg)} / {unitLabels(x).singular}
              </td>
              <td>{weight(x.total_weight_kg)}</td>
              <td>{money(x.reference_unit_price)}</td>
              <td>
                {money(x.unit_price)} / {unitLabels(x).singular}
              </td>
              <td>{money(x.subtotal)}</td>
            </tr>
          )}
        </SortableTable>
        <p>
          {sale.payment_condition === "CASH" ? "Contado" : "Crédito"} · {sale.notes || "Sin notas"}
        </p>
        {sale.cancellation_reason && <p className="warning">Anulada: {sale.cancellation_reason}</p>}
      </section>
      <section className="panel">
        <h3>Pagos aplicados</h3>
        <SortableTable
          heads={["Pago", "Fecha", "Método", "Aplicado", "Estado"]}
          rows={payments}
          values={[
            (x) => find(state, "payments", x.payment_id)?.code,
            (x) => find(state, "payments", x.payment_id)?.payment_date,
            (x) => label(find(state, "payments", x.payment_id)?.payment_method ?? ""),
            (x) => x.applied_amount,
            (x) => state.paymentReversals.some((r) => r.payment_id === x.payment_id),
          ]}
          tie={(x) => [
            find(state, "payments", x.payment_id)?.payment_date,
            find(state, "payments", x.payment_id)?.code,
            x.id,
          ]}
        >
          {(x) => {
            const p = find(state, "payments", x.payment_id);
            if (!p) return null;
            const reversed = state.paymentReversals.some((r) => r.payment_id === p.id);
            return (
              <tr key={x.id}>
                <td>
                  <button className="text-button" onClick={() => open("payment-detail", p)}>
                    {p.code}
                  </button>
                </td>
                <td>{p.payment_date}</td>
                <td>{label(p.payment_method)}</td>
                <td>{money(x.applied_amount)}</td>
                <td>{reversed ? "Revertido" : "Registrado"}</td>
              </tr>
            );
          }}
        </SortableTable>
      </section>
      {state.saleProductionLinks.filter((x) => x.sale_id === id).length > 0 && (
        <section className="panel">
          <h3>Producciones vinculadas</h3>
          {state.saleProductionLinks
            .filter((x) => x.sale_id === id)
            .map((x) => {
              const p = find(state, "productions", x.production_id);
              if (!p) return null;
              return (
                <button key={x.id} onClick={() => open("production-detail", p)}>
                  {p.code} · {label(p.status)}
                </button>
              );
            })}
        </section>
      )}
      {state.returns
        .filter((x) => x.sale_id === id)
        .map((r) => (
          <section className="panel" key={r.id}>
            <h3>
              {r.code} · Devolución · {r.return_date}
            </h3>
            <p>
              {r.reason} · Reducción económica {money(r.economic_amount)}
            </p>
            <SortableTable
              heads={["Producto", "Cantidad", "Peso"]}
              rows={state.returnItems.filter((x) => x.return_id === r.id)}
              values={[
                (x) => find(state, "products", find(state, "saleItems", x.sale_item_id)?.product_id)?.name,
                (x) => [x.quantity, unitLabels(find(state, "saleItems", x.sale_item_id)).singular],
                (x) => x.weight_kg,
              ]}
              tie={(x) => [
                find(state, "products", find(state, "saleItems", x.sale_item_id)?.product_id)?.name,
                x.id,
              ]}
            >
              {(x) => (
                <tr key={x.id}>
                  <td>
                    {find(state, "products", find(state, "saleItems", x.sale_item_id)?.product_id)?.name}
                  </td>
                  <td>
                    {x.quantity} {unitLabels(find(state, "saleItems", x.sale_item_id)).plural}
                  </td>
                  <td>{weight(x.weight_kg)}</td>
                </tr>
              )}
            </SortableTable>
          </section>
        ))}
      <History s={state} type="SALE" id={id} />
      <p className="metadata">
        Creada por {find(state, "users", sale.created_by)?.name} · {stamp(sale.created_at)}
        {sale.delivered_at && " · Entregada " + stamp(sale.delivered_at)}
      </p>
    </>
  );
}
