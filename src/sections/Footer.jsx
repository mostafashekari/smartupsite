import React from "react";
import { Button } from "../components/Button.jsx";
import { Icon } from "../components/Icon.jsx";
import { useT } from "../i18n.jsx";

export function Footer() {
  const { t } = useT();
  const cols = t("footer.cols");
  const legal = t("footer.legal");
  return (
    <footer style={{ background: "var(--ink-900)", color: "var(--text-on-dark-muted)" }}>
      {/* CTA strip */}
      <div style={{ borderBottom: "1px solid var(--border-onDark)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "var(--section-y-tight) var(--gutter)", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 28, flexWrap: "wrap" }}>
          <div>
            <h2 style={{ fontSize: "clamp(1.6rem,1.2rem+1.6vw,2.4rem)", color: "var(--text-on-dark)", margin: "0 0 8px" }}>{t("footer.ctaTitle")}</h2>
            <p style={{ margin: 0, fontSize: 15.5, maxWidth: 460 }}>{t("footer.ctaLead")}</p>
          </div>
          <Button variant="gold" size="lg" iconRight={<Icon name="arrow-right" size={18} flipRtl />}>{t("footer.ctaBtn")}</Button>
        </div>
      </div>
      {/* link columns */}
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "var(--section-y-tight) var(--gutter)", display: "grid", gridTemplateColumns: "1.4fr 1fr 1fr 1fr", gap: "clamp(2rem,1rem+3vw,4rem)" }} className="su-footer-grid">
        <div>
          <img src="/assets/logo-wordmark-light.svg" alt="SmartUp Visa" style={{ height: 38, marginBottom: 16 }} />
          <p style={{ fontSize: 14, lineHeight: 1.6, maxWidth: 280, margin: "0 0 18px" }}>
            {t("footer.blurb")}
          </p>
          <div style={{ display: "flex", gap: 10 }}>
            {["linkedin", "twitter", "instagram", "youtube"].map((s) => (
              <span key={s} style={{ width: 38, height: 38, borderRadius: 999, border: "1px solid var(--border-onDark)", display: "inline-flex", alignItems: "center", justifyContent: "center", color: "var(--text-on-dark-muted)", cursor: "pointer" }}>
                <Icon name={s} size={17} />
              </span>
            ))}
          </div>
        </div>
        {cols.map((c) => (
          <div key={c.h}>
            <h4 style={{ fontFamily: "var(--font-mono)", fontSize: 12, letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--gold-400)", margin: "0 0 16px", fontWeight: 500 }}>{c.h}</h4>
            <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "flex", flexDirection: "column", gap: 11 }}>
              {c.items.map((it) => (
                <li key={it}><a href="#" onClick={(e) => e.preventDefault()} style={{ color: "var(--text-on-dark-muted)", textDecoration: "none", fontSize: 14 }} onMouseEnter={(e) => (e.currentTarget.style.color = "var(--text-on-dark)")} onMouseLeave={(e) => (e.currentTarget.style.color = "var(--text-on-dark-muted)")}>{it}</a></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ borderTop: "1px solid var(--border-onDark)" }}>
        <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "22px var(--gutter)", display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: 12, fontSize: 13, fontFamily: "var(--font-mono)" }}>
          <span>{t("footer.copyright")}</span>
          <span style={{ display: "flex", gap: 22 }}>
            {legal.map((l) => (
              <a key={l} href="#" onClick={(e) => e.preventDefault()} style={{ color: "var(--text-on-dark-muted)", textDecoration: "none" }}>{l}</a>
            ))}
          </span>
        </div>
      </div>
    </footer>
  );
}
