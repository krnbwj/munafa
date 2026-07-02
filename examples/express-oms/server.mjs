import { Munafa } from "@munafa/sdk";
import { customOmsAdapter } from "@munafa/integrations";

const munafa = new Munafa({ apiKey: process.env.MUNAFA_API_KEY ?? "demo" });

export async function handleOmsWebhook(payload) {
  const event = customOmsAdapter.normalize(payload);
  return munafa.trackCartEvent(event.cart, event.type);
}
