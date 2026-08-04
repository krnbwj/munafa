const channels = ["WhatsApp", "SMS", "Push", "In-app", "Shopify", "Custom OMS", "MCP agents"];

export function Channels() {
  return (
    <section
      style={{
        padding: "4rem clamp(1.25rem, 5vw, 4rem) 5rem",
        background: "linear-gradient(180deg, #e2edf2, var(--munafa-paper))",
      }}
    >
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
          letterSpacing: "-0.03em",
          margin: "0 0 1.25rem",
          fontWeight: 800,
        }}
      >
        Built for MIG & SMB storefronts.
      </h2>
      <ul
        style={{
          listStyle: "none",
          padding: 0,
          margin: 0,
          display: "flex",
          flexWrap: "wrap",
          gap: "0.85rem 1.5rem",
        }}
      >
        {channels.map((c) => (
          <li
            key={c}
            style={{
              borderBottom: "2px solid var(--munafa-teal)",
              padding: "0.35rem 0.1rem",
              fontWeight: 500,
            }}
          >
            {c}
          </li>
        ))}
      </ul>
    </section>
  );
}
