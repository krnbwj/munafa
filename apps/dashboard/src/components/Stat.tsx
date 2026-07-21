export function Stat(props: { children?: React.ReactNode; label?: string }) {
  return (
    <div data-munafa="Stat">
      {props.label ? <div style={{ fontSize: 12, color: "var(--muted)" }}>{props.label}</div> : null}
      {props.children}
    </div>
  );
}
