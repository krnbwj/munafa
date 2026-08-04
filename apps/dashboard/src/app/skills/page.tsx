"use client";

import { ToggleRow } from "../../components/ToggleRow";
import { useSettings } from "../../lib/use-settings";

const DESCRIPTIONS: Record<string, string> = {
  "remorse-guard": "Scores buyer's remorse risk from cart size",
  "discount-optimizer": "Estimates margin headroom before percent decide",
  "loyalty-tier": "Boosts % for repeat / VIP shoppers",
  "abandone-cart-rescue": "Raises urgency on abandoned checkouts",
  "aov-booster": "Nudges carts near AOV / free-shipping thresholds",
  "shopify-cart": "Shopify cart attribute helpers",
};

export default function SkillsPage() {
  const { settings, update, ready } = useSettings();
  if (!ready) return <p style={{ color: "var(--muted)" }}>Loading…</p>;

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Skills</h1>
      <p style={{ color: "var(--muted)" }}>
        Enable / disable composable behaviors the agent runs before deciding a percent. Persisted locally.
      </p>
      <div style={{ display: "grid", gap: "0.75rem", marginTop: "1.25rem", maxWidth: 560 }}>
        {Object.keys(settings.skills).map((id) => (
          <ToggleRow
            key={id}
            label={id}
            description={DESCRIPTIONS[id]}
            checked={settings.skills[id]}
            onChange={(checked) =>
              update((prev) => ({
                ...prev,
                skills: { ...prev.skills, [id]: checked },
              }))
            }
          />
        ))}
      </div>
    </div>
  );
}
