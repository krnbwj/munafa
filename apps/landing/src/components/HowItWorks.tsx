const steps = [
  {
    title: "Watch the cart",
    body: "SDK or Shopify webhook streams add-to-cart into Munafa — 24×7.",
  },
  {
    title: "Bound the cut",
    body: "Engine sets the percent. Skills personalize. LLM only writes the copy.",
  },
  {
    title: "Deliver the code",
    body: "WhatsApp, SMS, push, or in-app — or return a signed mandate to a shopping agent.",
  },
];

export function HowItWorks() {
  return (
    <section id="how" style={{ padding: "5rem clamp(1.25rem, 5vw, 4rem)", background: "var(--munafa-foam)" }}>
      <h2
        style={{
          fontFamily: "var(--font-display)",
          fontSize: "clamp(2rem, 4vw, 3rem)",
          letterSpacing: "-0.03em",
          margin: "0 0 2rem",
          maxWidth: "16ch",
          fontWeight: 800,
        }}
      >
        One job: the right coupon, right now.
      </h2>
      <div
        style={{
          display: "grid",
          gap: "2.25rem",
          gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        }}
      >
        {steps.map((s, i) => (
          <div key={s.title}>
            <p style={{ color: "var(--munafa-sea)", fontWeight: 700, margin: 0, fontFamily: "var(--font-display)" }}>
              0{i + 1}
            </p>
            <h3
              style={{
                fontFamily: "var(--font-display)",
                fontSize: "1.35rem",
                margin: "0.4rem 0",
                fontWeight: 700,
              }}
            >
              {s.title}
            </h3>
            <p style={{ margin: 0, lineHeight: 1.55, color: "var(--munafa-muted)" }}>{s.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
