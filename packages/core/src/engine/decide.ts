import type { CartEvent } from "../types/events.js";
import type { DiscountDecision, DiscountOffer } from "../types/discount.js";
import type { Bounds } from "./bounds.js";
import { clampPercent, percentToAbsolute, respectAbsoluteCap } from "./bounds.js";
import { scoreDiscount } from "./score.js";
import { newDiscountCode } from "../events/id.js";
import { isActionableEvent } from "../events/validate.js";
import { createDiscountMandate } from "../mandate/create.js";

export interface DecideInput {
  event: CartEvent;
  bounds: Bounds;
  currency: string;
  regretRisk?: number;
  marginHeadroom?: number;
  loyaltyBoost?: number;
  ttlMinutes?: number;
  channel?: DiscountOffer["channel"];
  skillId?: string;
  reason?: string;
  /** When false, skip mandate emission (default true) */
  emitMandate?: boolean;
  signingSecret?: string;
}

export function decideDiscount(input: DecideInput): DiscountDecision {
  const traces: string[] = [];
  if (!isActionableEvent(input.event)) {
    return {
      offer: null,
      skipped: true,
      skipReason: `non-actionable event: ${input.event.type}`,
      confidence: 1,
      traces: ["skip:non-actionable"],
    };
  }

  const cart = input.event.cart;
  if (cart.amount <= 0) {
    return {
      offer: null,
      skipped: true,
      skipReason: "zero cart amount",
      confidence: 1,
      traces: ["skip:zero-amount"],
    };
  }

  const raw = scoreDiscount({
    cart,
    regretRisk: input.regretRisk ?? 0.55,
    marginHeadroom: input.marginHeadroom ?? 0.5,
    loyaltyBoost: input.loyaltyBoost ?? 0,
  });
  traces.push(`score:raw=${raw.toFixed(2)}`);

  let percent = clampPercent(raw, input.bounds);
  percent = respectAbsoluteCap(cart.amount, percent, input.bounds.maxAbsolute);
  traces.push(`score:clamped=${percent}`);

  const ttl = input.ttlMinutes ?? 45;
  const expiresAt = new Date(Date.now() + ttl * 60_000).toISOString();
  const channel = input.channel ?? cart.channelHint ?? "whatsapp";

  const offer: DiscountOffer = {
    code: newDiscountCode(),
    percent,
    absoluteValue: percentToAbsolute(cart.amount, percent),
    currency: input.currency,
    expiresAt,
    reason: input.reason ?? "Personalized offer to complete your cart",
    skillId: input.skillId,
    channel,
    userId: cart.userId,
  };

  const mandate =
    input.emitMandate === false
      ? null
      : createDiscountMandate({
          cartId: cart.sessionId ?? input.event.id,
          userRef: cart.userId,
          pct: percent,
          maxAmount: input.bounds.maxAbsolute,
          currency: input.currency,
          code: offer.code,
          expiresAt,
          reasonTrace: traces,
          signingSecret: input.signingSecret,
        });

  if (mandate) traces.push(`mandate:${mandate.mandate_id}`);

  return {
    offer,
    mandate,
    skipped: false,
    confidence: 0.7 + Math.min(0.25, (input.regretRisk ?? 0.55) * 0.3),
    traces,
  };
}
