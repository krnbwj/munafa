export function SectionTitle(props: { children?: React.ReactNode; label?: string }) {
  return (
    <div data-munafa="SectionTitle">
      {props.label ? <div style={{ fontSize: 12, color: "var(--muted)" }}>{props.label}</div> : null}
      {props.children}
    </div>
  );
}
