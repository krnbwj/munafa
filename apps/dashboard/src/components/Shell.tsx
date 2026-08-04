const links = [
  { href: "/", label: "Overview" },
  { href: "/workflows", label: "Workflows" },
  { href: "/channels", label: "Channels" },
  { href: "/llm", label: "LLM keys" },
  { href: "/tiers", label: "Tiers" },
  { href: "/skills", label: "Skills" },
  { href: "/traces", label: "Traces" },
];

export function Shell({ children }: { children: React.ReactNode }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "220px 1fr", minHeight: "100vh" }}>
      <aside style={{ padding: "1.5rem 1rem", borderRight: "1px solid var(--line)", background: "#f8fbf9" }}>
        <div style={{ fontWeight: 700, marginBottom: "1.5rem", letterSpacing: "-0.02em" }}>Munafa</div>
        <nav style={{ display: "grid", gap: "0.55rem" }}>
          {links.map((l) => (
            <a key={l.href} href={l.href} style={{ padding: "0.45rem 0.6rem", borderRadius: 8 }}>
              {l.label}
            </a>
          ))}
        </nav>
      </aside>
      <div style={{ padding: "1.75rem clamp(1rem, 3vw, 2rem)" }}>{children}</div>
    </div>
  );
}
