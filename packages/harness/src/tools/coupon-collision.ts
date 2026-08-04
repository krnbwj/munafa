/** In-memory coupon code collision checks for a single agent process. */
const issued = new Set<string>();

export function resetCouponCollisionStore() {
  issued.clear();
}

export function couponCollision(input: {
  code: string;
  /** If true, reserve the code when free. Default true. */
  reserve?: boolean;
}): { collision: boolean; code: string; reserved: boolean } {
  const code = String(input.code || "").trim().toUpperCase();
  if (!code) {
    return { collision: true, code, reserved: false };
  }
  if (issued.has(code)) {
    return { collision: true, code, reserved: false };
  }
  const reserve = input.reserve !== false;
  if (reserve) issued.add(code);
  return { collision: false, code, reserved: reserve };
}

export function hasIssuedCoupon(code: string): boolean {
  return issued.has(String(code).trim().toUpperCase());
}
