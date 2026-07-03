import { shopifyAdapter } from "@munafa/integrations";
import { Munafa } from "@munafa/sdk";

const munafa = new Munafa({ apiKey: process.env.MUNAFA_API_KEY ?? "demo", source: "shopify" });

export async function onShopifyWebhook(payload) {
  const event = shopifyAdapter.normalize(payload);
  return munafa.trackCartEvent(event.cart, event.type);
}
