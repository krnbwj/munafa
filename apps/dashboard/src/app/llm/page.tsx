const providers = ["OpenAI", "Anthropic", "Gemini", "Groq", "Mistral", "Azure", "Ollama", "OpenRouter"];

export default function LlmPage() {
  return (
    <div>
      <h1 style={{ marginTop: 0 }}>LLM keys</h1>
      <p style={{ color: "var(--muted)" }}>Bring your own keys. Munafa routes chat completions through @munafa/llm.</p>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1rem" }}>
        {providers.map((p) => (
          <span key={p} style={{ border: "1px solid var(--line)", background: "var(--panel)", padding: "0.45rem 0.75rem", borderRadius: 999 }}>{p}</span>
        ))}
      </div>
      <form style={{ marginTop: "1.5rem", display: "grid", gap: "0.75rem", maxWidth: 420 }}>
        <label style={{ display: "grid", gap: 6 }}>
          <span>Provider</span>
          <select defaultValue="openai" style={{ padding: "0.6rem", borderRadius: 8, border: "1px solid var(--line)" }}>
            {providers.map((p) => (
              <option key={p} value={p.toLowerCase()}>{p}</option>
            ))}
          </select>
        </label>
        <label style={{ display: "grid", gap: 6 }}>
          <span>API key</span>
          <input type="password" placeholder="sk-…" style={{ padding: "0.6rem", borderRadius: 8, border: "1px solid var(--line)" }} />
        </label>
        <button type="button" style={{ background: "var(--accent)", color: "#fff", border: 0, borderRadius: 999, padding: "0.7rem 1rem", fontWeight: 600, width: "fit-content" }}>
          Save key
        </button>
      </form>
    </div>
  );
}
