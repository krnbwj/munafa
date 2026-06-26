const tiers = [
  { id: "new", name: "New", boost: "0%" },
  { id: "repeat", name: "Repeat", boost: "+2%" },
  { id: "vip", name: "VIP", boost: "+5%" },
];

export default function TiersPage() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Loyalty tiers</h1>
      <p style={{ color: "var(--muted)" }}>Optional customer level boosts fed into the discount engine.</p>
      <table style={{ width: "100%", borderCollapse: "collapse", marginTop: "1rem", background: "var(--panel)" }}>
        <thead>
          <tr>
            <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>Tier</th>
            <th style={{ textAlign: "left", padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>Boost</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.id}>
              <td style={{ padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>{t.name}</td>
              <td style={{ padding: "0.75rem", borderBottom: "1px solid var(--line)" }}>{t.boost}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
