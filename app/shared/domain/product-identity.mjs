const identities = Object.freeze({
  "nutrelin adulto": Object.freeze({ tone: "nutrelin", color: "amarillo" }),
  "hi-performance": Object.freeze({ tone: "performance", color: "verde" }),
  potripregnant: Object.freeze({ tone: "potripregnant", color: "rosa" }),
  base: Object.freeze({ tone: "base", color: "blanco cálido" }),
});

export function productIdentity(name) {
  if (typeof name !== "string") return undefined;
  return identities[name.trim().toLowerCase()];
}
