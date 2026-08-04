"use client";

import { useCallback, useEffect, useState } from "react";
import { useSettings } from "../lib/use-settings";
import { exportEnvSnippet } from "../lib/settings";

const AGENT_URL = process.env.NEXT_PUBLIC_MUNAFA_AGENT_URL ?? "http://localhost:8787";

interface Health {
  ok?: boolean;
  mode?: string;
  dryRun?: boolean;
  events?: number;
}

interface TraceRow {
  id: string;
  at: string;
  kind: string;
  userId?: string;
  offerCode?: string | null;
  skipped?: boolean;
  skipReason?: string;
  traces: string[];
}

export default function OverviewPage() {
  const { settings, ready, reset } = useSettings();
  const liveWorkflows = settings.workflows.filter((w) => w.status === "live").length;
  const enabledChannels = Object.values(settings.channels).filter(Boolean).length;
  const enabledSkills = Object.values(settings.skills).filter(Boolean).length;

  const [health, setHealth] = useState<Health | null>(null);
  const [traces, setTraces] = useState<TraceRow[]>([]);
  const [demoCode, setDemoCode] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const refresh = useCallback(async () => {
    setError(null);
    try {
      const [h, t] = await Promise.all([
        fetch(`${AGENT_URL}/health`).then((r) => r.json()),
        fetch(`${AGENT_URL}/v1/traces?limit=8`).then((r) => r.json()),
      ]);
      setHealth(h);
      setTraces(t.traces ?? []);
    } catch {
      setHealth(null);
      setError(`Agent offline at ${AGENT_URL} — run: pnpm --filter @munafa/agent dev`);
    }
  }, []);

  useEffect(() => {
    void refresh();
    const id = setInterval(() => void refresh(), 8000);
    return () => clearInterval(id);
  }, [refresh]);

  async function runDemo() {
    setBusy(true);
    setError(null);
    try {
      const res = await fetch(`${AGENT_URL}/v1/demo`);
      const body = await res.json();
      const code = body.decision?.offer?.code ?? null;
      setDemoCode(code);
      await refresh();
    } catch {
      setError("Demo failed — is the agent running?");
    } finally {
      setBusy(false);
    }
  }

  const cards = [
    ["Agent", health?.ok ? `online · ${health.mode}` : "offline"],
    ["Events ingested", health?.events ?? "—"],
    ["Live workflows", ready ? liveWorkflows : "…"],
    ["Channels on", ready ? enabledChannels : "…"],
    ["Skills on", ready ? enabledSkills : "…"],
    ["Last demo code", demoCode ?? "—"],
  ] as const;

  return (
    <div>
      <h1 style={{ marginTop: 0, letterSpacing: "-0.03em" }}>Overview</h1>
      <p style={{ color: "var(--muted)", maxWidth: 560 }}>
        Operator console for Munafa — live agent health, decision traces, and local settings. Paste the env snippet into
        your agent shell to sync skills/channels.
      </p>

      <div style={{ display: "flex", gap: "0.75rem", flexWrap: "wrap", marginTop: "1rem" }}>
        <button
          type="button"
          onClick={() => void runDemo()}
          disabled={busy}
          style={{
            border: "none",
            background: "var(--ink)",
            color: "#fff",
            borderRadius: 999,
            padding: "0.55rem 1.1rem",
            cursor: "pointer",
            fontWeight: 600,
          }}
        >
          {busy ? "Firing…" : "Fire demo coupon"}
        </button>
        <button
          type="button"
          onClick={() => void refresh()}
          style={{
            border: "1px solid var(--line)",
            background: "transparent",
            borderRadius: 999,
            padding: "0.55rem 1.1rem",
            cursor: "pointer",
          }}
        >
          Refresh
        </button>
        <button
          type="button"
          onClick={() => {
            void navigator.clipboard.writeText(exportEnvSnippet(settings));
          }}
          style={{
            border: "1px solid var(--line)",
            background: "transparent",
            borderRadius: 999,
            padding: "0.55rem 1.1rem",
            cursor: "pointer",
          }}
        >
          Copy agent env
        </button>
      </div>

      {error ? (
        <p style={{ color: "#b45309", marginTop: "0.75rem", fontSize: 14 }}>{error}</p>
      ) : null}

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(140px,1fr))",
          gap: "1rem",
          marginTop: "1.5rem",
        }}
      >
        {cards.map(([label, value]) => (
          <div
            key={label}
            style={{
              background: "var(--panel)",
              border: "1px solid var(--line)",
              borderRadius: 14,
              padding: "1rem 1.1rem",
            }}
          >
            <div style={{ fontSize: 12, color: "var(--muted)" }}>{label}</div>
            <div style={{ fontSize: 22, fontWeight: 700, marginTop: 6 }}>{value}</div>
          </div>
        ))}
      </div>

      <h2 style={{ marginTop: "2rem", fontSize: 18 }}>Recent decision traces</h2>
      <div style={{ display: "grid", gap: "0.65rem", marginTop: "0.75rem" }}>
        {traces.length === 0 ? (
          <p style={{ color: "var(--muted)", fontSize: 14 }}>No traces yet — fire a demo coupon.</p>
        ) : (
          traces.map((t) => (
            <div
              key={t.id}
              style={{
                border: "1px solid var(--line)",
                borderRadius: 12,
                padding: "0.75rem 1rem",
                background: "var(--panel)",
                fontSize: 13,
              }}
            >
              <div style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
                <strong>
                  {t.offerCode ? `Offer ${t.offerCode}` : t.skipped ? `Skipped · ${t.skipReason}` : t.kind}
                </strong>
                <span style={{ color: "var(--muted)" }}>{new Date(t.at).toLocaleTimeString()}</span>
              </div>
              <div style={{ color: "var(--muted)", marginTop: 4 }}>
                {t.userId ?? "—"} · {(t.traces ?? []).slice(0, 4).join(" · ")}
              </div>
            </div>
          ))
        )}
      </div>

      <p style={{ marginTop: "1.5rem", fontSize: 14, color: "var(--muted)" }}>
        LLM: <code>{settings.llm.provider}</code> / <code>{settings.llm.model}</code>
        {settings.llm.apiKey ? " · key saved locally" : " · no key (agent uses mock LLM in demo mode)"}
      </p>
      <button
        type="button"
        onClick={reset}
        style={{
          marginTop: "0.75rem",
          border: "1px solid var(--line)",
          background: "transparent",
          borderRadius: 999,
          padding: "0.5rem 0.9rem",
          cursor: "pointer",
        }}
      >
        Reset local settings
      </button>
    </div>
  );
}
