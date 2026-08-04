export function Footer() {
  return (
    <footer
      style={{
        padding: "2rem clamp(1.25rem, 5vw, 4rem)",
        display: "flex",
        justifyContent: "space-between",
        gap: "1rem",
        flexWrap: "wrap",
        borderTop: "1px solid var(--munafa-line)",
        fontSize: "0.92rem",
      }}
    >
      <span style={{ fontFamily: "var(--font-display)", fontWeight: 700 }}>Munafa · zyuga.ai</span>
      <nav style={{ display: "flex", gap: "1.25rem", flexWrap: "wrap" }}>
        <a href="https://github.com/krnbwj/munafa">GitHub</a>
        <a href="https://github.com/krnbwj/munafa/tree/main/docs">Docs</a>
        <a href="https://github.com/krnbwj/munafa/tree/main/docs/getting-started">Quickstart</a>
        <a href="https://munafa.zyuga.ai">munafa.zyuga.ai</a>
      </nav>
      <span>Apache-2.0</span>
    </footer>
  );
}
