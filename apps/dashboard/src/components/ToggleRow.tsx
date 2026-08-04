"use client";

export function ToggleRow(props: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
}) {
  return (
    <label
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: "1rem",
        background: "var(--panel)",
        border: "1px solid var(--line)",
        borderRadius: 12,
        padding: "0.9rem 1rem",
        cursor: "pointer",
      }}
    >
      <span>
        <strong style={{ display: "block" }}>{props.label}</strong>
        {props.description ? (
          <span style={{ color: "var(--muted)", fontSize: 13 }}>{props.description}</span>
        ) : null}
      </span>
      <input
        type="checkbox"
        checked={props.checked}
        onChange={(e) => props.onChange(e.target.checked)}
        style={{ width: 18, height: 18 }}
      />
    </label>
  );
}
