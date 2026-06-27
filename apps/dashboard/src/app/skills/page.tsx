const skills = [
  "remorse-guard",
  "discount-optimizer",
  "loyalty-tier",
  "abandon-cart-rescue",
  "aov-booster",
  "shopify-cart",
];

export default function SkillsPage() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Skills</h1>
      <p style={{ color: "var(--muted)" }}>Composable behaviors the agent runs before deciding a percent.</p>
      <ul style={{ paddingLeft: "1.1rem" }}>
        {skills.map((s) => (
          <li key={s} style={{ marginBottom: 8 }}>
            <code>{s}</code>
          </li>
        ))}
      </ul>
    </div>
  );
}
