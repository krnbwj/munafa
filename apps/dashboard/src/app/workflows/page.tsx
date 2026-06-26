import { demoWorkflows } from "../../lib/demo-data";

export default function WorkflowsPage() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Workflows</h1>
      <p style={{ color: "var(--muted)" }}>Templates that decide when Munafa scores, waits, and notifies.</p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.75rem" }}>
        {demoWorkflows.map((w) => (
          <li key={w.id} style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 12, padding: "0.9rem 1rem", display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 600 }}>{w.name}</span>
            <span style={{ color: "var(--muted)" }}>{w.status}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
