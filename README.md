# SmartUp Visa — Marketing Website

A Persian-first (RTL), English-secondary marketing site for **SmartUp Visa**, an
immigration consultancy specializing in startup visas, global talent visas,
freelancer & inventor visas, and international patent registration across Canada
and Europe.

This is a real, buildable React + Vite implementation of the **SmartUp Visa
Design System** marketing landing page (handed off from Claude Design).

## Stack

- **React 18** + **Vite** (fast dev server, production build)
- **lucide-react** for icons (Lucide outline set, ~1.8 stroke)
- Design-system **CSS tokens** under `src/styles/` (Ink / Gold / Emerald palette,
  Spectral / Hanken Grotesk / IBM Plex Mono type, Vazirmatn for Persian)

## Internationalization

- **Persian (fa) is the default language**, rendered RTL with the **Vazirmatn**
  webfont. **English (en)** is available as a secondary LTR option.
- A **FA / EN switcher** lives in the header; the choice persists in
  `localStorage` and sets `lang` + `dir` on `<html>`.
- Directional icons (arrows) mirror in RTL via the `.su-flip-rtl` helper, and
  Persian digits are used throughout the FA copy.

## Getting started

```bash
npm install
npm run dev      # start the dev server
npm run build    # production build → dist/
npm run preview  # preview the production build
```

## Structure

```
index.html              # app shell (defaults to lang="fa" dir="rtl")
src/
  main.jsx              # entry point
  App.jsx              # language provider + page composition
  i18n.jsx             # FA/EN translations + useT() hook
  styles/              # design-system tokens + global/RTL rules
  components/          # design-system primitives (Button, Card, Badge, …)
  sections/            # page sections (Nav, Hero, ProofBand, …)
public/assets/         # SmartUp Visa logos
```

## Notes / caveats (from the design handoff)

- Fonts load from the Google Fonts CDN. For self-hosted/offline fonts, drop
  `.woff2` files into `src/styles/` and replace the `@import` in `fonts.css`
  with `@font-face` rules.
- The brand (logo, colors, type) was designed from scratch to the brief
  "trustworthy + premium, warm + human, editorial" — not extracted from the
  live site. Share the real brand kit to align exactly.
- Icons are Lucide (a substitute set). Swap if the brand uses a specific set.
- The eligibility checker is a front-end interaction only; it is not wired to a
  backend.
