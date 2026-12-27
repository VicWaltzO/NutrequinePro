import { productIdentity } from "../domain/product-identity.mjs";

export function ProductMarker({ name }: { name: string }) {
  const identity = productIdentity(name);
  if (!identity) return null;
  return (
    <span
      className={"product-marker product-marker-" + identity.tone}
      aria-hidden="true"
      title={"Identificación de " + name + ": " + identity.color}
    />
  );
}

export function ProductName({ name }: { name: string }) {
  return (
    <span className="product-name">
      {name}
      <ProductMarker name={name} />
    </span>
  );
}
