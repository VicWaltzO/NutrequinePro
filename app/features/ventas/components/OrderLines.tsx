import type { OrderLine } from "../domain/pending-deliveries";
import { unitLabels } from "@/shared/domain/presentation.mjs";
import { kg } from "@/shared/lib/format";

export function OrderLines({ lines }: { lines: OrderLine[] }) {
  return (
    <span className="order-lines" role="list">
      {lines.map((line) => {
        const units = unitLabels(line);
        return (
          <span className="order-line" role="listitem" key={line.key}>
            <strong>{line.name}</strong>
            <span>
              {line.quantity} {line.quantity === 1 ? units.singular : units.plural}
              {line.unit_weight_kg > 0 && ` de ${kg(line.unit_weight_kg)} kg`}
            </span>
          </span>
        );
      })}
    </span>
  );
}
