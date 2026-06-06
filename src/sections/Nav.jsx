import React from "react";
import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";
import { useT } from "../i18n.jsx";

function LangSwitch() {
  const { lang, setLang } = useT();
  const opt = (code, label) => (
    <button
      key={code}
      onClick={() => setLang(code)}
      style={{
        border: "none",
        background: lang === code ? "var(--ink-800)" : "transparent",
        color: lang === code ? "var(--text-on-dark)" : "var(--text-muted)",
        fontFamily: "var(--font-mono)",
        fontSize: 12.5,
        fontWeight: 600,
        letterSpacing: "0.04em",
        padding: "6px 12px",
        borderRadius: 999,
        cursor: "pointer",
        transition: "color .15s, background .15s",
      }}
    >
      {label}
    </button>
  );
  return (
    <div
      role="group"
      aria-label="Language"
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: 2,
        padding: 3,
        borderRadius: 999,
        border: "1px solid var(--border-default)",
        background: "var(--white)",
      }}
    >
      {opt("fa", "فا")}
      {opt("en", "EN")}
    </div>
  );
}

export function Nav() {
  const { t } = useT();
  const links = t("nav.links");
  return (
    <header
      style={{
        position: "sticky",
        top: 0,
        zIndex: 100,
        background: "color-mix(in oklab, var(--paper) 88%, transparent)",
        backdropFilter: "saturate(140%) blur(10px)",
        WebkitBackdropFilter: "saturate(140%) blur(10px)",
        borderBottom: "1px solid var(--border-subtle)",
      }}
    >
      <div
        style={{
          maxWidth: "var(--container)",
          margin: "0 auto",
          padding: "14px var(--gutter)",
          display: "flex",
          alignItems: "center",
          gap: 32,
        }}
      >
        <img src="/assets/logo-wordmark.svg" alt="SmartUp Visa" style={{ height: 40, flexShrink: 0 }} />
        <nav style={{ display: "flex", gap: 28, marginInlineStart: 12 }} className="su-navlinks">
          {links.map((l) => (
            <a
              key={l}
              href="#"
              onClick={(e) => e.preventDefault()}
              style={{
                fontFamily: "var(--font-ui)",
                fontSize: 14.5,
                fontWeight: 500,
                color: "var(--text-body)",
                textDecoration: "none",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "var(--ink-900)")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-body)")}
            >
              {l}
            </a>
          ))}
        </nav>
        <div style={{ marginInlineStart: "auto", display: "flex", alignItems: "center", gap: 14 }}>
          <LangSwitch />
          <a
            href="#"
            onClick={(e) => e.preventDefault()}
            style={{ fontFamily: "var(--font-ui)", fontSize: 14.5, fontWeight: 600, color: "var(--ink-800)", textDecoration: "none" }}
            className="su-signin"
          >
            {t("nav.login")}
          </a>
          <Button variant="gold" size="sm" iconRight={<Icon name="arrow-right" size={16} flipRtl />}>
            {t("nav.cta")}
          </Button>
        </div>
      </div>
    </header>
  );
}
