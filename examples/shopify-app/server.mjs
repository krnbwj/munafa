/**
 * Shopify → Munafa example
 *
 * Run agent:  MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev
 * Run this:   node examples/shopify-app/server.mjs
 *
 * Then POST a cart webhook to http://localhost:9091/webhooks/carts/create
 */
import { createServer } from "node:http";
import { createHmac, timingSafeEqual } from "node:crypto";

const AGENT = process.env.MUNAFA_AGENT_URL ?? "http://localhost:8787";
const SECRET = process.env.SHOPIFY_WEBHOOK_SECRET ?? "munafa-demo-secret";
const PORT = Number(process.env.PORT ?? 9091);

function verifyHmac(raw, hmacHeader) {
  if (!hmacHeader) return process.env.MUNAFA_DEMO === "1";
  const digest = createHmac("sha256", SECRET).update(raw).digest("base64");
  try {
    return timingSafeEqual(Buffer.from(digest), Buffer.from(hmacHeader));
  } catch {
    return false;
  }
}

function normalizeShopifyCart(payload) {
  const lineItems = payload.line_items ?? payload.items ?? [];
  const amount = Number(
    payload.total_price ??
      lineItems.reduce((s, i) => s + Number(i.price ?? 0) * Number(i.quantity ?? 1), 0),
  );
  return {
    id: `shopify_${payload.id ?? Date.now()}`,
    type: "add_to_cart",
    occurredAt: new Date().toISOString(),
    source: "shopify",
    cart: {
      userId: String(payload.customer?.id ?? payload.user_id ?? payload.token ?? "anon"),
      sessionId: String(payload.token ?? payload.id ?? ""),
      amount,
      currency: payload.currency ?? "INR",
      orderCount: Number(payload.customer?.orders_count ?? 0),
      channelHint: "whatsapp",
      items: lineItems.map((i) => ({
        sku: String(i.sku ?? i.variant_id ?? i.product_id ?? "sku"),
        title: i.title,
        qty: Number(i.quantity ?? 1),
        price: Number(i.price ?? 0),
      })),
    },
  };
}

const server = createServer(async (req, res) => {
  if (req.method === "GET" && req.url === "/health") {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, forwardsTo: AGENT }));
    return;
  }

  if (req.method === "POST" && req.url?.startsWith("/webhooks/")) {
    const chunks = [];
    for await (const c of req) chunks.push(c);
    const raw = Buffer.concat(chunks);
    const hmac = req.headers["x-shopify-hmac-sha256"];
    if (!verifyHmac(raw, hmac)) {
      res.writeHead(401, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: "invalid hmac" }));
      return;
    }
    try {
      const payload = JSON.parse(raw.toString("utf8"));
      const event = normalizeShopifyCart(payload);
      const upstream = await fetch(`${AGENT}/v1/events`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(event),
      });
      const body = await upstream.json();
      res.writeHead(upstream.status, { "content-type": "application/json" });
      res.end(JSON.stringify(body));
    } catch (err) {
      res.writeHead(400, { "content-type": "application/json" });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  res.writeHead(404);
  res.end("not found");
});

server.listen(PORT, () => {
  console.log(`Shopify→Munafa bridge on :${PORT}`);
  console.log(`  POST /webhooks/carts/create  → ${AGENT}/v1/events`);
});
