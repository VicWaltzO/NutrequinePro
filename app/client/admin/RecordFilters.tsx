import type { AppState } from "@/lib/domain-types";
import { Search } from "lucide-react";
import { Input, Select } from "@/shared/ui";
import type { Dispatch, SetStateAction } from "react";

export default function RecordFilters({
  s: state,
  view,
  tab = "",
  q,
  setQ,
  filter,
  setFilter,
  client,
  setClient,
  site,
  setSite,
  from,
  setFrom,
  to,
  setTo,
}: {
  s: AppState;
  view: string;
  tab?: string;
  q: string;
  setQ: Dispatch<SetStateAction<string>>;
  filter: string;
  setFilter: Dispatch<SetStateAction<string>>;
  client: string;
  setClient: Dispatch<SetStateAction<string>>;
  site: string;
  setSite: Dispatch<SetStateAction<string>>;
  from: string;
  setFrom: Dispatch<SetStateAction<string>>;
  to: string;
  setTo: Dispatch<SetStateAction<string>>;
}) {
  if (view === "productions" && tab === "formulas") return null;
  const ingredients = view === "productions" && tab === "ingredients";
  const paymentHistory = view === "collections" && tab === "payments";
  const saleHistory = view === "sales" && ["corrections", "returns"].includes(tab);
  const hasCustomer = view === "sales" || view === "collections";
  const hasStatus =
    (hasCustomer || view === "productions") && !ingredients && !paymentHistory && !saleHistory;
  let statusOptions: (string | { id: string; name: string })[] = [
    "DRAFT",
    "CONFIRMED",
    "RECTIFIED",
    "PENDING",
    "PARTIAL",
    "PAID",
    "DELIVERED",
    "CANCELLED",
  ];
  if (view === "productions" && tab === "journeys")
    statusOptions = [
      { id: "PENDING", name: "Pendiente de núcleos" },
      { id: "PARTIAL", name: "Vinculación parcial" },
      { id: "READY", name: "Núcleos vinculados" },
      { id: "CLOSED", name: "Molino cerrado" },
    ];
  else if (view === "productions") statusOptions = ["DRAFT", "CONFIRMED", "CLOSED", "CANCELLED"];
  else if (view === "collections") statusOptions = ["PENDING", "PARTIAL"];
  return (
    <div className="filters">
      <div className="search">
        <Search size={17} />
        <input
          aria-label="Buscar registros"
          placeholder={ingredients ? "Buscar insumo…" : "Buscar registros…"}
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
      </div>
      <Input label="Desde" type="date" value={from} onChange={setFrom} />
      <Input label="Hasta" type="date" value={to} onChange={setTo} />
      {hasCustomer && (
        <Select
          order="nominal"
          label="Cliente"
          value={client}
          onChange={setClient}
          options={state.customers}
          empty="Todos"
        />
      )}
      {hasCustomer && !paymentHistory && (
        <Select
          order="nominal"
          label="Sede"
          value={site}
          onChange={setSite}
          options={state.sites}
          empty="Todas"
        />
      )}
      {hasStatus && (
        <Select label="Estado" value={filter} onChange={setFilter} empty="Todos" options={statusOptions} />
      )}
      <button
        className="text-button"
        onClick={() => {
          setQ("");
          setFrom("");
          setTo("");
          setClient("");
          setSite("");
          setFilter("");
        }}
      >
        Limpiar
      </button>
    </div>
  );
}
