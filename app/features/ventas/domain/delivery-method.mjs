import { requireValue } from "../../../shared/domain/core.mjs";

export const deliveryMethods = [
  { id: "DELIVERY", name: "Reparto" },
  { id: "PICKUP", name: "Recojo en planta" },
];

export function deliveryMethodName(method) {
  return deliveryMethods.find((option) => option.id === method)?.name ?? "Por clasificar";
}

export function isPendingDelivery(sale) {
  return ["CONFIRMED", "RECTIFIED"].includes(sale.commercial_status) && sale.fulfillment_status === "PENDING";
}

export function validateDeliveryMethod(method) {
  requireValue(
    deliveryMethods.some((option) => option.id === method),
    "Modalidad de entrega inválida.",
  );
}
