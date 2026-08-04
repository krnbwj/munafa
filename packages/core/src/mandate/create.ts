import { createHmac, createHash, randomUUID } from "node:crypto";
import type { CreateMandateInput, DiscountMandate } from "../types/mandate.js";

function hashUserRef(raw: string): string {
  return createHash("sha256").update(raw).digest("hex").slice(0, 24);
}

function signPayload(payload: string, secret: string): string {
  return createHmac("sha256", secret).update(payload).digest("hex");
}

/** Canonical string used for HMAC — field order is stable. */
export function mandateSigningPayload(m: Omit<DiscountMandate, "signature">): string {
  return [
    m.mandate_id,
    m.cart_id,
    m.user_ref,
    String(m.pct),
    m.max_amount ?? "",
    m.currency,
    m.code ?? "",
    m.expires_at,
    m.reason_trace.join("|"),
    m.mandate_format,
  ].join(":");
}

/**
 * Build a self-signed DiscountMandate. `pct` must already be engine-bounded —
 * this helper does not re-clamp (callers use decideDiscount first).
 */
export function createDiscountMandate(input: CreateMandateInput): DiscountMandate {
  const secret = input.signingSecret ?? process.env.MUNAFA_MANDATE_SECRET ?? "munafa-demo";
  const user_ref = input.userRef.startsWith("u_") ? input.userRef : `u_${hashUserRef(input.userRef)}`;

  const unsigned: Omit<DiscountMandate, "signature"> = {
    mandate_id: `man_${randomUUID().replace(/-/g, "").slice(0, 16)}`,
    cart_id: input.cartId,
    user_ref,
    pct: input.pct,
    max_amount: input.maxAmount,
    currency: input.currency,
    code: input.code,
    expires_at: input.expiresAt,
    reason_trace: [...input.reasonTrace],
    mandate_format: "ap2-compatible",
  };

  return {
    ...unsigned,
    signature: signPayload(mandateSigningPayload(unsigned), secret),
  };
}

export function verifyDiscountMandate(
  mandate: DiscountMandate,
  signingSecret?: string,
): boolean {
  const secret = signingSecret ?? process.env.MUNAFA_MANDATE_SECRET ?? "munafa-demo";
  const { signature, ...rest } = mandate;
  const expected = signPayload(mandateSigningPayload(rest), secret);
  return expected === signature;
}

export { hashUserRef };
