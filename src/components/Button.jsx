import React from "react";

/**
 * SmartUp Visa — Button
 * Variants: primary (ink), gold, secondary (outline), ghost, link
 * Sizes: sm, md, lg
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  iconLeft = null,
  iconRight = null,
  fullWidth = false,
  disabled = false,
  as = "button",
  style = {},
  ...rest
}) {
  const sizes = {
    sm: { padding: "0 14px", height: 36, fontSize: 14, gap: 7 },
    md: { padding: "0 20px", height: 46, fontSize: 15, gap: 9 },
    lg: { padding: "0 28px", height: 56, fontSize: 16.5, gap: 11 },
  };
  const sz = sizes[size] || sizes.md;

  const base = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: sz.gap,
    height: sz.height,
    padding: sz.padding,
    width: fullWidth ? "100%" : "auto",
    fontFamily: "var(--font-ui)",
    fontWeight: "var(--fw-semibold)",
    fontSize: sz.fontSize,
    letterSpacing: "0.005em",
    lineHeight: 1,
    borderRadius: "var(--radius-pill)",
    border: "1.5px solid transparent",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.5 : 1,
    transition:
      "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
    textDecoration: "none",
    whiteSpace: "nowrap",
  };

  const variants = {
    primary: {
      background: "var(--ink-800)",
      color: "var(--text-on-dark)",
      boxShadow: "var(--shadow-sm)",
    },
    gold: {
      background: "var(--gold-500)",
      color: "var(--ink-900)",
      boxShadow: "var(--shadow-gold)",
    },
    secondary: {
      background: "transparent",
      color: "var(--ink-800)",
      borderColor: "var(--border-strong)",
    },
    ghost: {
      background: "transparent",
      color: "var(--ink-700)",
    },
    link: {
      background: "transparent",
      color: "var(--text-link)",
      height: "auto",
      padding: 0,
      borderRadius: 0,
    },
  };

  const hovers = {
    primary: (e, on) => {
      e.currentTarget.style.background = on ? "var(--ink-900)" : "var(--ink-800)";
      e.currentTarget.style.transform = on ? "translateY(-1px)" : "none";
    },
    gold: (e, on) => {
      e.currentTarget.style.background = on ? "var(--gold-600)" : "var(--gold-500)";
      e.currentTarget.style.transform = on ? "translateY(-1px)" : "none";
    },
    secondary: (e, on) => {
      e.currentTarget.style.background = on ? "var(--ink-800)" : "transparent";
      e.currentTarget.style.color = on ? "var(--text-on-dark)" : "var(--ink-800)";
      e.currentTarget.style.borderColor = on ? "var(--ink-800)" : "var(--border-strong)";
    },
    ghost: (e, on) => {
      e.currentTarget.style.background = on ? "var(--gray-100)" : "transparent";
    },
    link: (e, on) => {
      e.currentTarget.style.textDecoration = on ? "underline" : "none";
    },
  };

  const Tag = as;
  const handle = hovers[variant] || (() => {});

  return (
    <Tag
      style={{ ...base, ...variants[variant], ...style }}
      disabled={as === "button" ? disabled : undefined}
      onMouseEnter={(e) => !disabled && handle(e, true)}
      onMouseLeave={(e) => !disabled && handle(e, false)}
      onMouseDown={(e) => !disabled && (e.currentTarget.style.transform = "translateY(0) scale(0.98)")}
      onMouseUp={(e) => !disabled && (e.currentTarget.style.transform = "translateY(-1px)")}
      {...rest}
    >
      {iconLeft}
      {children}
      {iconRight}
    </Tag>
  );
}
