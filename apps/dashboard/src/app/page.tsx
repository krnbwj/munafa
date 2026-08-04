"use client";

import { demoStats } from "../lib/demo-data";
import { useSettings } from "../lib/use-settings";

export default function OverviewPage() {
  const { settings, ready, reset } = useSettings();
  const liveWorkflows = settings.workflows.filter((w) => w.status === "live").length;
  const enabledChannels = Object.values(settings.channels).filter(Boolean).length;
  const enabledSkills = Object.values(settings.skills).filter(Boolean).length;

  const cards = [
    ["Offers (24h demo)", demoStats.offersSent24h],
    ["Conversion lift", `+${Math.round(demoStats.conversionLift * 100)}%`],
    ["Avg discount", `${demoStats.avgDiscount}%`],
    ["Live workflows", ready ? liveWorkflows : "…"],
    ["Channels on", ready ? enabledChannels : "…"],
    ["Skills on", ready ? enabledSkills : "…"],
  ] as const;

  return (
    <div>
      <h1 style={{ marginTop: 0, letterSpacing: "-0.03em" }}>Overview</h1>
      <p style={{ color: "var(--muted)", maxWidth: 520 }}>
        Operator console for Munafa — tune workflows, channels, LLM providers, and loyalty tiers. Settings persist in
        browser localStorage for local demos.
      </p>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        {cards.map(([label, value]) => (
          <div
            key={label}
            style={{
              background: "var(--panel)",
              border: "1px solid var(--line)",
              borderRadius: 14,
              padding: "1rem 1.1rem",
            }}
          >
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>{value}</div>
          </div>
        ))}
      </div>
      <p style={{ marginTop: "1.5rem", fontSize: 14, color: "var(--muted)" }}>
        LLM: <code>{settings.llm.provider}</code> / <code>{settings.llm.model}</code>
        {settings.llm.apiKey ? " · key saved locally" : " · no key (agent uses mock LLM in demo mode)"}
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          marginTop: "0.75rem",
          border: "1px solid var(--line)",
          background: "transparent",
          borderRadius: 999,
          padding: "0.5rem 0.9rem",
          cursor: "pointer",
        }}
      >
        Reset local settings
      </button>
    </div>
  );
}
