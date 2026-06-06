import React from "react";
import { Card } from "../components/Card.jsx";
import { Badge } from "../components/Badge.jsx";
import { Icon } from "../components/Icon.jsx";
import { useT } from "../i18n.jsx";

const SERVICE_META = [
  { icon: "rocket", tone: "gold" },
  { icon: "award", tone: "emerald" },
  { icon: "laptop", tone: "gold" },
  { icon: "scroll", tone: "emerald" },
];

export function ServicesGrid() {
  const { t } = useT();
  const items = t("services.items");
  return (
    <section style={{ background: "var(--surface-card)", padding: "var(--section-y) 0" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)" }}>
        <div style={{ maxWidth: 620, marginBottom: 48 }}>
          <span className="su-eyebrow" style={{ marginBottom: 16 }}>◆ {t("services.eyebrow")}</span>
          <h2 style={{ fontSize: "var(--text-h2)", margin: "0 0 14px", color: "var(--ink-900)" }}>
            {t("services.h2")}
          </h2>
          <p className="su-lead" style={{ margin: 0 }}>
            {t("services.lead")}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))", gap: 20 }}>
          {items.map((s, i) => {
            const m = SERVICE_META[i];
            return (
              <Card key={s.title} variant="feature" interactive padding="26px">
                <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
                  <span style={{ width: 48, height: 48, borderRadius: 14, display: "inline-flex", alignItems: "center", justifyContent: "center", marginBottom: 20, background: m.tone === "gold" ? "var(--gold-50)" : "var(--emerald-50)", color: m.tone === "gold" ? "var(--gold-600)" : "var(--emerald-600)" }}>
                    <Icon name={m.icon} size={24} />
                  </span>
                  <h3 style={{ fontSize: 21, margin: "0 0 10px", color: "var(--ink-900)" }}>{s.title}</h3>
                  <p style={{ fontSize: 14.5, lineHeight: 1.55, color: "var(--text-muted)", margin: "0 0 20px", flex: 1 }}>{s.body}</p>
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
                    <Badge tone="neutral" variant="outline">{s.tag}</Badge>
                    <span style={{ color: "var(--gold-600)", display: "inline-flex" }}><Icon name="arrow-up-right" size={20} flipRtl /></span>
                  </div>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
}
