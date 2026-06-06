import React from "react";
import { LangContext, translations } from "./i18n.jsx";
import { Nav } from "./sections/Nav.jsx";
import { Hero } from "./sections/Hero.jsx";
import { ProofBand } from "./sections/ProofBand.jsx";
import { ServicesGrid } from "./sections/ServicesGrid.jsx";
import { ProcessSteps } from "./sections/ProcessSteps.jsx";
import { EligibilityWidget } from "./sections/EligibilityWidget.jsx";
import { Footer } from "./sections/Footer.jsx";

export default function App() {
  const [lang, setLangState] = React.useState(() => localStorage.getItem("su-lang") || "fa");

  const setLang = React.useCallback((l) => {
    setLangState(l);
    localStorage.setItem("su-lang", l);
  }, []);

  // Apply dir + lang to <html> whenever language changes
  React.useEffect(() => {
    const dir = translations[lang].dir;
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
  }, [lang]);

  // t(key): returns translated string (or fn/array/object) for current language
  const t = React.useCallback((key) => translations[lang][key], [lang]);

  const ctx = React.useMemo(() => ({ lang, setLang, t, dir: translations[lang].dir }), [lang, setLang, t]);

  return (
    <LangContext.Provider value={ctx}>
      <Nav />
      <Hero />
      <ProofBand />
      <ServicesGrid />
      <ProcessSteps />
      <EligibilityWidget />
      <Footer />
    </LangContext.Provider>
  );
}
