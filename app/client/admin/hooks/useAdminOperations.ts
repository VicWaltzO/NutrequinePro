import { ApiError } from "../../session-api";
import { useEffect, useState } from "react";
import { errorMessage } from "@/lib/domain-types";
import type { AppState, User, EditorRecord } from "@/lib/domain-types";
import { createCommandRequest } from "@/lib/command-request.mjs";
import type { Modal } from "@/shared/types/admin";
import { fetchAdminState, submitAdminCommand } from "../admin-api";
export function useAdminOperations() {
  const [state, setState] = useState<AppState | null>(null);
  const [actor, setActor] = useState<User | null>(null);
  const [modal, setModal] = useState<Modal | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [toast, setToast] = useState("");
  const [requests] = useState(createCommandRequest);
  const reload = async () => {
    try {
      const responseBody = await fetchAdminState();
      setState(responseBody.state);
      setActor(responseBody.actor);
      setError("");
    } catch (e) {
      setError(errorMessage(e, "No se pudieron cargar los datos."));
    }
  };
  useEffect(() => {
    let active = true;
    fetchAdminState()
      .then((responseBody) => {
        if (active) {
          setState(responseBody.state);
          setActor(responseBody.actor);
          setError("");
        }
      })
      .catch((e) => {
        if (active) {
          setError(errorMessage(e, "No se pudieron cargar los datos."));
        }
      });
    return () => {
      active = false;
    };
  }, []);
  useEffect(() => {
    const refresh = (event: Event) => {
      const value = (event as CustomEvent<{ state: AppState; actor: User }>).detail;
      if (value?.state && value?.actor) {
        setState(value.state);
        setActor(value.actor);
      }
    };
    window.addEventListener("nqp:state-refreshed", refresh);
    return () => window.removeEventListener("nqp:state-refreshed", refresh);
  }, []);
  useEffect(() => {
    if (toast) {
      const toastTimeout = setTimeout(() => setToast(""), 5000);
      return () => clearTimeout(toastTimeout);
    }
  }, [toast]);
  const open = (type: string, record?: EditorRecord, kind?: string) => {
    setError("");
    requests.reset();
    setModal({ type, record, kind });
  };
  const close = () => {
    if (!busy) {
      setModal(null);
      setError("");
      requests.reset();
    }
  };
  const run = async (
    type: string,
    operationPayload: object,
    stableRequestId?: string,
  ): Promise<string | true | null> => {
    if (busy) return null;
    const { _keep_open, ...payload } = operationPayload as { _keep_open?: boolean };
    const fingerprint = JSON.stringify({ type, payload });
    const generatedId = requests.begin(fingerprint);
    const requestId = generatedId ? (stableRequestId ?? generatedId) : null;
    if (!requestId) return null;
    setBusy(true);
    setError("");
    try {
      const responseBody = await submitAdminCommand(type, payload, requestId);
      setState(responseBody.state);
      requests.reset();
      setToast("Operación registrada.");
      if (!_keep_open) {
        if (type.startsWith("SALE_") && responseBody.result) {
          setModal({ type: "sale-detail", record: { id: responseBody.result } });
        } else if (type.startsWith("PRODUCTION_") && responseBody.result) {
          setModal({ type: "production-detail", record: { id: responseBody.result } });
        } else if (["PAYMENT_CREATE", "PAYMENT_APPLY_CREDIT"].includes(type) && responseBody.result) {
          setModal({ type: "payment-detail", record: { id: responseBody.result } });
        } else {
          setModal(null);
        }
      }
      return responseBody.result ?? true;
    } catch (e) {
      if (type === "CUSTOMER_SAVE" && e instanceof ApiError && e.status === 422) {
        // Only an explicit rejection is safe to refresh. An uncertain transport
        // outcome must preserve the original payload and request ID for T03 replay.
        try {
          const current = await fetchAdminState();
          setState(current.state);
          setActor(current.actor);
        } catch {
          /* Keep the original command error; the user can retry/reload. */
        }
      }
      setError(errorMessage(e, "No se pudo guardar. Vuelva a intentar."));
      return null;
    } finally {
      requests.finish();
      setBusy(false);
    }
  };
  return { s: state, actor, modal, error, busy, toast, reload, open, close, run };
}
