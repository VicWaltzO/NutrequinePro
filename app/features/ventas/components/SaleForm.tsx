import { useRef } from "react";
import { orderNominal } from "@/shared/lib/nominal-order.mjs";
import CustomerNameWarning from "@/features/clientes/components/CustomerNameWarning";
import { UserRound, CreditCard, Plus, X } from "lucide-react";
import { useSaleFormState } from "../hooks/useSaleFormState";
import { deliveryMethods } from "../domain/delivery-method.mjs";
import { unitLabels } from "@/shared/domain/presentation.mjs";
import { SaleLineEditor } from "./SaleLineEditor";
import { stock } from "@/lib/domain-preview.mjs";
import { Input, Select, Check, PaymentFields, money, weight, find } from "@/shared/ui";
import { Footer } from "@/shared/ui/FormFooter";
import type { FormProps } from "@/shared/types/forms";

export function SaleForm({ s: state, record, kind, submit, close, busy }: FormProps) {
  const {
    edit,
    siteContext,
    v: values,
    set,
    rows,
    setRows,
    paidAmount,
    setPaidAmount,
    quick,
    setQuick,
    newName,
    setNewName,
    duplicate,
    setDuplicate,
    update,
    missing,
    total,
    dup,
    matches,
    review,
    paid,
  } = useSaleFormState({ s: state, record, kind });
  const customerTrigger = useRef<HTMLButtonElement>(null);
  const customerSelect = useRef<HTMLSelectElement>(null);
  const hasProducts = rows.length > 0 && rows.every((row) => !!row.product_id);
  let submitLabel = "Confirmar venta";
  if (edit) submitLabel = "Registrar rectificación";
  else if (kind === "draft") submitLabel = "Guardar borrador";
  const toggleQuick = (field: string) => {
    setQuick(quick === field ? "" : field);
    setNewName("");
    setDuplicate(false);
  };
  const saveQuick = async () => {
    if (busy || !newName.trim() || (quick === "customer" && dup && !duplicate)) return;
    const result = await submit(quick === "customer" ? "CUSTOMER_SAVE" : "SITE_SAVE", {
      name: newName,
      is_active: true,
      ...(quick === "customer"
        ? { confirm_duplicate: duplicate, ...(duplicate ? { duplicate_review: review } : {}) }
        : {}),
      _keep_open: true,
    });
    if (typeof result === "string") {
      set(quick === "customer" ? "customer_id" : "site_id", result);
      setQuick("");
      if (quick === "customer") customerSelect.current?.focus();
    }
  };
  return (
    <form
      className="sale-form"
      onSubmit={async (event) => {
        event.preventDefault();
        if (!hasProducts || (!edit && values.site_link_mode === "LINK" && !values.confirm_site_link)) return;
        await submit(edit ? "SALE_CORRECT" : "SALE_SAVE", {
          ...values,
          delivery_method: edit ? undefined : values.delivery_method || undefined,
          ...(!edit && (kind === "draft" || !siteContext.needsChoice)
            ? { site_link_mode: "ONE_TIME", confirm_site_link: false }
            : {}),
          paid_amount: paidAmount ?? total / 100,
          items: rows,
          confirm: kind !== "draft",
          deliver: values.mode === "immediate",
          create_production: values.mode === "planned",
        });
      }}
    >
      <section className="sale-section sale-client" aria-label="Datos del cliente">
        <div className="sale-section-header">
          <h3 id="sale-client-title">
            <UserRound size={20} aria-hidden="true" />
            Cliente
          </h3>
          <span className="sale-section-meta">Datos de la operación</span>
        </div>
        <div className="sale-section-body">
          {!edit ? (
            <>
              <div className="sale-dates">
                <Input
                  label="Fecha de venta"
                  type="date"
                  required
                  value={values.sale_date}
                  onChange={(value) => set("sale_date", value)}
                />
                <Input
                  label="Fecha de entrega"
                  type="date"
                  required
                  value={values.delivery_date}
                  onInput={() => set("delivery_date_manual_override", true)}
                  onChange={(value) => set("delivery_date", value)}
                />
              </div>
              <Check
                label="Mantener esta fecha de entrega al cambiar la fecha de venta"
                value={values.delivery_date_manual_override}
                onChange={(value) => set("delivery_date_manual_override", value)}
              />
              {values.delivery_date < values.sale_date && (
                <p className="warning" role="status">
                  La entrega es anterior a la venta. Se guardará como regularización con ambas fechas.
                </p>
              )}
              <div className="sale-party-grid">
                {(["customer", "site"] as const).map((field) => {
                  const customer = field === "customer";
                  const caption = customer ? "Cliente" : "Sede destino";
                  const options = customer
                    ? state.customers.filter((row) => row.is_active && !row.deleted_at)
                    : state.sites.filter((row) => row.is_active);
                  return (
                    <div className="sale-party-field" key={field}>
                      <div className="sale-field-heading">
                        <label htmlFor={"sale-" + field}>{caption}</label>
                        <button
                          type="button"
                          className={customer ? "text-button sale-new-customer" : "text-button"}
                          aria-label={customer ? "Crear nuevo cliente" : undefined}
                          ref={customer ? customerTrigger : undefined}
                          aria-expanded={quick === field}
                          aria-controls={quick === field ? "sale-quick-create" : undefined}
                          disabled={busy}
                          onClick={() => toggleQuick(field)}
                        >
                          <Plus size={14} aria-hidden="true" />
                          {customer ? "Nuevo" : "Crear sede"}
                        </button>
                      </div>
                      <select
                        id={"sale-" + field}
                        ref={customer ? customerSelect : undefined}
                        aria-label={caption}
                        required
                        value={customer ? values.customer_id : values.site_id}
                        aria-describedby={
                          !customer && siteContext.needsChoice ? "sale-site-context" : undefined
                        }
                        onChange={(event) => set(customer ? "customer_id" : "site_id", event.target.value)}
                      >
                        <option value="">Seleccionar</option>
                        {customer
                          ? orderNominal(
                              options,
                              (x) => x.name,
                              (x) => x.id,
                            ).map((option) => (
                              <option key={option.id} value={option.id}>
                                {option.name}
                              </option>
                            ))
                          : [
                              { label: "Sedes del cliente", sites: siteContext.linked },
                              { label: "Otras sedes", sites: siteContext.other },
                            ]
                              .filter((group) => group.sites.length > 0)
                              .map((group) => (
                                <optgroup key={group.label} label={group.label}>
                                  {group.sites.map((option) => (
                                    <option key={option.id} value={option.id}>
                                      {option.name}
                                    </option>
                                  ))}
                                </optgroup>
                              ))}
                      </select>
                      {!customer && siteContext.needsChoice && (
                        <div className="sale-site-choice">
                          <p id="sale-site-context" className="warning" role="status">
                            <strong>Sede no vinculada.</strong> El cliente «{siteContext.customer?.name}» no
                            tiene un vínculo activo con «{siteContext.site?.name}».
                          </p>
                          {kind === "draft" ? (
                            <p className="sale-section-help">
                              El borrador guardará el destino sin vincularlo. Podrás elegir vincular la sede
                              al confirmar la venta.
                            </p>
                          ) : (
                            <fieldset aria-describedby="sale-site-context" disabled={busy}>
                              <legend>Uso de esta sede</legend>
                              <label className="check">
                                <input
                                  type="radio"
                                  name="sale-site-use"
                                  value="ONE_TIME"
                                  checked={values.site_link_mode === "ONE_TIME"}
                                  onChange={() => set("site_link_mode", "ONE_TIME")}
                                />
                                Solo esta venta
                              </label>
                              <p className="sale-section-help">
                                Guarda este destino sin cambiar las sedes habituales del cliente.
                              </p>
                              <label className="check">
                                <input
                                  type="radio"
                                  name="sale-site-use"
                                  value="LINK"
                                  checked={values.site_link_mode === "LINK"}
                                  onChange={() => set("site_link_mode", "LINK")}
                                />
                                Vincular sede
                              </label>
                              <p className="sale-section-help">
                                La sede quedará disponible para futuras ventas al confirmar esta venta.
                              </p>
                              {values.site_link_mode === "LINK" && (
                                <Check
                                  label="Confirmo vincular esta sede al cliente al confirmar la venta"
                                  value={values.confirm_site_link}
                                  onChange={(value) => set("confirm_site_link", value)}
                                />
                              )}
                            </fieldset>
                          )}
                        </div>
                      )}
                      {quick === field && (
                        <div className="sale-quick-create" id="sale-quick-create">
                          <Input
                            label={customer ? "Nombre del nuevo cliente" : "Nombre de sede"}
                            value={newName}
                            aria-describedby={customer && dup ? "quick-customer-name-matches" : undefined}
                            onChange={setNewName}
                            onKeyDown={(event) => {
                              if (event.key === "Enter") {
                                event.preventDefault();
                                void saveQuick();
                              }
                            }}
                          />
                          {customer && (
                            <CustomerNameWarning
                              id="quick-customer-name-matches"
                              matches={matches}
                              confirmed={duplicate}
                              onConfirm={setDuplicate}
                            />
                          )}
                          <div className="sale-quick-actions">
                            <button
                              type="button"
                              disabled={busy || !newName.trim() || (customer && dup && !duplicate)}
                              onClick={saveQuick}
                            >
                              Guardar {customer ? "cliente" : "sede"}
                            </button>
                            <button
                              type="button"
                              className="icon-button"
                              aria-label="Cancelar creación"
                              onClick={() => {
                                setQuick("");
                                if (customer) customerTrigger.current?.focus();
                              }}
                              disabled={busy}
                            >
                              <X size={17} />
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </>
          ) : (
            <dl className="sale-original-client">
              <div>
                <dt>Cliente</dt>
                <dd>{find(state, "customers", values.customer_id)?.name}</dd>
              </div>
              <div>
                <dt>Sede destino</dt>
                <dd>{find(state, "sites", values.site_id)?.name}</dd>
              </div>
              <div>
                <dt>Fecha de venta</dt>
                <dd>{values.sale_date}</dd>
              </div>
              <div>
                <dt>Fecha de entrega</dt>
                <dd>{record?.delivery_date ?? `${values.sale_date} (sin fecha propia registrada)`}</dd>
              </div>
            </dl>
          )}
        </div>
      </section>
      <SaleLineEditor state={state} rows={rows} setRows={setRows} update={update} total={total}>
        {!hasProducts && (
          <p className="notice" role="status">
            Agrega al menos un producto y completa todas las líneas.
          </p>
        )}
        {!edit && (
          <>
            <section className="sale-inventory" aria-label="Aviso de inventario" aria-live="polite">
              {missing.length > 0 && (
                <div className="warning">
                  <strong>Stock insuficiente</strong>
                  {missing.map(([id, required]) => (
                    <p key={id}>
                      {find(state, "products", id)?.name}: saldo {stock(state, id).quantity}, solicitado{" "}
                      {required.q}; faltan {Math.max(0, required.q - stock(state, id).quantity)}{" "}
                      {unitLabels(find(state, "products", id)).plural} y{" "}
                      {weight(Math.max(0, required.w - stock(state, id).weight_kg))}.
                    </p>
                  ))}
                  <p>Elija venta futura para continuar. El stock saldrá al entregar.</p>
                  <p>Saldo según movimientos; no acredita reserva ni recuento físico.</p>
                </div>
              )}
            </section>
            <section className="sale-delivery" aria-label="Entrega de productos">
              <div className="form-grid">
                <Select
                  label="Modalidad de entrega"
                  empty={record?.delivery_method ? false : "Por clasificar"}
                  value={values.delivery_method}
                  onChange={(value) => set("delivery_method", value)}
                  options={deliveryMethods}
                />
                <Select
                  label="Entrega"
                  required
                  empty={false}
                  value={values.mode}
                  onChange={(value) => set("mode", value)}
                  options={[
                    { id: "immediate", name: "Entregar ahora" },
                    { id: "future", name: "Venta futura · pendiente" },
                    { id: "planned", name: "Venta futura + lote a producir" },
                  ]}
                />
              </div>
              <p className="sale-section-help">
                {values.mode === "immediate"
                  ? "Al confirmar, se registrará la entrega de los productos."
                  : "La venta quedará pendiente hasta registrar su entrega. El pago no la entrega."}
                {values.mode !== "immediate" &&
                  !values.delivery_method &&
                  " Elija Reparto para incluirla en el detalle del repartidor."}
              </p>
            </section>
            {values.mode !== "immediate" && (
              <section className="sale-lot" aria-label="Vínculo a lote">
                <Select
                  order="nominal"
                  label="Asociar a un lote existente (opcional)"
                  value={values.production_id}
                  onChange={(value) => set("production_id", value)}
                  options={state.productions
                    .filter((row) => row.status !== "CANCELLED")
                    .map((row) => ({ id: row.id, name: row.code }))}
                />
                <p className="sale-section-help">
                  Solo los productos fabricables se incluyen en el lote a producir. Los de ingreso directo
                  requieren su propio abastecimiento. Vincular un lote no registra una entrega.
                </p>
              </section>
            )}
          </>
        )}
      </SaleLineEditor>
      <section className="sale-section sale-payments" aria-labelledby="sale-payments-title">
        <div className="sale-section-header">
          <h3 id="sale-payments-title">
            <CreditCard size={20} aria-hidden="true" />
            Pagos
          </h3>
          <span className="sale-section-meta">Condición y saldo</span>
        </div>
        <div className="sale-section-body">
          {!edit ? (
            <>
              <Select
                label="Condición"
                required
                empty={false}
                value={values.payment_condition}
                onChange={(value) => set("payment_condition", value)}
                options={[
                  { id: "CREDIT", name: "Crédito" },
                  { id: "CASH", name: "Contado" },
                ]}
              />
              {values.payment_condition === "CASH" ? (
                <>
                  <div className="form-grid sale-payment-fields">
                    <Input
                      label="Monto pagado S/"
                      type="number"
                      min="0"
                      step="0.01"
                      required
                      value={paidAmount ?? total / 100}
                      onChange={setPaidAmount}
                    />
                    {paid > 0 && (
                      <>
                        <PaymentFields v={values} set={set} />
                        <Input
                          label="Fecha del pago"
                          type="date"
                          required
                          value={values.payment_date ?? values.sale_date}
                          onChange={(value) => set("payment_date", value)}
                        />
                      </>
                    )}
                  </div>
                  <div className="summary-strip">
                    <span>Aplicado a la venta: {money(Math.min(total, paid))}</span>
                    <span>Saldo por cobrar: {money(Math.max(0, total - paid))}</span>
                    <strong>Saldo a favor: {money(Math.max(0, paid - total))}</strong>
                  </div>
                  <p className="sale-section-help">
                    El pago puede ser parcial. El excedente queda a favor del cliente y puede aplicarse a otra
                    venta desde el detalle del pago.
                  </p>
                </>
              ) : (
                <p className="sale-credit-summary">
                  Saldo por cobrar <strong>{money(total)}</strong>
                  <small>Puedes registrar el cobro después de confirmar la venta.</small>
                </p>
              )}
            </>
          ) : (
            <>
              <p className="notice">
                Se conservarán los valores originales. La rectificación ajustará inventario y saldo.
              </p>
              <Input
                label="Motivo de rectificación"
                required
                value={values.reason}
                onChange={(value) => set("reason", value)}
              />
            </>
          )}
          <Input label="Notas (opcional)" value={values.notes} onChange={(value) => set("notes", value)} />
        </div>
      </section>
      <Footer
        busy={busy}
        disabled={
          !hasProducts ||
          (!edit && values.site_link_mode === "LINK" && !values.confirm_site_link) ||
          (!edit && kind !== "draft" && values.mode === "immediate" && missing.length > 0)
        }
        close={close}
        label={submitLabel}
      />
    </form>
  );
}
