import {
  decideDiscount,
  newEventId,
  type CartEvent,
  type DiscountMandate,
  buildMunafaManifest,
} from "@munafa/core";
import { defaultConfig } from "@munafa/config";

export interface GetDiscountMandateArgs {
  cart_id: string;
  user_ref: string;
  item_amount: number;
  currency?: string;
  /** Optional agent base URL for live mode; unused in local decide path */
  agent_url?: string;
}

export interface GetDiscountMandateResult {
  mandate: DiscountMandate | null;
  skipped: boolean;
  skipReason?: string;
  traces: string[];
  offer_code?: string;
}

/**
 * MCP tool implementation: wraps `decideDiscount` against local engine / demo bounds.
 * Does not require a running agent — ideal for offline MCP clients and unit tests.
 */
export function getDiscountMandate(args: GetDiscountMandateArgs): GetDiscountMandateResult {
  const config = defaultConfig();
  if (process.env.MUNAFA_DEMO === "1") config.dryRun = true;

  const currency = args.currency ?? config.discount.currency;
  const event: CartEvent = {
    id: newEventId("mcp"),
    type: "add_to_cart",
    occurredAt: new Date().toISOString(),
    source: "sdk",
    cart: {
      userId: args.user_ref,
      amount: args.item_amount,
      currency,
      sessionId: args.cart_id,
      orderCount: 0,
      channelHint: "whatsapp",
      items: [{ sku: "MCP-ITEM", qty: 1, price: args.item_amount }],
    },
  };

  const decision = decideDiscount({
    event,
    bounds: config.discount,
    currency,
    regretRisk: 0.6,
    reason: "MCP get_discount_mandate",
    skillId: "mcp",
  });

  return {
    mandate: decision.mandate ?? null,
    skipped: decision.skipped,
    skipReason: decision.skipReason,
    traces: decision.traces,
    offer_code: decision.offer?.code,
  };
}

export function demoManifest(baseUrl = "http://localhost:8787") {
  const config = defaultConfig();
  return buildMunafaManifest({
    merchantId: config.projectId,
    brandId: config.brandId,
    offerEndpoint: `${baseUrl.replace(/\/$/, "")}/v1/offer`,
    maxDiscountPct: config.discount.maxPercent,
    currency: config.discount.currency,
  });
}

export const MCP_TOOL_NAME = "get_discount_mandate" as const;

export const MCP_TOOL_DESCRIPTOR = {
  name: MCP_TOOL_NAME,
  description:
    "Request an engine-bounded personalized discount mandate for a cart. Percent is never LLM-set.",
  inputSchema: {
    type: "object",
    properties: {
      cart_id: { type: "string", description: "Cart or session id" },
      user_ref: { type: "string", description: "Pseudonymous user reference" },
      item_amount: { type: "number", description: "Cart total in major currency units" },
      currency: { type: "string", description: "ISO currency code", default: "INR" },
    },
    required: ["cart_id", "user_ref", "item_amount"],
  },
};
