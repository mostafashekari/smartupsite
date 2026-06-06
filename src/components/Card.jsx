import React from "react";

/**
 * SmartUp Visa — Card
 * Surface container. variant: default (white + soft shadow), outline, ink (dark), feature (gold top accent).
 */
export function Card({ children, variant = "default", padding = "var(--space-6)", interactive = false, style = {}, ...rest }) {
  const variants = {
    default: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-sm)", color: "var(--text-body)" },
    outline: { background: "var(--surface-card)", border: "1.5px solid var(--border-default)", boxShadow: "none", color: "var(--text-body)" },
    ink: { background: "var(--ink-800)", border: "1px solid var(--ink-600)", boxShadow: "var(--shadow-lg)", color: "var(--text-on-dark)" },
    feature: { background: "var(--surface-card)", border: "1px solid var(--border-subtle)", boxShadow: "var(--shadow-md)", color: "var(--text-body)", borderTop: "3px solid var(--gold-500)" },
  };

  return (
    <div
      style={{
        borderRadius: "var(--radius-lg)",
        padding,
        transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
        ...variants[variant],
        ...style,
      }}
      onMouseEnter={interactive ? (e) => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "var(--shadow-lg)"; } : undefined}
      onMouseLeave={interactive ? (e) => { e.currentTarget.style.transform = "none"; e.currentTarget.style.boxShadow = variants[variant].boxShadow; } : undefined}
      {...rest}
    >
      {children}
    </div>
  );
}
