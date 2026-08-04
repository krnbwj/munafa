export function Quickstart() {
  const steps = [
    "git clone https://github.com/krnbwj/munafa.git && cd munafa && pnpm install",
    "MUNAFA_DEMO=1 pnpm --filter @munafa/agent dev",
    "curl -s http://localhost:8787/v1/demo | jq '.decision.offer'",
  ];

  return (
    <section
      id="quickstart"
      style={{
        padding: "5rem clamp(1.25rem, 5vw, 4rem)",
        background: "var(--munafa-deep)",
        color: "var(--munafa-foam)",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.9rem, 3.8vw, 2.8rem)",
          letterSpacing: "-0.03em",
          margin: "0 0 0.75rem",
          fontWeight: 800,
        }}
      >
        Coupon in 60 seconds.
      </h2>
      <p style={{ margin: "0 0 1.75rem", maxWidth: "42ch", opacity: 0.85, lineHeight: 1.55 }}>
        No LLM keys. No SMS keys. Demo mode mints a real mock coupon with reason traces.
      </p>
      <ol style={{ margin: 0, padding: 0, listStyle: "none", display: "grid", gap: "0.85rem" }}>
        {steps.map((cmd, i) => (
          <li key={cmd}>
            <p style={{ margin: "0 0 0.35rem", fontSize: "0.8rem", opacity: 0.65, fontWeight: 600 }}>
              Step {i + 1}
            </p>
            <pre
              style={{
                margin: 0,
                padding: "0.95rem 1.1rem",
                overflow: "auto",
                background: "rgba(0,0,0,0.35)",
                borderRadius: "12px",
                fontSize: "0.88rem",
                lineHeight: 1.5,
                whiteSpace: "pre-wrap",
                wordBreak: "break-word",
              }}
            >
              {cmd}
            </pre>
          </li>
        ))}
      </ol>
      <p style={{ margin: "1.5rem 0 0" }}>
        <a
          href="https://github.com/krnbwj/munafa/tree/main/docs/getting-started/quickstart.md"
          style={{ color: "var(--munafa-teal)", fontWeight: 600, textDecoration: "underline" }}
        >
          Full quickstart docs →
        </a>
      </p>
    </section>
  );
}
