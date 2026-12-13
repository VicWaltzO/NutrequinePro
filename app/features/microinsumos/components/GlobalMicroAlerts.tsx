import { useEffect, useState } from "react";
import { TriangleAlert } from "lucide-react";
import { adminFetch, onSessionRequired, onSessionRestored } from "@/client/session-api";
import { alertWeight, type MicroAlertOverview } from "./preparation-view";
import type { AppState } from "@/lib/domain-types";

interface Snapshot {
  revision: number;
  alerts: MicroAlertOverview;
  diagnostics?: { family: string; status: string; reasons: string[] }[];
}

// Only retain the existing public preventive projection, never recipes or order evaluations.
export default function GlobalMicroAlerts({ state, context }: { state: AppState; context: string }) {
  const revision = state.revision;
  const [snapshot, setSnapshot] = useState<Snapshot | null>(null);
  const [error, setError] = useState(false);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    let active = true;
    // Each effect owns its requests. Cleanup also invalidates the entire effect
    // through active, so a previous revision/session cannot publish into this one.
    let sequence = 0;
    let controller: AbortController | undefined;
    const load = async () => {
      const request = ++sequence;
      controller?.abort();
      controller = new AbortController();
      setLoading(true);
      setError(false);
      try {
        const response = await adminFetch("/api/micro-preparations", { signal: controller.signal });
        const next: Snapshot = await response.json();
        if (!active || request !== sequence) return;
        if (next.revision !== revision) throw new Error("Revisión diferente");
        setSnapshot({
          revision: next.revision,
          alerts: { preventive: next.alerts.preventive, by_order: [] },
          diagnostics: next.diagnostics,
        });
      } catch {
        if (active && request === sequence) setError(true);
      } finally {
        if (active && request === sequence) setLoading(false);
      }
    };
    const unsubscribe = onSessionRequired(() => {
      ++sequence;
      controller?.abort();
      setSnapshot(null);
      setError(true);
      setLoading(false);
    });
    const unsubscribeRestored = onSessionRestored(load);
    void load();
    window.addEventListener("focus", load);
    return () => {
      active = false;
      ++sequence;
      controller?.abort();
      unsubscribe();
      unsubscribeRestored();
      window.removeEventListener("focus", load);
    };
  }, [revision, state, context]);

  const current = snapshot?.revision === revision;
  const preventive = current ? snapshot.alerts.preventive : null;
  return (
    <MicroAlertBanner
      preventive={preventive}
      loading={loading || (!current && !error)}
      error={error}
      diagnostics={current ? snapshot.diagnostics : []}
    />
  );
}

export function MicroAlertBanner({
  preventive,
  loading,
  error,
  diagnostics = [],
}: {
  preventive: MicroAlertOverview["preventive"] | null;
  loading: boolean;
  error: boolean;
  diagnostics?: { family: string; status: string; reasons: string[] }[];
}) {
  const warnings = preventive?.items.filter((item) => item.status !== "COVERED") ?? [];
  const low = warnings.filter((item) => item.status === "LOW").length;
  const unknown = warnings.length - low;
  const unavailable = new Set(preventive?.unavailable_families ?? []);
  const setupIssues = [
    ...diagnostics.filter((row) => unavailable.has(row.family)),
    ...[...unavailable]
      .filter((family) => !diagnostics.some((row) => row.family === family))
      .map((family) => ({ family, status: "UNKNOWN", reasons: ["REVIEW_REQUIRED"] })),
  ];
  const incomplete = setupIssues.length > 0 || unavailable.size > 0;
  if (!loading && !error && !warnings.length && !incomplete) return null;
  return (
    <section className="pending-stock global-micro-alerts" aria-label="Alertas globales de microinsumos">
      <div className="pending-stock-summary">
        <TriangleAlert size={20} aria-hidden="true" />
        <p role="status" aria-live="polite" aria-atomic="true">
          <strong>
            {loading
              ? "Actualizando avisos de microinsumos…"
              : error
                ? "Avisos de microinsumos no disponibles. Vuelva a actualizar los datos."
                : low
                  ? `${low} ${low === 1 ? "microinsumo requiere" : "microinsumos requieren"} reposición`
                  : "Microinsumos: revisión necesaria"}
          </strong>
          {!loading && !error && unknown > 0 && <span> · {unknown} con saldo no disponible</span>}
          {!loading && !error && incomplete && <span> · Mínimos incompletos</span>}
        </p>
      </div>
      <details>
        <summary>Ver detalle de microinsumos</summary>
        {(loading || error) && (
          <p className="pending-stock-help">
            El detalle anterior no se presenta como vigente. Actualice los datos para consultar los mínimos.
          </p>
        )}
        {!loading && !error && preventive && (
          <>
            {incomplete && (
              <>
                <p className="pending-stock-help">
                  La familia requiere revisar catálogo, fórmula o autorización. Los mínimos preventivos
                  disponibles pueden ser parciales.
                </p>
                <ul className="pending-stock-products" aria-label="Configuración pendiente por familia">
                  {setupIssues.map((item) => (
                    <li key={item.family}>
                      <strong>{item.family === "ROSADO" ? "Rosado" : "Verde/Amarillo"}</strong>
                      <p>
                        {item.reasons
                          .map(
                            (reason) =>
                              ({
                                CATALOG_INCOMPLETE: "Catálogo incompleto",
                                NO_ACTIVE_FORMULA: "Sin fórmula activa",
                                DRAFT_PENDING: "Fórmula en borrador",
                                AUTHORIZATION_MISSING: "Falta autorización",
                                INGREDIENT_INACTIVE: "Ingrediente inactivo",
                                REFERENCE_INCONSISTENT: "Revisión técnica necesaria",
                                REVIEW_REQUIRED: "Revisar preparación de la familia",
                                READY: "Lista",
                              })[reason] ?? "Revisión necesaria",
                          )
                          .join(" · ")}
                      </p>
                      <a href="#productions/formulas">Revisar fórmulas</a>
                    </li>
                  ))}
                </ul>
              </>
            )}
            <ul className="pending-stock-products" aria-label="Microinsumos con incidencias">
              {warnings.map((item) => (
                <li key={item.micro_ingredient_id}>
                  <strong>
                    ID {item.operational_id} · {item.name}
                  </strong>
                  <p>
                    {item.status === "UNAVAILABLE"
                      ? "Saldo no disponible; registre o revise la apertura."
                      : `Faltan ${alertWeight(item.missing_hundredths)} para el mínimo preventivo.`}
                  </p>
                </li>
              ))}
            </ul>
          </>
        )}
      </details>
    </section>
  );
}
