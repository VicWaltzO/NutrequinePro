export interface ProductIdentity {
  tone: string;
  color: string;
}

export function productIdentity(name?: string): ProductIdentity | undefined;
