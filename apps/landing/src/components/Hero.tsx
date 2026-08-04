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
          "radial-gradient(1100px 680px at 88% 8%, rgba(18,165,148,0.28), transparent 58%), radial-gradient(900px 560px at 8% 88%, rgba(184,212,232,0.55), transparent 55%), linear-gradient(165deg, #eef3f7 0%, #dce9e6 42%, #c9dde8 100%)",
      }}
    >
      <div
        aria-hidden
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='72' height='72' viewBox='0 0 72 72' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' stroke='%2307131f' stroke-opacity='0.045' stroke-width='1'%3E%3Cpath d='M0 36h72M36 0v72'/%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />
      <HeroVisual />
      <div
        style={{
          position: "relative",
          zIndex: 2,
          padding: "clamp(5.5rem, 12vh, 8rem) clamp(1.25rem, 5vw, 4rem) clamp(2.5rem, 6vh, 4rem)",
          maxWidth: "40rem",
        }}
      >
        <p
          className="rise"
          style={{
            margin: 0,
            fontSize: "0.85rem",
            fontWeight: 600,
            letterSpacing: "0.08em",
            textTransform: "uppercase",
            color: "var(--munafa-sea)",
          }}
        >
          Zyuga
        </p>
        <p
          className="rise rise-delay-1"
          style={{
            fontFamily: "var(--font-display)",
            fontSize: "clamp(3.6rem, 10vw, 6.8rem)",
            lineHeight: 0.9,
            letterSpacing: "-0.045em",
            margin: "0.35rem 0 0",
            color: "var(--munafa-ink)",
            fontWeight: 800,
          }}
        >
          Munafa
        </p>
        <h1
          className="rise rise-delay-2"
          style={{
            margin: "1.15rem 0 0",
            fontFamily: "var(--font-display)",
            fontWeight: 700,
            fontSize: "clamp(1.4rem, 3vw, 2rem)",
            lineHeight: 1.18,
            letterSpacing: "-0.025em",
            maxWidth: "16ch",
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
            color: "var(--munafa-muted)",
          }}
        >
          Open-source AI harness for D2C — engine-bounded coupons on WhatsApp, SMS, push, or in-app.
        </p>
        <div
          className="rise rise-delay-3"
          style={{ display: "flex", gap: "0.75rem", marginTop: "1.75rem", flexWrap: "wrap" }}
        >
          <a
            href="https://github.com/krnbwj/munafa"
            style={{
              background: "var(--munafa-cta)",
              color: "var(--munafa-cta-ink)",
              fontWeight: 600,
              padding: "0.9rem 1.3rem",
              borderRadius: "10px",
            }}
          >
            View on GitHub
          </a>
          <a
            href="#quickstart"
            style={{
              border: "1.5px solid var(--munafa-ink)",
              padding: "0.9rem 1.3rem",
              borderRadius: "10px",
              fontWeight: 600,
              background: "rgba(255,255,255,0.35)",
              backdropFilter: "blur(6px)",
            }}
          >
            60-second quickstart
          </a>
        </div>
      </div>
    </section>
  );
}
