#!/usr/bin/env node
/**
 * Minimal MCP stdio server (JSON-RPC 2.0 subset).
 * Speaks tools/list + tools/call for get_discount_mandate — no heavy SDK required.
 *
 *   MUNAFA_DEMO=1 node packages/mcp/dist/cli.js
 */
import { createInterface } from "node:readline";
import {
  getDiscountMandate,
  MCP_TOOL_DESCRIPTOR,
  MCP_TOOL_NAME,
  demoManifest,
  type GetDiscountMandateArgs,
} from "./index.js";

type JsonRpcId = string | number | null;

interface JsonRpcRequest {
  jsonrpc?: string;
  id?: JsonRpcId;
  method?: string;
  params?: Record<string, unknown>;
}

function reply(id: JsonRpcId | undefined, result: unknown) {
  const msg = { jsonrpc: "2.0", id: id ?? null, result };
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

function replyError(id: JsonRpcId | undefined, code: number, message: string) {
  const msg = { jsonrpc: "2.0", id: id ?? null, error: { code, message } };
  process.stdout.write(`${JSON.stringify(msg)}\n`);
}

async function handle(req: JsonRpcRequest) {
  const method = req.method ?? "";
  const id = req.id;

  if (method === "initialize") {
    reply(id, {
      protocolVersion: "2024-11-05",
      capabilities: { tools: {} },
      serverInfo: { name: "munafa-mcp", version: "0.1.0" },
    });
    return;
  }

  if (method === "notifications/initialized" || method === "initialized") {
    return;
  }

  if (method === "tools/list") {
    reply(id, { tools: [MCP_TOOL_DESCRIPTOR] });
    return;
  }

  if (method === "tools/call") {
    const params = req.params ?? {};
    const name = String(params.name ?? "");
    const args = (params.arguments ?? {}) as GetDiscountMandateArgs;
    if (name !== MCP_TOOL_NAME) {
      replyError(id, -32601, `Unknown tool: ${name}`);
      return;
    }
    if (!args.cart_id || !args.user_ref || args.item_amount == null) {
      replyError(id, -32602, "cart_id, user_ref, and item_amount are required");
      return;
    }
    const result = getDiscountMandate(args);
    reply(id, {
      content: [{ type: "text", text: JSON.stringify({ ...result, manifest: demoManifest() }, null, 2) }],
      isError: result.skipped,
    });
    return;
  }

  if (method === "ping") {
    reply(id, {});
    return;
  }

  replyError(id, -32601, `Method not found: ${method}`);
}

const rl = createInterface({ input: process.stdin, crlfDelay: Infinity });
rl.on("line", async (line) => {
  const trimmed = line.trim();
  if (!trimmed) return;
  try {
    await handle(JSON.parse(trimmed) as JsonRpcRequest);
  } catch (err) {
    replyError(null, -32700, (err as Error).message);
  }
});

process.stderr.write(
  `munafa-mcp ready (tool=${MCP_TOOL_NAME}, demo=${process.env.MUNAFA_DEMO === "1" ? "on" : "off"})\n`,
);
