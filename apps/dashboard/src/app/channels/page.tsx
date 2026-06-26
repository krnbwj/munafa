const channels = [
  { id: "whatsapp", label: "WhatsApp", configured: true },
  { id: "sms", label: "SMS", configured: true },
  { id: "push", label: "Push", configured: false },
  { id: "in_app", label: "In-app", configured: true },
];

export default function ChannelsPage() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Channels</h1>
      <p style={{ color: "var(--muted)" }}>Dashboard-configurable delivery. Wire Twilio, Meta Cloud API, or FCM.</p>
      <ul style={{ listStyle: "none", padding: 0, display: "grid", gap: "0.75rem" }}>
        {channels.map((c) => (
          <li key={c.id} style={{ background: "var(--panel)", border: "1px solid var(--line)", borderRadius: 12, padding: "0.9rem 1rem" }}>
            <strong>{c.label}</strong>
            <div style={{ color: "var(--muted)", marginTop: 4 }}>{c.configured ? "Connected" : "Needs credentials"}</div>
          </li>
        ))}
      </ul>
    </div>
  );
}
