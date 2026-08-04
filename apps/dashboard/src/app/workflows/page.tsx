"use client";

import { useSettings } from "../../lib/use-settings";

export default function WorkflowsPage() {
  const { settings, update, ready } = useSettings();

  if (!ready) return <p style={{ color: "var(--muted)" }}>Loading…</p>;

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Workflows</h1>
      <p style={{ color: "var(--muted)" }}>
        Templates that decide when Munafa scores, waits, and notifies. Status is stored in your browser
        (localStorage).
      </p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.75rem", marginTop: "1.25rem" }}>
        {settings.workflows.map((w) => (
          <li
            key={w.id}
            style={{
              background: "var(--panel)",
              border: "1px solid var(--line)",
              borderRadius: 12,
              padding: "0.9rem 1rem",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
              gap: "1rem",
              flexWrap: "wrap",
            }}
          >
            <div>
              <div style={{ fontWeight: 600 }}>{w.name}</div>
              <code style={{ fontSize: 12, color: "var(--muted)" }}>{w.id}</code>
            </div>
            <select
              value={w.status}
              onChange={(e) => {
                const status = e.target.value as "live" | "draft" | "paused";
                update((prev) => ({
                  ...prev,
                  workflows: prev.workflows.map((row) => (row.id === w.id ? { ...row, status } : row)),
                }));
              }}
              style={{ padding: "0.45rem 0.6rem", borderRadius: 8, border: "1px solid var(--line)" }}
            >
              <option value="live">live</option>
              <option value="draft">draft</option>
              <option value="paused">paused</option>
            </select>
          </li>
        ))}
      </ul>
    </div>
  );
}
