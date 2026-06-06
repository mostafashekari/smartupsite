import React from "react";
import { Button } from "../components/Button.jsx";
import { Badge } from "../components/Badge.jsx";
import { Stat } from "../components/Stat.jsx";
import { Icon } from "../components/Icon.jsx";
import { useT } from "../i18n.jsx";

export function Hero() {
  const { t } = useT();
  return (
    <section style={{ background: "var(--paper)", position: "relative", overflow: "hidden" }}>
      {/* faint gold glow top-right */}
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 88% 0%, rgba(201,161,74,0.12), transparent 42%)", pointerEvents: "none" }} />
      <div
        style={{
          maxWidth: "var(--container)",
          margin: "0 auto",
          padding: "clamp(3rem, 1.5rem + 5vw, 6rem) var(--gutter) clamp(3.5rem, 2rem + 5vw, 6.5rem)",
          display: "grid",
          gridTemplateColumns: "1.15fr 0.85fr",
          gap: "clamp(2rem, 1rem + 4vw, 5rem)",
          alignItems: "center",
          position: "relative",
        }}
        className="su-hero-grid"
      >
        <div>
          <span className="su-eyebrow" style={{ marginBottom: 20, display: "inline-flex" }}>
            ◆ {t("hero.eyebrow")}
          </span>
          <h1 style={{ fontSize: "var(--text-display)", lineHeight: 1.04, letterSpacing: "-0.02em", margin: "0 0 22px", color: "var(--ink-900)" }}>
            {t("hero.h1.pre")}
            <span style={{ fontStyle: "italic", color: "var(--gold-600)" }}>{t("hero.h1.em")}</span>
            {t("hero.h1.post")}
          </h1>
          <p style={{ fontSize: "var(--text-lead)", lineHeight: 1.55, color: "var(--text-muted)", maxWidth: 540, margin: "0 0 32px" }}>
            {t("hero.lead")}
          </p>
          <div style={{ display: "flex", gap: 14, flexWrap: "wrap", marginBottom: 38 }}>
            <Button variant="gold" size="lg" iconRight={<Icon name="arrow-right" size={18} flipRtl />}>
              {t("hero.cta.primary")}
            </Button>
            <Button variant="secondary" size="lg" iconLeft={<Icon name="play" size={16} flipRtl />}>
              {t("hero.cta.secondary")}
            </Button>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 22 }}>
            <div style={{ display: "flex" }}>
              {["#1F6E55", "#C9A14A", "#20364F", "#2E8B6B"].map((c, i) => (
                <span key={i} style={{ width: 38, height: 38, borderRadius: 999, background: c, border: "2px solid var(--paper)", marginInlineStart: i ? -12 : 0, display: "inline-flex", alignItems: "center", justifyContent: "center", color: "#fff", fontFamily: "var(--font-display)", fontSize: 15, fontWeight: 600 }}>
                  {["A", "K", "M", "S"][i]}
                </span>
              ))}
            </div>
            <p style={{ margin: 0, fontSize: 14, color: "var(--text-muted)", lineHeight: 1.4 }}>
              <strong style={{ color: "var(--text-strong)" }}>{t("hero.avatars.bold")}</strong> {t("hero.avatars.rest1")}<br />{t("hero.avatars.rest2")}
            </p>
          </div>
        </div>

        {/* Editorial visual: ink case-snapshot card */}
        <div style={{ position: "relative" }}>
          <div style={{ background: "var(--ink-800)", borderRadius: "var(--radius-xl)", padding: 30, boxShadow: "var(--shadow-xl)", position: "relative", overflow: "hidden" }}>
            <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 80% 12%, rgba(201,161,74,0.18), transparent 50%)" }} />
            <div style={{ position: "relative" }}>
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 26 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, letterSpacing: "0.14em", textTransform: "uppercase", color: "var(--gold-400)" }}>
                  {t("hero.case.label")}
                </span>
                <Badge tone="emerald" variant="solid" dot>{t("hero.case.badge")}</Badge>
              </div>
              <p style={{ fontFamily: "var(--font-display)", fontSize: 26, lineHeight: 1.25, color: "var(--text-on-dark)", margin: "0 0 6px" }}>
                {t("hero.case.title")}
              </p>
              <p style={{ fontSize: 14, color: "var(--text-on-dark-muted)", margin: "0 0 26px" }}>
                {t("hero.case.sub")}
              </p>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 18, paddingTop: 22, borderTop: "1px solid var(--border-onDark)" }}>
                <Stat value={t("hero.case.stat1.v")} label={t("hero.case.stat1.l")} tone="onDark" />
                <Stat value={t("hero.case.stat2.v")} label={t("hero.case.stat2.l")} tone="onDark" />
              </div>
            </div>
          </div>
          {/* floating proof chip */}
          <div style={{ position: "absolute", bottom: -22, insetInlineStart: -22, background: "var(--white)", borderRadius: "var(--radius-lg)", padding: "14px 18px", boxShadow: "var(--shadow-lg)", display: "flex", alignItems: "center", gap: 12, border: "1px solid var(--border-subtle)" }}>
            <span style={{ width: 40, height: 40, borderRadius: 12, background: "var(--emerald-50)", color: "var(--emerald-600)", display: "inline-flex", alignItems: "center", justifyContent: "center" }}>
              <Icon name="shield-check" size={22} />
            </span>
            <div>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600, color: "var(--text-strong)", lineHeight: 1 }}>{t("hero.chip.v")}</div>
              <div style={{ fontSize: 12, color: "var(--text-muted)", marginTop: 3 }}>{t("hero.chip.l")}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
