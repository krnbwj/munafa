export function SiteNav() {
  return (
    <header
      style={{
        position: "absolute",
        insetInline: 0,
        top: 0,
        zIndex: 10,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "1.25rem clamp(1.25rem, 4vw, 3rem)",
      }}
    >
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 700,
          letterSpacing: "-0.03em",
          fontSize: "1.15rem",
        }}
      >
        Munafa
      </span>
      <nav style={{ display: "flex", gap: "1.25rem", alignItems: "center", fontSize: "0.92rem" }}>
        <a href="#how">How it works</a>
        <a href="https://github.com/krnbwj/munafa/tree/main/docs" target="_blank" rel="noreferrer">
          Docs
        </a>
        <a href="https://github.com/krnbwj/munafa/tree/main/docs/getting-started" target="_blank" rel="noreferrer">
          Quickstart
        </a>
        <a href="https://github.com/krnbwj/munafa" target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a
          href="https://github.com/krnbwj/munafa"
          style={{
            background: "var(--munafa-ink)",
            color: "var(--munafa-foam)",
            padding: "0.55rem 0.95rem",
            borderRadius: "999px",
            fontWeight: 600,
          }}
        >
          Star on GitHub
        </a>
      </nav>
    </header>
  );
}
