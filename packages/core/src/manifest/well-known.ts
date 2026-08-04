/**
 * Merchant offer discovery document — served at `/.well-known/munafa`.
 * Static JSON first; signing lands at public launch.
 */
export interface MunafaWellKnownManifest {
  munafa_version: string;
  merchant_id: string;
  brand_id?: string;
  offer_endpoint: string;
  mandate_format: "ap2-compatible";
  supported_channels: Array<"agent" | "sms" | "whatsapp" | "push" | "in-app">;
  max_discount_pct: number;
  currency: string;
  /** Placeholder until public-key signing ships */
  public_key?: string;
}

export interface BuildManifestInput {
  merchantId: string;
  brandId?: string;
  offerEndpoint: string;
  maxDiscountPct: number;
  currency: string;
  publicKey?: string;
  supportedChannels?: MunafaWellKnownManifest["supported_channels"];
}

export function buildMunafaManifest(input: BuildManifestInput): MunafaWellKnownManifest {
  return {
    munafa_version: "0.1",
    merchant_id: input.merchantId,
    brand_id: input.brandId,
    offer_endpoint: input.offerEndpoint,
    mandate_format: "ap2-compatible",
    supported_channels: input.supportedChannels ?? ["agent", "sms", "whatsapp", "push", "in-app"],
    max_discount_pct: input.maxDiscountPct,
    currency: input.currency,
    public_key: input.publicKey,
  };
}
