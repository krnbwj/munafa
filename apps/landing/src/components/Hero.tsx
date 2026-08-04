import { HeroVisual } from "./HeroVisual";

export function Hero() {
  return (
    <section
      style={{
        position: "relative",
        minHeight: "100svh",
        display: "grid",
        alignItems: "end",
        overflow: "hidden",
        background:
          "radial-gradient(1200px 700px at 80% 10%, rgba(123,196,168,0.45), transparent 60%), radial-gradient(900px 600px at 10% 80%, rgba(198,161,91,0.28), transparent 55%), linear-gradient(160deg, #f7f3ec 0%, #e8f5ef 45%, #d9ebe3 100%)",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%231a4d3e' fill-opacity='0.04'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
          opacity: 0.9,
        }}
      />
      <HeroVisual />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "clamp(5.5rem, 12vh, 8rem) clamp(1.25rem, 5vw, 4rem) clamp(2.5rem, 6vh, 4rem)",
          maxWidth: "42rem",
        }}
      >
        <p
          className="rise"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.4rem, 9vw, 6.4rem)",
            lineHeight: 0.92,
            letterSpacing: "-0.04em",
            margin: 0,
            color: "var(--munafa-ink)",
          }}
        >
          Munafa
        </p>
        <h1
          className="rise rise-delay-1"
          style={{
            margin: "1.1rem 0 0",
            fontFamily: "var(--font-display)",
            fontWeight: 500,
            fontSize: "clamp(1.45rem, 3.2vw, 2.15rem)",
            lineHeight: 1.2,
            letterSpacing: "-0.02em",
            maxWidth: "18ch",
          }}
        >
          Personalized discounts before regret sets in.
        </h1>
        <p
          className="rise rise-delay-2"
          style={{
            margin: "1rem 0 0",
            fontSize: "1.05rem",
            lineHeight: 1.55,
            maxWidth: "34ch",
            color: "var(--munafa-forest)",
          }}
        >
          Open-source AI harness for D2C & quick commerce — watch every cart, mint the right coupon, deliver on WhatsApp,
          SMS, push, or in-app.
        </p>
        <div className="rise rise-delay-3" style={{ display: "flex", gap: "0.75rem", marginTop: "1.75rem", flexWrap: "wrap" }}>
          <a
            href="https://github.com/krnbwj/munafa"
            style={{
              background: "var(--munafa-coral)",
              color: "#fff",
              fontWeight: 600,
              padding: "0.85rem 1.25rem",
              borderRadius: "999px",
            }}
          >
            View on GitHub
          </a>
          <a
            href="https://github.com/krnbwj/munafa/tree/main/docs/getting-started"
            style={{
              border: "1px solid var(--munafa-line)",
              padding: "0.85rem 1.25rem",
              borderRadius: "999px",
              fontWeight: 500,
              background: "rgba(255,255,255,0.45)",
              backdropFilter: "blur(6px)",
            }}
          >
            Quickstart
          </a>
          <a
            href="#how"
            style={{
              border: "1px solid var(--munafa-line)",
              padding: "0.85rem 1.25rem",
              borderRadius: "999px",
              fontWeight: 500,
              background: "rgba(255,255,255,0.45)",
              backdropFilter: "blur(6px)",
            }}
          >
            See how it works
          </a>
        </div>
      </div>
    </section>
  );
}
