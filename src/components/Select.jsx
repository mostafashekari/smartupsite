import React from "react";

/**
 * SmartUp Visa — Select (native, styled to match Input)
 */
export function Select({ label, helper, error, options = [], placeholder, id, style = {}, ...rest }) {
  const selId = id || (label ? "sel-" + String(label).toLowerCase().replace(/\s+/g, "-") : undefined);
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? "var(--danger)" : focus ? "var(--gold-500)" : "var(--border-default)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7, ...style }}>
      {label && (
        <label htmlFor={selId} style={{ fontFamily: "var(--font-ui)", fontSize: 13.5, fontWeight: "var(--fw-semibold)", color: "var(--text-strong)" }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative" }}>
        <select
          id={selId}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          style={{
            width: "100%",
            height: 48,
            paddingBlock: 0,
            paddingInlineStart: 16,
            paddingInlineEnd: 40,
            fontFamily: "var(--font-ui)",
            fontSize: 15,
            color: "var(--text-strong)",
            background: "var(--white)",
            border: `1.5px solid ${borderColor}`,
            borderRadius: "var(--radius-md)",
            outline: "none",
            appearance: "none",
            cursor: "pointer",
            boxShadow: focus ? "0 0 0 4px color-mix(in oklab, var(--gold-500) 18%, transparent)" : "none",
            transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
            boxSizing: "border-box",
          }}
          {...rest}
        >
          {placeholder && <option value="">{placeholder}</option>}
          {options.map((o) => {
            const val = typeof o === "string" ? o : o.value;
            const lbl = typeof o === "string" ? o : o.label;
            return <option key={val} value={val}>{lbl}</option>;
          })}
        </select>
        <span style={{ position: "absolute", insetInlineEnd: 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none", color: "var(--text-muted)" }}>
          <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="M6 9l6 6 6-6"/></svg>
        </span>
      </div>
      {(helper || error) && (
        <span style={{ fontFamily: "var(--font-ui)", fontSize: 12.5, color: error ? "var(--danger)" : "var(--text-muted)" }}>
          {error || helper}
        </span>
      )}
    </div>
  );
}
