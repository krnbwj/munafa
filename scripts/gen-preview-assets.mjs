#!/usr/bin/env node
import { writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const out = join(dirname(fileURLToPath(import.meta.url)), "../docs/assets");
mkdirSync(out, { recursive: true });

const landing = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="860" viewBox="0 0 1440 860">
  <defs>
    <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#eef3f7"/>
      <stop offset="45%" stop-color="#dce9e6"/>
      <stop offset="100%" stop-color="#c9dde8"/>
    </linearGradient>
    <linearGradient id="orb" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#0b2438"/>
      <stop offset="55%" stop-color="#0e7c6b"/>
      <stop offset="100%" stop-color="#b8d4e8"/>
    </linearGradient>
    <linearGradient id="signal" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="#12a594"/>
      <stop offset="100%" stop-color="#b8d4e8"/>
    </linearGradient>
    <pattern id="grid" width="72" height="72" patternUnits="userSpaceOnUse">
      <path d="M0 36h72M36 0v72" stroke="#07131f" stroke-opacity="0.05" stroke-width="1" fill="none"/>
    </pattern>
  </defs>
  <rect width="1440" height="860" fill="url(#bg)"/>
  <rect width="1440" height="860" fill="url(#grid)"/>
  <ellipse cx="1180" cy="280" rx="420" ry="400" fill="url(#orb)" opacity="0.92"/>
  <ellipse cx="1280" cy="720" rx="280" ry="220" fill="#b8d4e8" opacity="0.55"/>
  <!-- nav -->
  <text x="64" y="52" fill="#0e7c6b" font-family="system-ui,sans-serif" font-size="12" font-weight="700" letter-spacing="2">ZYUGA</text>
  <text x="64" y="78" fill="#07131f" font-family="system-ui,sans-serif" font-size="22" font-weight="800">Munafa</text>
  <rect x="1180" y="42" width="180" height="40" rx="10" fill="#07131f"/>
  <text x="1210" y="68" fill="#e6f3f0" font-family="system-ui,sans-serif" font-size="14" font-weight="600">Star on GitHub</text>
  <!-- hero copy -->
  <text x="64" y="280" fill="#0e7c6b" font-family="system-ui,sans-serif" font-size="14" font-weight="700" letter-spacing="3">ZYUGA</text>
  <text x="64" y="380" fill="#07131f" font-family="system-ui,sans-serif" font-size="96" font-weight="800">Munafa</text>
  <text x="64" y="450" fill="#07131f" font-family="system-ui,sans-serif" font-size="34" font-weight="700">Personalized discounts</text>
  <text x="64" y="492" fill="#07131f" font-family="system-ui,sans-serif" font-size="34" font-weight="700">before regret sets in.</text>
  <text x="64" y="545" fill="#3d5566" font-family="system-ui,sans-serif" font-size="18">Open-source AI harness for D2C — engine-bounded</text>
  <text x="64" y="570" fill="#3d5566" font-family="system-ui,sans-serif" font-size="18">coupons on WhatsApp, SMS, push, or in-app.</text>
  <rect x="64" y="610" width="168" height="48" rx="10" fill="#0e7c6b"/>
  <text x="88" y="641" fill="#f4fbf9" font-family="system-ui,sans-serif" font-size="16" font-weight="600">View on GitHub</text>
  <rect x="248" y="610" width="210" height="48" rx="10" fill="none" stroke="#07131f" stroke-width="2"/>
  <text x="270" y="641" fill="#07131f" font-family="system-ui,sans-serif" font-size="16" font-weight="600">60-second quickstart</text>
  <!-- signal visual -->
  <path d="M820 560 C 920 320, 1000 620, 1100 400 S 1240 280, 1340 340" fill="none" stroke="url(#signal)" stroke-width="4" stroke-linecap="round"/>
  <circle cx="820" cy="560" r="10" fill="#0e7c6b"/>
  <circle cx="1100" cy="400" r="14" fill="#12a594"/>
  <circle cx="1340" cy="340" r="18" fill="#07131f" stroke="#12a594" stroke-width="3"/>
  <text x="800" y="595" fill="#0b2438" font-family="system-ui,sans-serif" font-size="16" font-weight="600" opacity="0.7">cart</text>
  <text x="1070" y="380" fill="#07131f" font-family="system-ui,sans-serif" font-size="24" font-weight="800">12%</text>
  <text x="1310" y="320" fill="#07131f" font-family="system-ui,sans-serif" font-size="14" font-weight="600">offer</text>
</svg>`;

const dashboard = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1440" height="900" viewBox="0 0 1440 900">
  <rect width="1440" height="900" fill="#f4f7f6"/>
  <rect width="240" height="900" fill="#07131f"/>
  <text x="28" y="48" fill="#12a594" font-family="system-ui,sans-serif" font-size="11" font-weight="700" letter-spacing="2">ZYUGA</text>
  <text x="28" y="74" fill="#e6f3f0" font-family="system-ui,sans-serif" font-size="20" font-weight="800">Munafa</text>
  <text x="28" y="130" fill="#7bc4a8" font-family="system-ui,sans-serif" font-size="13">Overview</text>
  <text x="28" y="162" fill="#8aa39a" font-family="system-ui,sans-serif" font-size="13">Workflows</text>
  <text x="28" y="194" fill="#8aa39a" font-family="system-ui,sans-serif" font-size="13">Skills</text>
  <text x="28" y="226" fill="#8aa39a" font-family="system-ui,sans-serif" font-size="13">Channels</text>
  <text x="28" y="258" fill="#8aa39a" font-family="system-ui,sans-serif" font-size="13">Traces</text>
  <text x="280" y="56" fill="#07131f" font-family="system-ui,sans-serif" font-size="28" font-weight="800">Operator overview</text>
  <text x="280" y="88" fill="#3d5566" font-family="system-ui,sans-serif" font-size="14">Live agent · demo mode · regret-safe discounts</text>
  <!-- stat tiles -->
  <rect x="280" y="120" width="240" height="100" rx="14" fill="#fff" stroke="#d5e0dc"/>
  <rect x="540" y="120" width="240" height="100" rx="14" fill="#fff" stroke="#d5e0dc"/>
  <rect x="800" y="120" width="240" height="100" rx="14" fill="#fff" stroke="#d5e0dc"/>
  <rect x="1060" y="120" width="280" height="100" rx="14" fill="#fff" stroke="#d5e0dc"/>
  <text x="300" y="155" fill="#3d5566" font-family="system-ui,sans-serif" font-size="13">Agent</text>
  <text x="300" y="190" fill="#0e7c6b" font-family="system-ui,sans-serif" font-size="22" font-weight="700">online · demo</text>
  <text x="560" y="155" fill="#3d5566" font-family="system-ui,sans-serif" font-size="13">Events</text>
  <text x="560" y="190" fill="#07131f" font-family="system-ui,sans-serif" font-size="22" font-weight="700">24</text>
  <text x="820" y="155" fill="#3d5566" font-family="system-ui,sans-serif" font-size="13">Skills on</text>
  <text x="820" y="190" fill="#07131f" font-family="system-ui,sans-serif" font-size="22" font-weight="700">4</text>
  <text x="1080" y="155" fill="#3d5566" font-family="system-ui,sans-serif" font-size="13">Last demo code</text>
  <text x="1080" y="190" fill="#0e7c6b" font-family="system-ui,sans-serif" font-size="22" font-weight="700">MUNA8F2A</text>
  <rect x="280" y="250" width="180" height="44" rx="10" fill="#0e7c6b"/>
  <text x="310" y="278" fill="#fff" font-family="system-ui,sans-serif" font-size="15" font-weight="600">Fire demo</text>
  <!-- traces panel -->
  <rect x="280" y="320" width="1060" height="500" rx="16" fill="#fff" stroke="#d5e0dc"/>
  <text x="308" y="360" fill="#07131f" font-family="system-ui,sans-serif" font-size="18" font-weight="700">Recent traces</text>
  <text x="308" y="410" fill="#0e7c6b" font-family="ui-monospace,monospace" font-size="13">offer · MUNA8F2A · 12% · whatsapp</text>
  <text x="308" y="438" fill="#5a6f7a" font-family="ui-monospace,monospace" font-size="12">fraud:risk=0.05 · score:clamped=12 · mandate:man_a1b2</text>
  <text x="308" y="490" fill="#0e7c6b" font-family="ui-monospace,monospace" font-size="13">offer · MUNA41C9 · 10% · whatsapp</text>
  <text x="308" y="518" fill="#5a6f7a" font-family="ui-monospace,monospace" font-size="12">tool:estimate_margin:headroom=0.52 · tool:channel_preference:whatsapp</text>
  <text x="308" y="570" fill="#0e7c6b" font-family="ui-monospace,monospace" font-size="13">skip · fraud_block:session_velocity</text>
  <text x="308" y="598" fill="#5a6f7a" font-family="ui-monospace,monospace" font-size="12">fraud:flag:session_velocity · fraud:block</text>
</svg>`;

const terminal = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="720" viewBox="0 0 1200 720">
  <defs>
    <linearGradient id="termbg" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0b2438"/>
      <stop offset="100%" stop-color="#07131f"/>
    </linearGradient>
  </defs>
  <rect width="1200" height="720" rx="18" fill="url(#termbg)"/>
  <circle cx="36" cy="32" r="8" fill="#e07a5f"/>
  <circle cx="60" cy="32" r="8" fill="#c6a15b"/>
  <circle cx="84" cy="32" r="8" fill="#12a594"/>
  <text x="120" y="38" fill="#8aa39a" font-family="ui-monospace,monospace" font-size="13">munafa-agent · MUNAFA_DEMO=1 · :8787</text>
  <text x="36" y="90" fill="#12a594" font-family="ui-monospace,monospace" font-size="15">$</text>
  <text x="56" y="90" fill="#e6f3f0" font-family="ui-monospace,monospace" font-size="15">curl -s http://localhost:8787/v1/demo | jq '.decision.offer'</text>
  <text x="36" y="140" fill="#7bc4a8" font-family="ui-monospace,monospace" font-size="15">{</text>
  <text x="56" y="170" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"code": "MUNA8F2A",</text>
  <text x="56" y="200" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"percent": 12,</text>
  <text x="56" y="230" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"absoluteValue": 227.88,</text>
  <text x="56" y="260" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"currency": "INR",</text>
  <text x="56" y="290" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"channel": "whatsapp",</text>
  <text x="56" y="320" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"reason": "Munafa personalized offer (new)",</text>
  <text x="56" y="350" fill="#b8d4e8" font-family="ui-monospace,monospace" font-size="15">"userId": "demo_shopper"</text>
  <text x="36" y="380" fill="#7bc4a8" font-family="ui-monospace,monospace" font-size="15">}</text>
  <text x="36" y="430" fill="#12a594" font-family="ui-monospace,monospace" font-size="15">$</text>
  <text x="56" y="430" fill="#e6f3f0" font-family="ui-monospace,monospace" font-size="15">curl -s http://localhost:8787/.well-known/munafa | jq .mandate_format</text>
  <text x="36" y="470" fill="#c6a15b" font-family="ui-monospace,monospace" font-size="15">"ap2-compatible"</text>
  <text x="36" y="530" fill="#8aa39a" font-family="ui-monospace,monospace" font-size="14"># Engine bounded the %. LLM never touched the number.</text>
  <text x="36" y="560" fill="#8aa39a" font-family="ui-monospace,monospace" font-size="14"># Time-to-first-coupon: &lt; 5 minutes · no API keys required.</text>
  <rect x="36" y="600" width="420" height="56" rx="10" fill="#0e7c6b" opacity="0.25" stroke="#12a594"/>
  <text x="56" y="635" fill="#12a594" font-family="ui-monospace,monospace" font-size="15" font-weight="700">✓ demo coupon minted · dry-run notify</text>
</svg>`;

const architecture = `<?xml version="1.0" encoding="UTF-8"?>
<svg xmlns="http://www.w3.org/2000/svg" width="1400" height="720" viewBox="0 0 1400 720">
  <rect width="1400" height="720" fill="#eef3f7"/>
  <text x="48" y="56" fill="#07131f" font-family="system-ui,sans-serif" font-size="28" font-weight="800">Munafa decide loop</text>
  <text x="48" y="88" fill="#3d5566" font-family="system-ui,sans-serif" font-size="15">Cart event → skills → engine bounds → mandate → notify</text>
  <!-- boxes -->
  <rect x="48" y="160" width="200" height="90" rx="14" fill="#0b2438"/>
  <text x="72" y="210" fill="#e6f3f0" font-family="system-ui,sans-serif" font-size="16" font-weight="700">Cart / Shopify</text>
  <text x="72" y="232" fill="#7bc4a8" font-family="system-ui,sans-serif" font-size="12">SDK · webhooks · OMS</text>

  <rect x="300" y="160" width="200" height="90" rx="14" fill="#0e7c6b"/>
  <text x="324" y="210" fill="#fff" font-family="system-ui,sans-serif" font-size="16" font-weight="700">apps/agent</text>
  <text x="324" y="232" fill="#d7f0ea" font-family="system-ui,sans-serif" font-size="12">pipeline · demo mode</text>

  <rect x="552" y="120" width="200" height="90" rx="14" fill="#fff" stroke="#0e7c6b" stroke-width="2"/>
  <text x="576" y="170" fill="#07131f" font-family="system-ui,sans-serif" font-size="16" font-weight="700">skills/*</text>
  <text x="576" y="192" fill="#3d5566" font-family="system-ui,sans-serif" font-size="12">remorse · loyalty · fraud</text>

  <rect x="552" y="240" width="200" height="90" rx="14" fill="#fff" stroke="#0e7c6b" stroke-width="2"/>
  <text x="576" y="290" fill="#07131f" font-family="system-ui,sans-serif" font-size="16" font-weight="700">@munafa/harness</text>
  <text x="576" y="312" fill="#3d5566" font-family="system-ui,sans-serif" font-size="12">tools · memory · loop</text>

  <rect x="804" y="160" width="220" height="90" rx="14" fill="#07131f"/>
  <text x="828" y="205" fill="#12a594" font-family="system-ui,sans-serif" font-size="16" font-weight="700">@munafa/core</text>
  <text x="828" y="227" fill="#e6f3f0" font-family="system-ui,sans-serif" font-size="12">decideDiscount · bounds</text>

  <rect x="1080" y="100" width="260" height="90" rx="14" fill="#12a594"/>
  <text x="1104" y="150" fill="#07131f" font-family="system-ui,sans-serif" font-size="16" font-weight="700">DiscountMandate</text>
  <text x="1104" y="172" fill="#0b2438" font-family="system-ui,sans-serif" font-size="12">AP2-compatible · signed</text>

  <rect x="1080" y="220" width="260" height="90" rx="14" fill="#0b2438"/>
  <text x="1104" y="270" fill="#e6f3f0" font-family="system-ui,sans-serif" font-size="16" font-weight="700">Notifications</text>
  <text x="1104" y="292" fill="#7bc4a8" font-family="system-ui,sans-serif" font-size="12">WA · SMS · push · in-app</text>

  <!-- arrows -->
  <path d="M248 205 H300" stroke="#07131f" stroke-width="2" marker-end="url(#arrow)"/>
  <path d="M500 205 H552" stroke="#07131f" stroke-width="2"/>
  <path d="M752 205 H804" stroke="#07131f" stroke-width="2"/>
  <path d="M1024 185 H1080" stroke="#07131f" stroke-width="2"/>
  <path d="M1024 225 H1080 265" stroke="#07131f" stroke-width="2"/>

  <rect x="48" y="400" width="1304" height="260" rx="18" fill="#fff" stroke="#d5e0dc"/>
  <text x="80" y="450" fill="#07131f" font-family="system-ui,sans-serif" font-size="18" font-weight="700">Engine-first contract</text>
  <text x="80" y="490" fill="#3d5566" font-family="system-ui,sans-serif" font-size="15">1. Skills propose context (regret risk, loyalty, AOV) — they never set the percent.</text>
  <text x="80" y="525" fill="#3d5566" font-family="system-ui,sans-serif" font-size="15">2. decideDiscount clamps to config.discount bounds and margin headroom.</text>
  <text x="80" y="560" fill="#3d5566" font-family="system-ui,sans-serif" font-size="15">3. LLM (optional) writes offer copy only. Fraud / inventory / margin tools can veto.</text>
  <text x="80" y="595" fill="#3d5566" font-family="system-ui,sans-serif" font-size="15">4. Emit signed DiscountMandate + deliver on the preferred channel (or return to MCP agent).</text>
</svg>`;

writeFileSync(join(out, "landing-hero.svg"), landing);
writeFileSync(join(out, "dashboard-overview.svg"), dashboard);
writeFileSync(join(out, "agent-demo-terminal.svg"), terminal);
writeFileSync(join(out, "architecture.svg"), architecture);
console.log("wrote preview SVGs to", out);
