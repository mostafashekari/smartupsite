import React from "react";
import { Stat } from "../components/Stat.jsx";
import { Icon } from "../components/Icon.jsx";
import { useT } from "../i18n.jsx";

export function ProofBand() {
  const { t } = useT();
  const stats = t("proof.stats");
  const tones = ["gold", "emerald", "ink", "ink"];
  return (
    <section style={{ background: "var(--surface-card)", padding: "var(--section-y-tight) 0", borderTop: "1px solid var(--border-subtle)", borderBottom: "1px solid var(--border-subtle)" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)", display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: "clamp(2rem,1rem+4vw,5rem)", alignItems: "center" }} className="su-hero-grid">
        <figure style={{ margin: 0 }}>
          <Icon name="quote" size={34} color="var(--gold-400)" />
          <blockquote style={{ fontFamily: "var(--font-display)", fontSize: "clamp(1.4rem, 1.1rem + 1.2vw, 2rem)", lineHeight: 1.35, color: "var(--ink-900)", margin: "14px 0 20px", fontWeight: 500 }}>
            {t("proof.quote")}
          </blockquote>
          <figcaption style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <span style={{ width: 46, height: 46, borderRadius: 999, background: "var(--emerald-600)", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontSize: 18, fontWeight: 600 }}>{t("proof.avatar")}</span>
            <div>
              <div style={{ fontWeight: 600, color: "var(--text-strong)", fontSize: 15 }}>{t("proof.name")}</div>
              <div style={{ fontSize: 13, color: "var(--text-muted)", fontFamily: "var(--font-mono)" }}>{t("proof.role")}</div>
            </div>
          </figcaption>
        </figure>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 32, paddingLeft: 0 }}>
          {stats.map((s, i) => (
            <Stat key={i} value={s.v} label={s.l} sublabel={s.s} tone={tones[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
