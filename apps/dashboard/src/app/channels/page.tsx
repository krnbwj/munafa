"use client";

import { ToggleRow } from "../../components/ToggleRow";
import { useSettings } from "../../lib/use-settings";
import type { ChannelId } from "../../lib/settings";

const LABELS: Record<ChannelId, { label: string; description: string }> = {
  whatsapp: { label: "WhatsApp", description: "Meta Cloud API / BSP — dry-run logs to console" },
  sms: { label: "SMS", description: "Twilio / MSG91 — mock channel in demo mode" },
  push: { label: "Push", description: "FCM / APNs" },
  in_app: { label: "In-app", description: "Storefront toast / coupon banner" },
};

export default function ChannelsPage() {
  const { settings, update, ready } = useSettings();
  if (!ready) return <p style={{ color: "var(--muted)" }}>Loading…</p>;

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>Channels</h1>
      <p style={{ color: "var(--muted)" }}>
        Toggle delivery channels. In demo mode the agent uses console/mock adapters — no Twilio or Meta keys
        required.
      </p>
      <div style={{ display: "grid", gap: "0.75rem", marginTop: "1.25rem", maxWidth: 560 }}>
        {(Object.keys(LABELS) as ChannelId[]).map((id) => (
          <ToggleRow
            key={id}
            label={LABELS[id].label}
            description={LABELS[id].description}
            checked={settings.channels[id]}
            onChange={(checked) =>
              update((prev) => ({
                ...prev,
                channels: { ...prev.channels, [id]: checked },
              }))
            }
          />
        ))}
      </div>
    </div>
  );
}
