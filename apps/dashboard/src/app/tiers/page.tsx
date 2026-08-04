"use client";

import { useSettings } from "../../lib/use-settings";

export default function TiersPage() {
  const { settings, update, ready } = useSettings();
  if (!ready) return <p style={{ color: "var(--muted)" }}>Loading…</p>;

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Loyalty tiers</h1>
      <p style={{ color: "var(--muted)" }}>
        Map tier → % discount boost fed into the engine as <code>loyaltyBoost</code>.
      </p>
      <table
        style={{
          width: "100%",
          borderCollapse: "collapse",
          marginTop: "1rem",
          background: "var(--panel)",
          maxWidth: 640,
        }}
      >
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>Tier</th>
            <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>
              Min orders
            </th>
            <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>
              Boost %
            </th>
          </tr>
        </thead>
        <tbody>
          {settings.tiers.map((t) => (
            <tr key={t.id}>
              <td style={{ padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>{t.name}</td>
              <td style={{ padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>
                <input
                  type="number"
                  min={0}
                  value={t.minOrders}
                  onChange={(e) => {
                    const minOrders = Number(e.target.value);
                    update((prev) => ({
                      ...prev,
                      tiers: prev.tiers.map((row) => (row.id === t.id ? { ...row, minOrders } : row)),
                    }));
                  }}
                  style={{ width: 80, padding: "0.35rem", borderRadius: 6, border: "1px solid var(--line)" }}
                />
              </td>
              <td style={{ padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>
                <input
                  type="number"
                  min={0}
                  max={20}
                  step={0.5}
                  value={t.boostPercent}
                  onChange={(e) => {
                    const boostPercent = Number(e.target.value);
                    update((prev) => ({
                      ...prev,
                      tiers: prev.tiers.map((row) => (row.id === t.id ? { ...row, boostPercent } : row)),
                    }));
                  }}
                  style={{ width: 80, padding: "0.35rem", borderRadius: 6, border: "1px solid var(--line)" }}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
