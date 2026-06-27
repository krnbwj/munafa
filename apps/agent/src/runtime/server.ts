import { createServer } from "node:http";
import { parseCartEvent } from "@munafa/core";
import { createDiscountPipeline } from "../pipelines/discount-pipeline.js";
import { CartWatcher } from "../watchers/cart-watcher.js";
import { defaultConfig } from "@munafa/config";

export function startAgentServer(port = Number(process.env.PORT ?? 8787)) {
  const config = defaultConfig();
  config.dryRun = process.env.MUNAFA_DRY_RUN !== "0";
  const pipeline = createDiscountPipeline(config);
  const watcher = new CartWatcher();
  watcher.onEvent((event) => pipeline.handle(event));

  const server = createServer(async (req, res) => {
    if (req.method === "GET" && req.url === "/health") {
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true, service: "munafa-agent" }));
      return;
    }
    if (req.method === "POST" && req.url === "/v1/events") {
      const chunks: Buffer[] = [];
      for await (const c of req) chunks.push(c as Buffer);
      try {
        const event = parseCartEvent(JSON.parse(Buffer.concat(chunks).toString("utf8")));
        const result = await pipeline.handle(event);
        await watcher.ingest(event);
        res.writeHead(200, { "content-type": "application/json" });
        res.end(JSON.stringify({ event, decision: result.decision ?? null, traces: result }));
      } catch (err) {
        res.writeHead(400, { "content-type": "application/json" });
        res.end(JSON.stringify({ error: (err as Error).message }));
      }
      return;
    }
    res.writeHead(404);
    res.end("not found");
  });

  server.listen(port, () => {
    console.log(`Munafa agent listening on :${port}`);
  });
  return server;
}
