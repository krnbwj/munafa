/**
 * Inventory availability check. Without a live OMS, treats unknown SKUs as in-stock
 * and respects an optional `stock` map from memory / integrations.
 */
export function checkInventory(input: {
  skus: string[];
  stock?: Record<string, number>;
}): {
  ok: boolean;
  unavailable: string[];
  levels: Record<string, number | "unknown">;
} {
  const stock = input.stock ?? {};
  const levels: Record<string, number | "unknown"> = {};
  const unavailable: string[] = [];

  for (const sku of input.skus ?? []) {
    if (sku in stock) {
      const qty = Number(stock[sku]);
      levels[sku] = qty;
      if (qty <= 0) unavailable.push(sku);
    } else {
      levels[sku] = "unknown";
    }
  }

  return { ok: unavailable.length === 0, unavailable, levels };
}

/** @deprecated use checkInventory */
export async function check_inventory(input: Record<string, unknown>) {
  const skus = Array.isArray(input.skus)
    ? (input.skus as string[])
    : input.sku
      ? [String(input.sku)]
      : [];
  return checkInventory({
    skus,
    stock: input.stock as Record<string, number> | undefined,
  });
}
