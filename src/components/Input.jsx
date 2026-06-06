import React from "react";

/**
 * SmartUp Visa — Input (text field with label, helper, error)
 */
export function Input({ label, helper, error, iconLeft = null, id, style = {}, ...rest }) {
  const inputId = id || (label ? "in-" + String(label).toLowerCase().replace(/\s+/g, "-") : undefined);
  const [focus, setFocus] = React.useState(false);
  const borderColor = error ? "var(--danger)" : focus ? "var(--gold-500)" : "var(--border-default)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 7, ...style }}>
      {label && (
        <label htmlFor={inputId} style={{ fontFamily: "var(--font-ui)", fontSize: 13.5, fontWeight: "var(--fw-semibold)", color: "var(--text-strong)" }}>
          {label}
        </label>
      )}
      <div style={{ position: "relative", display: "flex", alignItems: "center" }}>
        {iconLeft && (
          <span style={{ position: "absolute", insetInlineStart: 14, display: "inline-flex", color: "var(--text-faint)", pointerEvents: "none" }}>{iconLeft}</span>
        )}
        <input
          id={inputId}
          onFocus={(e) => { setFocus(true); rest.onFocus && rest.onFocus(e); }}
          onBlur={(e) => { setFocus(false); rest.onBlur && rest.onBlur(e); }}
          style={{
            width: "100%",
            height: 48,
            paddingBlock: 0,
            paddingInlineStart: iconLeft ? 42 : 16,
            paddingInlineEnd: 16,
            fontFamily: "var(--font-ui)",
            fontSize: 15,
            color: "var(--text-strong)",
            background: "var(--white)",
            border: `1.5px solid ${borderColor}`,
            borderRadius: "var(--radius-md)",
            outline: "none",
            boxShadow: focus ? "0 0 0 4px color-mix(in oklab, var(--gold-500) 18%, transparent)" : "none",
            transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
            boxSizing: "border-box",
          }}
          {...rest}
        />
      </div>
      {(helper || error) && (
        <span style={{ fontFamily: "var(--font-ui)", fontSize: 12.5, color: error ? "var(--danger)" : "var(--text-muted)" }}>
          {error || helper}
        </span>
      )}
    </div>
  );
}
