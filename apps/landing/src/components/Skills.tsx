const skills = [
  {
    name: "remorse-guard",
    body: "High-intent idle cart → one personalized fire before regret wins.",
  },
  {
    name: "loyalty-tier",
    body: "Boost within tier bands. Engine still owns the ceiling.",
  },
  {
    name: "fraud-guard",
    body: "Velocity, churn, and redemption anomalies can veto a mandate.",
  },
  {
    name: "aov-booster",
    body: "Nudge cart value when margin headroom allows — never past bounds.",
  },
];

export function Skills() {
  return (
    <section
      id="skills"
      style={{
        padding: "5rem clamp(1.25rem, 5vw, 4rem)",
        background: "linear-gradient(180deg, var(--munafa-paper), #e2edf2)",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.9rem, 3.8vw, 2.8rem)",
          letterSpacing: "-0.03em",
          margin: "0 0 0.75rem",
          fontWeight: 800,
          maxWidth: "18ch",
        }}
      >
        Skills you can share.
      </h2>
      <p style={{ margin: "0 0 2rem", maxWidth: "42ch", color: "var(--munafa-muted)", lineHeight: 1.55 }}>
        Commerce skills package as content. They propose context and vetoes — they never invent the percent.
      </p>
      <div
        style={{
          display: "grid",
          gap: "1.75rem 2rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        }}
      >
        {skills.map((s) => (
          <div key={s.name}>
            <p
              style={{
                margin: 0,
                fontFamily: "var(--font-display)",
                fontWeight: 700,
                fontSize: "1.15rem",
                color: "var(--munafa-sea)",
              }}
            >
              {s.name}
            </p>
            <p style={{ margin: "0.45rem 0 0", lineHeight: 1.5, color: "var(--munafa-muted)" }}>{s.body}</p>
          </div>
        ))}
      </div>
      <p style={{ margin: "2.25rem 0 0" }}>
        <a
          href="https://github.com/krnbwj/munafa"
          style={{
            display: "inline-block",
            background: "var(--munafa-ink)",
            color: "var(--munafa-foam)",
            fontWeight: 600,
            padding: "0.9rem 1.3rem",
            borderRadius: "10px",
          }}
        >
          Star Munafa on GitHub
        </a>
      </p>
    </section>
  );
}
