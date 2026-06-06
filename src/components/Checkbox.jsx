import React from "react";

/**
 * SmartUp Visa — Checkbox (controlled or uncontrolled)
 */
export function Checkbox({ label, description, checked, defaultChecked, onChange, disabled = false, id, style = {}, ...rest }) {
  const cbId = id || (label ? "cb-" + String(label).toLowerCase().replace(/\s+/g, "-") : undefined);
  const [internal, setInternal] = React.useState(defaultChecked || false);
  const isControlled = checked !== undefined;
  const on = isControlled ? checked : internal;

  const toggle = (e) => {
    if (disabled) return;
    if (!isControlled) setInternal(e.target.checked);
    onChange && onChange(e);
  };

  return (
    <label htmlFor={cbId} style={{ display: "flex", gap: 12, alignItems: description ? "flex-start" : "center", cursor: disabled ? "not-allowed" : "pointer", opacity: disabled ? 0.55 : 1, ...style }}>
      <span
        style={{
          flexShrink: 0,
          width: 22,
          height: 22,
          marginTop: description ? 1 : 0,
          borderRadius: "var(--radius-xs)",
          border: `1.5px solid ${on ? "var(--emerald-600)" : "var(--border-strong)"}`,
          background: on ? "var(--emerald-600)" : "var(--white)",
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "center",
          transition: "background var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)",
        }}
      >
        {on && (
          <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round"><path d="M20 6L9 17l-5-5"/></svg>
        )}
      </span>
      <input id={cbId} type="checkbox" checked={on} onChange={toggle} disabled={disabled} style={{ position: "absolute", opacity: 0, width: 0, height: 0 }} {...rest} />
      <span style={{ display: "flex", flexDirection: "column", gap: 2 }}>
        {label && <span style={{ fontFamily: "var(--font-ui)", fontSize: 14.5, fontWeight: "var(--fw-medium)", color: "var(--text-strong)", lineHeight: 1.4 }}>{label}</span>}
        {description && <span style={{ fontFamily: "var(--font-ui)", fontSize: 13, color: "var(--text-muted)", lineHeight: 1.5 }}>{description}</span>}
      </span>
    </label>
  );
}
