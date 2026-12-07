import type { AppState, CommandResult } from "./domain-types";
import type { PersistenceDatabase } from "./persistence-port";
export interface Identity {
  userId: string;
  displayName: string;
}
export interface ApplicationStore {
  loadState: () => Promise<AppState | null>;
  persistState: (before: AppState | null, after: AppState) => Promise<void>;
  ensureState: (identity: Identity) => Promise<AppState>;
  runCommand: (input: unknown, identity: Identity) => Promise<CommandResult>;
  runCommandWithReplay: (
    input: unknown,
    identity: Identity,
    options?: StoreOptions,
  ) => Promise<CommandResult & { replayed?: true }>;
  previewMicroConfiguration: (input: unknown) => Promise<Record<string, unknown>>;
  importMicroConfiguration: (
    input: unknown,
    identity: Identity,
    expectedRevision: number,
    previewHash: string,
    requestId: string,
  ) => Promise<CommandResult>;
}
export interface StoreOptions {
  microSubstitutionPolicies?: import("../shared/types/domain").MicroSubstitutionPolicy[];
  partialReservations?: boolean;
  microPreparationPolicies?: import("../shared/types/domain").MicroPreparationPolicy[];
}
export function createStore(binding: () => PersistenceDatabase, options?: StoreOptions): ApplicationStore;
