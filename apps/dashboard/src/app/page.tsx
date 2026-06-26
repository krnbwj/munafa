import { demoStats } from "../lib/demo-data";

export default function OverviewPage() {
  const cards = [
    ["Offers (24h)", demoStats.offersSent24h],
    ["Conversion lift", `+${Math.round(demoStats.conversionLift * 100)}%`],
    ["Avg discount", `${demoStats.avgDiscount}%`],
    ["Workflows", demoStats.activeWorkflows],
  ] as const;

  return (
    <div>
      <h1 style={{ marginTop: 0, letterSpacing: "-0.03em" }}>Overview</h1>
      <p style={{ color: "var(--muted)", maxWidth: 520 }}>
        Operator console for Munafa — tune workflows, channels, LLM providers, and loyalty tiers without redeploying your
        storefront.
      </p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(160px,1fr))", gap: "1rem", marginTop: "1.5rem" }}>
        {cards.map(([label, value]) => (
          <div key={label} style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 14, padding: "1rem 1.1rem" }}>
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{label}</div>
            <div style={{ fontSize: 28, fontWeight: 700, marginTop: 6 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}
