import { useEffect, useMemo, useRef, useState } from "react";
import type { AppState } from "@/lib/domain-types";
import { Empty } from "@/shared/ui";
import { OrderLines } from "./OrderLines";
import { orderNominal } from "@/shared/lib/nominal-order.mjs";
import { deliveryMessage, loadSummary, pendingDeliveries } from "../domain/pending-deliveries";

export function DeliveryExport({ state, close }: { state: AppState; close: () => void }) {
  const { clients, stops, unclassified } = useMemo(() => {
    const pending = pendingDeliveries(state);
    return {
      ...pending,
      clients: orderNominal(
        pending.clients,
        (row) => row.customer.name,
        (row) => row.customer.id,
      ),
    };
  }, [state]);
  const [selected, setSelected] = useState(new Set<string>());
  const [status, setStatus] = useState<"ready" | "copying" | "copied" | "manual">("ready");
  const fallback = useRef<HTMLTextAreaElement>(null);
  const included = stops.filter((stop) => selected.has(stop.customer.id));
  const busy = status === "copying";
  useEffect(() => {
    if (status === "manual") {
      fallback.current?.focus();
      fallback.current?.select();
    }
  }, [status]);

  function choose(ids: Set<string>) {
    setSelected(ids);
    setStatus("ready");
  }

  async function copy() {
    if (busy || !included.length) return;
    setStatus("copying");
    try {
      await navigator.clipboard.writeText(deliveryMessage(included));
      setStatus("copied");
    } catch {
      setStatus("manual");
    }
  }

  return (
    <div className="delivery-export">
      {unclassified > 0 && (
        <p className="warning">
          {unclassified === 1
            ? "Queda 1 pedido por clasificar."
            : `Quedan ${unclassified} pedidos por clasificar.`}{" "}
          Un administrador puede indicar la modalidad en el detalle de cada venta futura.
        </p>
      )}
      {!clients.length ? (
        <Empty text="No hay entregas pendientes de reparto." />
      ) : (
        <>
          <div className="delivery-toolbar">
            <p>
              Seleccione los clientes para incluir todas sus entregas pendientes de reparto, sin aplicar los
              filtros del historial.
            </p>
            <button
              type="button"
              className="text-button"
              disabled={busy}
              onClick={() =>
                choose(
                  selected.size === clients.length
                    ? new Set()
                    : new Set(clients.map(({ customer }) => customer.id)),
                )
              }
            >
              {selected.size === clients.length ? "Desmarcar todos" : "Marcar todos"}
            </button>
          </div>
          {clients.map(({ customer, stops: destinations }) => (
            <label className="delivery-client" key={customer.id}>
              <input
                type="checkbox"
                disabled={busy}
                checked={selected.has(customer.id)}
                onChange={(event) => {
                  const next = new Set(selected);
                  if (event.target.checked) next.add(customer.id);
                  else next.delete(customer.id);
                  choose(next);
                }}
              />
              <span>
                <strong>{customer.name}</strong> {customer.code && <small>· {customer.code}</small>}
                {destinations.map((stop) => (
                  <span className="delivery-stop" key={JSON.stringify([stop.site?.id, stop.date])}>
                    <strong>{stop.site?.name || "Sede no registrada"}</strong>
                    <span>{stop.date || "Sin fecha"}</span>
                    <OrderLines lines={[...stop.orderLines.values()]} />
                  </span>
                ))}
              </span>
            </label>
          ))}
          {status === "manual" && (
            <div className="delivery-manual">
              <p role="alert" className="warning">
                El navegador no permitió copiar. Seleccione el texto y use la opción Copiar del dispositivo.
              </p>
              <textarea
                ref={fallback}
                aria-label="Detalle de entregas"
                readOnly
                rows={9}
                value={deliveryMessage(included)}
              />
              <button
                type="button"
                onClick={() => {
                  fallback.current?.focus();
                  fallback.current?.select();
                }}
              >
                Seleccionar texto
              </button>
            </div>
          )}
        </>
      )}
      <footer className="form-footer">
        {!!clients.length && (
          <span role="status">
            {status === "copied"
              ? "Detalle de entregas copiado"
              : included.length
                ? `${included.length} ${included.length === 1 ? "parada" : "paradas"} · ${loadSummary(included)}`
                : "Sin clientes seleccionados"}
          </span>
        )}
        <button type="button" className="secondary" onClick={close}>
          {clients.length && status !== "copied" ? "Cancelar" : "Listo"}
        </button>
        {!!clients.length && (
          <button type="button" className="primary" disabled={busy || !included.length} onClick={copy}>
            {busy ? "Copiando…" : "Copiar detalle"}
          </button>
        )}
      </footer>
    </div>
  );
}
