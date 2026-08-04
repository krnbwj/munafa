export function CodeSample() {
  const sample = [
    'import { Munafa } from "@munafa/sdk";',
    "",
    "const munafa = new Munafa({",
    '  apiKey: process.env.MUNAFA_API_KEY ?? "demo",',
    '  baseUrl: "http://localhost:8787",',
    "});",
    "",
    "await munafa.trackCartEvent({",
    '  userId: "cust_42",',
    "  amount: 1899,",
    '  currency: "INR",',
    '  items: [{ sku: "TEE-01", qty: 1, price: 1899 }],',
    "});",
  ].join("\n");

  return (
    <section style={{ padding: "5rem clamp(1.25rem, 5vw, 4rem)" }}>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(1.8rem, 3.5vw, 2.6rem)",
          letterSpacing: "-0.03em",
          margin: "0 0 0.75rem",
          fontWeight: 800,
        }}
      >
        Integrate in a lunch break.
      </h2>
      <p style={{ maxWidth: "42ch", color: "var(--munafa-muted)", marginBottom: "1.5rem" }}>
        Pass userId, amount, and cart lines. Munafa handles the agent, skills, and delivery channels.
      </p>
      <pre
        style={{
          margin: 0,
          padding: "1.25rem 1.4rem",
          overflow: "auto",
          background: "var(--munafa-ink)",
          color: "var(--munafa-foam)",
          borderRadius: "14px",
          fontSize: "0.9rem",
          lineHeight: 1.55,
        }}
      >
        {sample}
      </pre>
    </section>
  );
}
