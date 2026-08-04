process.env.MUNAFA_DEMO = "1";
const { startAgentServer } = await import("../apps/agent/src/runtime/server.ts");
const port = 8799;
const s = startAgentServer(port);
await new Promise((r) => setTimeout(r, 600));
const demo = await fetch(`http://127.0.0.1:${port}/v1/demo`).then((r) => r.json());
const wk = await fetch(`http://127.0.0.1:${port}/.well-known/munafa`).then((r) => r.json());
console.log(JSON.stringify({
  code: demo.decision?.offer?.code,
  pct: demo.decision?.offer?.percent,
  mandate: demo.decision?.mandate?.mandate_id,
  mode: demo.mode,
  wellKnown: wk.mandate_format,
  max: wk.max_discount_pct,
}, null, 2));
s.close();
process.exit(0);
