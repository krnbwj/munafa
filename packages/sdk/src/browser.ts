/** Lightweight browser snippet helpers for storefronts. */
export function injectAddToCartHook(
  handler: (detail: { userId: string; amount: number; sku: string; qty: number }) => void,
) {
  if (typeof window === "undefined") return () => {};
  const listener = (ev: Event) => {
    const ce = ev as CustomEvent;
    if (ce.detail) handler(ce.detail);
  };
  window.addEventListener("munafa:add_to_cart", listener);
  return () => window.removeEventListener("munafa:add_to_cart", listener);
}

export function emitAddToCart(detail: {
  userId: string;
  amount: number;
  sku: string;
  qty: number;
}) {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new CustomEvent("munafa:add_to_cart", { detail }));
}
