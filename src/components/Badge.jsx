import React from "react";

/**
 * SmartUp Visa — Badge
 * Small status / category label.
 * tones: neutral, gold, emerald, success, warning, danger, info
 * variant: soft (default), solid, outline
 */
export function Badge({ children, tone = "neutral", variant = "soft", dot = false, style = {}, ...rest }) {
  const palette = {
    neutral: { fg: "var(--gray-700)", bg: "var(--gray-100)", bd: "var(--gray-300)", solid: "var(--gray-700)" },
    gold: { fg: "var(--gold-700)", bg: "var(--gold-50)", bd: "var(--gold-300)", solid: "var(--gold-500)" },
    emerald: { fg: "var(--emerald-700)", bg: "var(--emerald-50)", bd: "var(--emerald-200)", solid: "var(--emerald-600)" },
    success: { fg: "var(--emerald-700)", bg: "var(--success-bg)", bd: "var(--emerald-200)", solid: "var(--success)" },
    warning: { fg: "var(--gold-700)", bg: "var(--warning-bg)", bd: "var(--gold-300)", solid: "var(--warning)" },
    danger: { fg: "var(--clay-600)", bg: "var(--danger-bg)", bd: "#E7CFC8", solid: "var(--danger)" },
    info: { fg: "var(--azure-600)", bg: "var(--info-bg)", bd: "#CADCEC", solid: "var(--info)" },
  };
  const p = palette[tone] || palette.neutral;

  const variants = {
    soft: { background: p.bg, color: p.fg, border: `1px solid ${p.bd}` },
    solid: { background: p.solid, color: tone === "gold" ? "var(--ink-900)" : "#fff", border: "1px solid transparent" },
    outline: { background: "transparent", color: p.fg, border: `1px solid ${p.bd}` },
  };

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 6,
        height: 24,
        padding: "0 10px",
        fontFamily: "var(--font-ui)",
        fontSize: 12.5,
        fontWeight: "var(--fw-semibold)",
        lineHeight: 1,
        borderRadius: "var(--radius-pill)",
        letterSpacing: "0.01em",
        whiteSpace: "nowrap",
        ...variants[variant],
        ...style,
      }}
      {...rest}
    >
      {dot && (
        <span style={{ width: 6, height: 6, borderRadius: 999, background: variant === "solid" ? "currentColor" : p.solid }} />
      )}
      {children}
    </span>
  );
}
