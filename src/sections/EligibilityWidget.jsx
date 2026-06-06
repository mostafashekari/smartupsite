import React from "react";
import { Select } from "../components/Select.jsx";
import { Checkbox } from "../components/Checkbox.jsx";
import { Button } from "../components/Button.jsx";
import { Callout } from "../components/Callout.jsx";
import { Badge } from "../components/Badge.jsx";
import { Icon } from "../components/Icon.jsx";
import { useT, COUNTRY_KEYS, PROFILE_KEYS } from "../i18n.jsx";

export function EligibilityWidget() {
  const { t } = useT();
  const [country, setCountry] = React.useState("");
  const [profile, setProfile] = React.useState("");
  const [ready, setReady] = React.useState(false);
  const [result, setResult] = React.useState(null);

  const countryMap = t("elig.countries");
  const profileMap = t("elig.profiles");
  const programMap = t("elig.programs");

  const check = () => {
    if (!country || !profile) {
      setResult({ tone: "warning", title: t("elig.result.warnTitle"), msg: t("elig.result.warnMsg") });
      return;
    }
    const countryLabel = countryMap[country];
    setResult({
      tone: ready ? "success" : "info",
      title: ready ? t("elig.result.strong")(countryLabel) : t("elig.result.likely")(countryLabel),
      msg: t("elig.result.msg")(programMap[profile], ready),
    });
  };

  // Re-evaluate the result text when language changes
  React.useEffect(() => {
    if (result) check();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [countryMap]);

  return (
    <section style={{ background: "var(--ink-900)", padding: "var(--section-y) 0", position: "relative", overflow: "hidden" }}>
      <div style={{ position: "absolute", inset: 0, background: "radial-gradient(circle at 15% 100%, rgba(31,110,85,0.22), transparent 45%), radial-gradient(circle at 90% 0%, rgba(201,161,74,0.14), transparent 45%)" }} />
      <div style={{ maxWidth: "var(--container)", margin: "0 auto", padding: "0 var(--gutter)", position: "relative", display: "grid", gridTemplateColumns: "1fr 1fr", gap: "clamp(2rem,1rem+4vw,5rem)", alignItems: "center" }} className="su-hero-grid">
        <div>
          <span className="su-eyebrow" style={{ marginBottom: 18, color: "var(--gold-400)" }}>◆ {t("elig.eyebrow")}</span>
          <h2 style={{ fontSize: "var(--text-h2)", color: "var(--text-on-dark)", margin: "0 0 16px" }}>
            {t("elig.h2")}
          </h2>
          <p style={{ fontSize: "var(--text-lead)", color: "var(--text-on-dark-muted)", lineHeight: 1.55, margin: "0 0 26px", maxWidth: 440 }}>
            {t("elig.lead")}
          </p>
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
            {COUNTRY_KEYS.map((c) => (
              <Badge key={c} tone="neutral" variant="outline" style={{ background: "rgba(255,255,255,0.04)", color: "var(--text-on-dark-muted)", borderColor: "var(--border-onDark)" }}>{countryMap[c]}</Badge>
            ))}
          </div>
        </div>
        <div style={{ background: "var(--white)", borderRadius: "var(--radius-xl)", padding: 30, boxShadow: "var(--shadow-xl)" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
            <Select label={t("elig.countryLabel")} placeholder={t("elig.countryPlaceholder")} value={country} onChange={(e) => setCountry(e.target.value)} options={COUNTRY_KEYS.map((c) => ({ value: c, label: countryMap[c] }))} />
            <Select label={t("elig.profileLabel")} placeholder={t("elig.profilePlaceholder")} value={profile} onChange={(e) => setProfile(e.target.value)} options={PROFILE_KEYS.map((p) => ({ value: p, label: profileMap[p] }))} />
            <Checkbox label={t("elig.checkbox")} checked={ready} onChange={(e) => setReady(e.target.checked)} />
            <Button variant="gold" size="lg" fullWidth onClick={check} iconRight={<Icon name="sparkles" size={18} />}>
              {t("elig.button")}
            </Button>
            {result && (
              <Callout tone={result.tone} title={result.title} icon={<Icon name={result.tone === "success" ? "check-circle" : result.tone === "warning" ? "alert-circle" : "info"} size={18} />}>
                {result.msg}
              </Callout>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
