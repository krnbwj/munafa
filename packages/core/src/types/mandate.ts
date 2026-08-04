/** AP2-compatible discount mandate — engine-bounded, never LLM-set. */
export interface DiscountMandate {
  mandate_id: string;
  cart_id: string;
  /** Hashed / pseudonymous — not raw user_id */
  user_ref: string;
  /** Bounded by config.discount */
  pct: number;
  max_amount?: number;
  currency: string;
  code?: string;
  expires_at: string;
  reason_trace: string[];
  /** HMAC / merchant key signature (self-signed OK for v0.1) */
  signature: string;
  mandate_format: "ap2-compatible";
}

export interface CreateMandateInput {
  cartId: string;
  userRef: string;
  pct: number;
  maxAmount?: number;
  currency: string;
  code?: string;
  expiresAt: string;
  reasonTrace: string[];
  /** Secret used for HMAC; defaults to MUNAFA_MANDATE_SECRET or "munafa-demo" */
  signingSecret?: string;
}
