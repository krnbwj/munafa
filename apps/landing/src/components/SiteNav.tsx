import { GithubMark } from "./GithubMark";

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
      <a href="/" style={{ display: "flex", flexDirection: "column", gap: "0.1rem" }}>
        <span
          style={{
            fontSize: "0.7rem",
            fontWeight: 600,
            letterSpacing: "0.1em",
            textTransform: "uppercase",
            color: "var(--munafa-sea)",
          }}
        >
          Zyuga
        </span>
        <span
          style={{
            fontFamily: "var(--font-display)",
            fontWeight: 800,
            letterSpacing: "-0.03em",
            fontSize: "1.2rem",
          }}
        >
          Munafa
        </span>
      </a>
      <nav
        style={{
          display: "flex",
          gap: "1.15rem",
          alignItems: "center",
          fontSize: "0.92rem",
          fontWeight: 500,
        }}
      >
        <a href="#how" style={{ display: "none" }} className="nav-md">
          How it works
        </a>
        <a
          href="https://github.com/krnbwj/munafa/tree/main/docs/getting-started"
          target="_blank"
          rel="noreferrer"
        >
          Docs
        </a>
        <a
          href="https://github.com/krnbwj/munafa"
          target="_blank"
          rel="noreferrer"
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "0.45rem",
            background: "var(--munafa-ink)",
            color: "var(--munafa-foam)",
            padding: "0.55rem 0.95rem",
            borderRadius: "10px",
            fontWeight: 600,
          }}
        >
          <GithubMark />
          Star on GitHub
        </a>
      </nav>
    </header>
  );
}
