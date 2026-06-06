import React from "react";

/**
 * SmartUp Visa — Callout
 * Inline notice / advisory block.
 * tone: info (default), success, warning, danger, gold
 */
export function Callout({ children, title, tone = "info", icon = null, style = {}, ...rest }) {
  const palette = {
    info: { bg: "var(--info-bg)", bd: "#CADCEC", fg: "var(--azure-600)" },
    success: { bg: "var(--success-bg)", bd: "var(--emerald-200)", fg: "var(--emerald-700)" },
    warning: { bg: "var(--warning-bg)", bd: "var(--gold-300)", fg: "var(--gold-700)" },
    danger: { bg: "var(--danger-bg)", bd: "#E7CFC8", fg: "var(--clay-600)" },
    gold: { bg: "var(--gold-50)", bd: "var(--gold-300)", fg: "var(--gold-700)" },
  };
  const p = palette[tone] || palette.info;

  return (
    <div
      role="note"
      style={{
        display: "flex",
        gap: 12,
        padding: "16px 18px",
        background: p.bg,
        border: `1px solid ${p.bd}`,
        borderRadius: "var(--radius-md)",
        ...style,
      }}
      {...rest}
    >
      {icon && <span style={{ flexShrink: 0, color: p.fg, display: "inline-flex", marginTop: 1 }}>{icon}</span>}
      <div style={{ display: "flex", flexDirection: "column", gap: 3 }}>
        {title && (
          <div style={{ fontFamily: "var(--font-ui)", fontSize: 14.5, fontWeight: "var(--fw-semibold)", color: "var(--text-strong)" }}>
            {title}
          </div>
        )}
        <div style={{ fontFamily: "var(--font-ui)", fontSize: 14, lineHeight: 1.55, color: "var(--text-body)" }}>
          {children}
        </div>
      </div>
    </div>
  );
}
