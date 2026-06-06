import React from "react";

/**
 * SmartUp Visa — Stat
 * Big editorial proof point. e.g. value="98%" label="approval rate"
 * tone: ink (default), gold, emerald, onDark
 */
export function Stat({ value, label, sublabel, tone = "ink", align = "left", style = {}, ...rest }) {
  const valueColor = {
    ink: "var(--text-strong)",
    gold: "var(--gold-600)",
    emerald: "var(--emerald-600)",
    onDark: "var(--gold-400)",
  }[tone];
  const labelColor = tone === "onDark" ? "var(--text-on-dark-muted)" : "var(--text-muted)";

  return (
    <div style={{ textAlign: align, ...style }} {...rest}>
      <div
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: "var(--fw-semibold)",
          fontSize: "clamp(2.25rem, 1.6rem + 2.4vw, 3.25rem)",
          lineHeight: 1,
          letterSpacing: "-0.02em",
          color: valueColor,
        }}
      >
        {value}
      </div>
      <div
        style={{
          marginTop: 10,
          fontFamily: "var(--font-ui)",
          fontSize: 14.5,
          fontWeight: "var(--fw-medium)",
          color: labelColor,
          lineHeight: 1.4,
        }}
      >
        {label}
      </div>
      {sublabel && (
        <div style={{ marginTop: 4, fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.04em", color: "var(--text-faint)" }}>
          {sublabel}
        </div>
      )}
    </div>
  );
}
