import { useState } from "react";
import { adminFetch } from "@/client/session-api";
import type { AppState } from "@/lib/domain-types";

interface Preview {
  package_id: string;
  content_hash: string;
  base_revision: number;
  catalog: { new: number; identical: number; conflicts: number };
  formulas: { family: string; lines: number; total_grams_per_nucleus: number }[];
  conflicts: { kind: string }[];
  can_import: boolean;
  replayed: boolean;
}
export default function MicroConfigurationGuide({
  state,
  admin,
  reload,
}: {
  state: AppState;
  admin: boolean;
  reload: () => Promise<void>;
}) {
  const [preview, setPreview] = useState<Preview | null>(null);
  const [packet, setPacket] = useState<object | null>(null);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState("");
  if (!admin) return null;
  const choose = async (file?: File) => {
    setPreview(null);
    setPacket(null);
    setMessage("");
    if (!file) return;
    if (file.size > 200_000) {
      setMessage("El archivo supera el límite de 200 KB.");
      return;
    }
    try {
      const value = JSON.parse(await file.text());
      setPacket(value);
      const response = await adminFetch("/api/micro-configuration/preview", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ package: value }),
      });
      const result = (await response.json()) as Preview;
      setPreview(result);
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo validar el paquete.");
    }
  };
  const apply = async () => {
    if (!packet || !preview?.can_import || busy) return;
    setBusy(true);
    setMessage("");
    try {
      const response = await adminFetch("/api/micro-configuration/import", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          package: packet,
          expected_revision: preview.base_revision,
          preview_hash: preview.content_hash,
          request_id: crypto.randomUUID(),
        }),
      });
      await response.json();
      setMessage(
        "Configuración importada como borrador. Revise y publique cada fórmula; después registre una autorización explícita.",
      );
      setPreview(null);
      setPacket(null);
      await reload();
    } catch (error) {
      setMessage(error instanceof Error ? error.message : "No se pudo importar la configuración.");
    } finally {
      setBusy(false);
    }
  };
  const incomplete =
    state.microIngredients.length < 17 || !state.microFormulaHeads.some((head) => head.active_formula_id);
  return (
    <section className="panel micro-configuration-guide" aria-labelledby="micro-configuration-title">
      <h2 id="micro-configuration-title">Configuración inicial de microinsumos</h2>
      <ol>
        <li>
          Seleccione el paquete empresarial autorizado en JSON. El archivo se procesa en memoria y no se
          almacena.
        </li>
        <li>Revise el resumen y los conflictos antes de importar.</li>
        <li>La importación crea o reutiliza el catálogo y guarda las fórmulas como borradores.</li>
        <li>
          En <a href="#productions/formulas">Producción → Fórmulas</a>, publique cada borrador y registre la
          autorización aprobada.
        </li>
        <li>
          Registre existencias reales por el flujo de Inventario → Microinsumos; la configuración no crea
          saldos.
        </li>
      </ol>
      {incomplete && (
        <p role="status">La preparación inicial está pendiente. No se han creado existencias.</p>
      )}
      <label>
        Paquete JSON privado{" "}
        <input
          type="file"
          accept="application/json,.json"
          onChange={(event) => void choose(event.target.files?.[0])}
          disabled={busy}
        />
      </label>
      {preview && (
        <div aria-live="polite">
          <h3>Previsualización</h3>
          <p>
            Catálogo: {preview.catalog.new} nuevos · {preview.catalog.identical} idénticos ·{" "}
            {preview.catalog.conflicts} conflictos
          </p>
          {preview.formulas.map((formula) => (
            <p key={formula.family}>
              {formula.family}: {formula.lines} renglones · {formula.total_grams_per_nucleus} g por núcleo
            </p>
          ))}
          {preview.conflicts.length > 0 && (
            <p role="alert">Hay conflictos bloqueantes. Corrija el paquete y vuelva a previsualizar.</p>
          )}
          <button type="button" disabled={!preview.can_import || busy} onClick={() => void apply()}>
            {busy ? "Importando…" : "Importar como borrador"}
          </button>
        </div>
      )}
      {message && <p role={preview?.can_import === false ? "alert" : "status"}>{message}</p>}
    </section>
  );
}
