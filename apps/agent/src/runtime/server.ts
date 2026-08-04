import { createServer } from "node:http";
import { parseCartEvent, newEventId, type CartEvent } from "@munafa/core";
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
      items: [
        { sku: "TEE-01", title: "Organic Tee", qty: 1, price: 1299 },
        { sku: "SOCK-02", title: "Merino Socks", qty: 1, price: 600 },
      ],
    },
  };
}

export function startAgentServer(port = Number(process.env.PORT ?? 8787)) {
  const config = defaultConfig();
  // Default dry-run / demo mode — no real SMS or LLM keys required
  config.dryRun = process.env.MUNAFA_DRY_RUN !== "0";
  if (process.env.MUNAFA_DEMO === "1") config.dryRun = true;

  const pipeline = createDiscountPipeline(config);
  const watcher = new CartWatcher();
  // Watcher is for fan-out / logging only — do NOT re-run the pipeline
  watcher.onEvent(async (event) => {
    console.info(`[munafa:watch] ${event.type} user=${event.cart.userId} amount=${event.cart.amount}`);
  });

  const server = createServer(async (req, res) => {
    const url = req.url ?? "/";

    if (req.method === "GET" && url === "/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(
        JSON.stringify({
          ok: true,
          service: "munafa-agent",
          mode: pipeline.mode,
          dryRun: config.dryRun,
        }),
      );
      return;
    }

    if (req.method === "GET" && url === "/v1/demo") {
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

    if (req.method === "POST" && url === "/v1/events") {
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
          }),
        );
      } catch (err) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: (err as Error).message }));
      }
      return;
    }

    if (req.method === "GET" && url.startsWith("/v1/users/") && url.endsWith("/offers")) {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ offers: [] }));
      return;
    }

    res.writeHead(404, { "content-type": "application/json" });
    res.end(JSON.stringify({ error: "not found" }));
  });

  server.listen(port, () => {
    console.log(`Munafa agent listening on :${port} (mode=${pipeline.mode}, dryRun=${config.dryRun})`);
    console.log(`  GET  /health`);
    console.log(`  GET  /v1/demo     ← local demo (no keys)`);
    console.log(`  POST /v1/events`);
  });
  return server;
}
