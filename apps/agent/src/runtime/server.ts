import { createServer } from "node:http";
import {
  parseCartEvent,
  newEventId,
  buildMunafaManifest,
  type CartEvent,
} from "@munafa/core";
import { createDiscountPipeline } from "../pipelines/discount-pipeline.js";
import { CartWatcher } from "../watchers/cart-watcher.js";
import { defaultConfig } from "@munafa/config";

function demoCartEvent(): CartEvent {
  return {
    id: newEventId("demo"),
    type: "add_to_cart",
    occurredAt: new Date().toISOString(),
    source: "sdk",
    cart: {
      userId: "demo_shopper",
      amount: 1899,
      currency: "INR",
      orderCount: 0,
      channelHint: "whatsapp",
      sessionId: `demo_${Date.now()}`,
      items: [
        { sku: "TEE-01", title: "Organic Tee", qty: 1, price: 1299 },
        { sku: "SOCK-02", title: "Merino Socks", qty: 1, price: 600 },
      ],
    },
  };
}

function cors(res: import("node:http").ServerResponse) {
  res.setHeader("access-control-allow-origin", "*");
  res.setHeader("access-control-allow-methods", "GET,POST,OPTIONS");
  res.setHeader("access-control-allow-headers", "content-type,authorization");
}

export function startAgentServer(port = Number(process.env.PORT ?? 8787)) {
  const config = defaultConfig();
  config.dryRun = process.env.MUNAFA_DRY_RUN !== "0";
  if (process.env.MUNAFA_DEMO === "1") config.dryRun = true;

  // Optional skill/channel overrides from dashboard-exported env
  if (process.env.MUNAFA_SKILLS) {
    config.skills = process.env.MUNAFA_SKILLS.split(",").map((s) => s.trim()).filter(Boolean);
  }
  if (process.env.MUNAFA_CHANNELS) {
    config.channels = process.env.MUNAFA_CHANNELS.split(",").map((s) => s.trim()).filter(Boolean) as typeof config.channels;
  }

  const pipeline = createDiscountPipeline(config);
  const watcher = new CartWatcher();
  watcher.onEvent(async (event) => {
    console.info(`[munafa:watch] ${event.type} user=${event.cart.userId} amount=${event.cart.amount}`);
  });

  const server = createServer(async (req, res) => {
    cors(res);
    const url = new URL(req.url ?? "/", `http://${req.headers.host ?? "localhost"}`);
    const path = url.pathname;

    if (req.method === "OPTIONS") {
      res.writeHead(204);
      res.end();
      return;
    }

    if (req.method === "GET" && path === "/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          ok: true,
          service: "munafa-agent",
          mode: pipeline.mode,
          dryRun: config.dryRun,
          scheduled: pipeline.scheduler.size(),
          offers: pipeline.listRecentOffers(1).length >= 0 ? pipeline.store.listEvents().length : 0,
          events: pipeline.store.listEvents().length,
        }),
      );
      return;
    }

    if (req.method === "GET" && (path === "/.well-known/munafa" || path === "/v1/manifest")) {
      const host = req.headers.host ?? `localhost:${port}`;
      const proto = (req.headers["x-forwarded-proto"] as string) || "http";
      const base = process.env.MUNAFA_PUBLIC_URL ?? `${proto}://${host}`;
      const manifest = buildMunafaManifest({
        merchantId: config.projectId,
        brandId: config.brandId,
        offerEndpoint: `${base.replace(/\/$/, "")}/v1/offer`,
        maxDiscountPct: config.discount.maxPercent,
        currency: config.discount.currency,
        publicKey: process.env.MUNAFA_PUBLIC_KEY,
      });
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify(manifest, null, 2));
      return;
    }

    if (req.method === "GET" && path === "/v1/demo") {
      try {
        const event = demoCartEvent();
        const result = await pipeline.handle(event);
        await watcher.ingest(event);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ demo: true, event, ...result }, null, 2));
      } catch (err) {
        res.writeHead(500, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: (err as Error).message }));
      }
      return;
    }

    if (req.method === "GET" && path === "/v1/traces") {
      const limit = Number(url.searchParams.get("limit") ?? 50);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ traces: pipeline.listTraces(limit) }));
      return;
    }

    if (req.method === "GET" && path === "/v1/offers") {
      const limit = Number(url.searchParams.get("limit") ?? 50);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ offers: pipeline.listRecentOffers(limit) }));
      return;
    }

    if (req.method === "POST" && path === "/v1/offer") {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      try {
        const body = JSON.parse(Buffer.concat(chunks).toString("utf8")) as {
          cart_id?: string;
          user_ref?: string;
          item_amount?: number;
          currency?: string;
        };
        if (!body.user_ref || body.item_amount == null) {
          res.writeHead(400, { "content-type": "application/json" });
          res.end(JSON.stringify({ error: "user_ref and item_amount required" }));
          return;
        }
        const event: CartEvent = {
          id: newEventId("offer"),
          type: "add_to_cart",
          occurredAt: new Date().toISOString(),
          source: "sdk",
          cart: {
            userId: body.user_ref,
            amount: Number(body.item_amount),
            currency: body.currency ?? config.discount.currency,
            sessionId: body.cart_id ?? `offer_${Date.now()}`,
            orderCount: 0,
            channelHint: "whatsapp",
            items: [{ sku: "OFFER", qty: 1, price: Number(body.item_amount) }],
          },
        };
        const result = await pipeline.handle(event);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            mandate: result.decision?.mandate ?? null,
            offer: result.decision?.offer ?? null,
            traces: result.traces,
            mode: result.mode,
          }),
        );
      } catch (err) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: (err as Error).message }));
      }
      return;
    }

    if (req.method === "POST" && path === "/v1/events") {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      try {
        const event = parseCartEvent(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        const result = await pipeline.handle(event);
        await watcher.ingest(event);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(
          JSON.stringify({
            event,
            offer: result.decision?.offer ?? null,
            decision: result.decision,
            notifications: result.notifications,
            traces: result.traces,
            mode: result.mode,
            deferred: result.deferred ?? false,
            auditId: result.auditId,
          }),
        );
      } catch (err) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: (err as Error).message }));
      }
      return;
    }

    const offersMatch = path.match(/^\/v1\/users\/([^/]+)\/offers$/);
    if (req.method === "GET" && offersMatch) {
      const userId = decodeURIComponent(offersMatch[1]!);
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ offers: pipeline.listOffers(userId) }));
      return;
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not found" }));
  });

  server.listen(port, () => {
    console.log(`Munafa agent listening on :${port} (mode=${pipeline.mode}, dryRun=${config.dryRun})`);
    console.log(`  GET  /health`);
    console.log(`  GET  /.well-known/munafa`);
    console.log(`  GET  /v1/demo`);
    console.log(`  GET  /v1/traces`);
    console.log(`  GET  /v1/offers`);
    console.log(`  POST /v1/offer`);
    console.log(`  POST /v1/events`);
  });
  return server;
}
