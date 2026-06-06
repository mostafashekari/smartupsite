import React from "react";
import { Icon } from "../components/Icon.jsx";
import { useT } from "../i18n.jsx";

const STEP_ICONS = ["clipboard-check", "file-pen", "send", "plane"];

export function ProcessSteps() {
  const { t } = useT();
  const steps = t("process.items");
  return (
    <section style={{ background: "var(--paper-2)", padding: "var(--section-y) 0" }}>
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap", gap: 16, marginBottom: 48 }}>
          <div style={{ maxWidth: 560 }}>
            <span className="su-eyebrow" style={{ marginBottom: 16 }}>◆ {t("process.eyebrow")}</span>
            <h2 style={{ fontSize: "var(--text-h2)", margin: 0, color: "var(--ink-900)" }}>
              {t("process.h2")}
            </h2>
          </div>
          <p style={{ margin: 0, fontSize: 14.5, color: "var(--text-muted)", maxWidth: 320 }}>
            {t("process.note")}
          </p>
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 0, borderTop: "1px solid var(--border-default)" }}>
          {steps.map((s, i) => (
            <div key={s.n} style={{ padding: "28px 0 28px", paddingInlineEnd: i < steps.length - 1 ? 24 : 0, paddingInlineStart: i ? 24 : 0, borderInlineEnd: i < steps.length - 1 ? "1px solid var(--border-subtle)" : "none" }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 20 }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 13, color: "var(--gold-600)", fontWeight: 500 }}>{s.n}</span>
                <span style={{ flex: 1, height: 1, background: "var(--border-default)" }} />
                <span style={{ color: "var(--ink-700)", display: "inline-flex" }}><Icon name={STEP_ICONS[i]} size={22} flipRtl /></span>
              </div>
              <h3 style={{ fontSize: 19, margin: "0 0 8px", color: "var(--ink-900)" }}>{s.title}</h3>
              <p style={{ fontSize: 14, lineHeight: 1.55, color: "var(--text-muted)", margin: 0 }}>{s.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
