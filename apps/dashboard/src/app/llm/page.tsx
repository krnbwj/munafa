"use client";

import { useMemo, useState } from "react";
import { KeyField } from "../../components/KeyField";
import { exportEnvSnippet } from "../../lib/settings";
import { useSettings } from "../../lib/use-settings";

const providers = ["openai", "anthropic", "gemini", "groq", "mistral", "azure", "ollama", "openrouter", "mock"];

export default function LlmPage() {
  const { settings, update, ready } = useSettings();
  const [saved, setSaved] = useState(false);
  const envSnippet = useMemo(() => (ready ? exportEnvSnippet(settings) : ""), [ready, settings]);

  if (!ready) return <p style={{ color: "var(--muted)" }}>Loading…</p>;

  return (
    <div>
      <h1 style={{ marginTop: 0 }}>LLM keys</h1>
      <p style={{ color: "var(--muted)", maxWidth: 540 }}>
        Bring your own keys. Values are stored only in <code>localStorage</code> on this browser — never uploaded.
        For the agent process, copy the env snippet below.
      </p>

      <form
        style={{ marginTop: "1.5rem", display: "grid", gap: "0.75rem", maxWidth: 420 }}
        onSubmit={(e) => {
          e.preventDefault();
          saveSettingsHint();
          setSaved(true);
          setTimeout(() => setSaved(false), 2000);
        }}
      >
        <label style={{ display: "grid", gap: 6 }}>
          <span>Provider</span>
          <select
            value={settings.llm.provider}
            onChange={(e) =>
              update((prev) => ({ ...prev, llm: { ...prev.llm, provider: e.target.value } }))
            }
            style={{ padding: "0.6rem", borderRadius: 8, border: "1px solid var(--line)" }}
          >
            {providers.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <KeyField
          label="Model"
          value={settings.llm.model}
          onChange={(model) => update((prev) => ({ ...prev, llm: { ...prev.llm, model } }))}
          placeholder="gpt-4.1-mini"
        />
        <KeyField
          label="API key"
          type="password"
          value={settings.llm.apiKey}
          onChange={(apiKey) => update((prev) => ({ ...prev, llm: { ...prev.llm, apiKey } }))}
          placeholder="sk-… (stored locally)"
        />
        <button
          type="submit"
          style={{
            background: "var(--accent)",
            color: "#fff",
            border: 0,
            borderRadius: 999,
            padding: "0.7rem 1rem",
            fontWeight: 600,
            width: "fit-content",
            cursor: "pointer",
          }}
        >
          {saved ? "Saved locally ✓" : "Save key"}
        </button>
      </form>

      <h2 style={{ marginTop: "2rem", fontSize: "1.05rem" }}>Agent env snippet</h2>
      <pre
        style={{
          background: "#0f1f1a",
          color: "#d8f3e7",
          padding: "1rem",
          borderRadius: 12,
          overflow: "auto",
          fontSize: 13,
          maxWidth: 560,
        }}
      >
        {envSnippet}
      </pre>
    </div>
  );

  function saveSettingsHint() {
    // settings already persisted on each update; submit just confirms UX
    update((prev) => ({ ...prev }));
  }
}
