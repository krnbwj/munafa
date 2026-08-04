"use client";

import { useEffect, useState } from "react";

const AGENT_URL = process.env.NEXT_PUBLIC_MUNAFA_AGENT_URL ?? "http://localhost:8787";

interface TraceRow {
  id: string;
  at: string;
  kind: string;
  userId?: string;
  offerCode?: string | null;
  skipped?: boolean;
  skipReason?: string;
  mode?: string;
  traces: string[];
  notifications?: Array<{ channel: string; ok: boolean }>;
}

export default function TracesPage() {
  const [traces, setTraces] = useState<TraceRow[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let alive = true;
    async function load() {
      try {
        const res = await fetch(`${AGENT_URL}/v1/traces?limit=40`);
        const body = await res.json();
        if (alive) {
          setTraces(body.traces ?? []);
          setError(null);
        }
      } catch {
        if (alive) setError(`Cannot reach agent at ${AGENT_URL}`);
      }
    }
    void load();
    const id = setInterval(() => void load(), 5000);
    return () => {
      alive = false;
      clearInterval(id);
    };
  }, []);

  return (
    <div>
      <h1 style={{ marginTop: 0, letterSpacing: "-0.03em" }}>Traces</h1>
      <p style={{ color: "var(--muted)", maxWidth: 560 }}>
        Live audit log from the Munafa agent — every decide / notify / skip with why. Engine-first: percents never come
        from the LLM alone.
      </p>
      {error ? <p style={{ color: "#b45309" }}>{error}</p> : null}
      <div style={{ display: "grid", gap: "0.75rem", marginTop: "1.25rem" }}>
        {traces.map((t) => (
          <article
            key={t.id}
            style={{
              border: "1px solid var(--line)",
              borderRadius: 14,
              padding: "1rem 1.1rem",
              background: "var(--panel)",
            }}
          >
            <header style={{ display: "flex", justifyContent: "space-between", gap: "1rem" }}>
              <strong>
                {t.offerCode
                  ? `Coupon ${t.offerCode}`
                  : t.skipped
                    ? `Skip · ${t.skipReason}`
                    : t.kind}
              </strong>
              <span style={{ color: "var(--muted)", fontSize: 13 }}>
                {t.mode ?? ""} · {new Date(t.at).toLocaleString()}
              </span>
            </header>
            <p style={{ margin: "0.4rem 0 0", fontSize: 13, color: "var(--muted)" }}>
              user={t.userId ?? "—"}
              {t.notifications?.length
                ? ` · notify ${t.notifications.map((n) => `${n.channel}:${n.ok ? "ok" : "fail"}`).join(",")}`
                : ""}
            </p>
            <pre
              style={{
                margin: "0.75rem 0 0",
                fontSize: 12,
                whiteSpace: "pre-wrap",
                color: "var(--ink)",
                opacity: 0.85,
              }}
            >
              {(t.traces ?? []).join("\n")}
            </pre>
          </article>
        ))}
      </div>
    </div>
  );
}
