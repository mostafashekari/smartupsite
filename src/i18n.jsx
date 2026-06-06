import React from "react";

// SmartUp Visa — i18n layer. Persian (fa) is primary, English (en) secondary.

export const LangContext = React.createContext(null);

// Convert Western digits to Persian digits.
export const faDigits = (s) => String(s).replace(/[0-9]/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[+d]);

export const translations = {
  fa: {
    dir: "rtl",
    // Nav
    "nav.links": ["برنامه‌ها", "فرآیند کار", "کشورها", "درباره ما", "مقالات"],
    "nav.login": "ورود مشتریان",
    "nav.cta": "ارزیابی رایگان",
    "lang.switch": "زبان",

    // Hero
    "hero.eyebrow": "مهاجرت جهانی، مدیریت‌شده",
    "hero.h1.pre": "مسیری روشن‌تر برای ",
    "hero.h1.em": "زندگی و کارآفرینی",
    "hero.h1.post": " در خارج از کشور",
    "hero.lead":
      "ما بنیان‌گذاران و متخصصان ماهر را گام‌به‌گام همراهی می‌کنیم — از بررسی شرایط و ثبت درخواست تا جابه‌جایی و ورود به بازار در کانادا و اروپا.",
    "hero.cta.primary": "ارزیابی رایگان خود را آغاز کنید",
    "hero.cta.secondary": "فرآیند کار",
    "hero.avatars.bold": "بیش از ۱٬۲۰۰ بنیان‌گذار",
    "hero.avatars.rest1": "در ۴ کشور",
    "hero.avatars.rest2": "از سال ۲۰۱۴",
    "hero.case.label": "نمونه پرونده",
    "hero.case.badge": "تأییدشده",
    "hero.case.title": "مجوز استارتاپ فنلاند",
    "hero.case.sub": "بنیان‌گذار فین‌تک · هلسینکی · مهاجرت با خانواده",
    "hero.case.stat1.v": "۱۱ هفته",
    "hero.case.stat1.l": "تا نخستین تصمیم",
    "hero.case.stat2.v": "۱۰۰٪",
    "hero.case.stat2.l": "مدارک پذیرفته‌شده",
    "hero.chip.v": "۹۸٪ تأیید",
    "hero.chip.l": "در همه برنامه‌ها",

    // ProofBand
    "proof.quote":
      "«اسمارت‌آپ همه‌چیز را مدیریت کرد — طرح کسب‌وکار، مرکز رشد و کارهای اداری. ما با خانواده‌مان و شرکتی آماده‌ی فعالیت وارد هلسینکی شدیم.»",
    "proof.name": "ماریا ک.",
    "proof.avatar": "م",
    "proof.role": "بنیان‌گذار فین‌تک · مجوز استارتاپ فنلاند",
    "proof.stats": [
      { v: "۹۸٪", l: "نرخ تأیید درخواست‌ها", s: "۲۰۱۹–۲۰۲۵" },
      { v: "۱٬۲۰۰+", l: "بنیان‌گذار و خانواده‌ی مستقرشده" },
      { v: "۴", l: "کشور تحت پوشش" },
      { v: "۱۱ سال", l: "تجربه در حوزه‌ی مهاجرت" },
    ],

    // Services
    "services.eyebrow": "برنامه‌ها",
    "services.h2": "یک تیم برای تمام مراحل مسیر",
    "services.lead":
      "مسیری را انتخاب کنید که با هدف شما هم‌خوان است. ما هم بخش مهاجرت و هم بخش کسب‌وکار را بر عهده می‌گیریم تا شما روی گام بعدی تمرکز کنید.",
    "services.items": [
      { title: "ویزای استارتاپ", body: "برای بنیان‌گذارانی که شرکت‌های مقیاس‌پذیر می‌سازند. بررسی شرایط، پشتیبانی مرکز رشد، طرح کسب‌وکار و درخواست اقامت دائم.", tag: "کانادا · اروپا" },
      { title: "ویزای استعداد جهانی", body: "اقامت سریع برای متخصصان بسیار ماهر در حوزه‌ی فناوری، علم و هنر.", tag: "فرانسه · هلند" },
      { title: "فریلنسر و مخترع", body: "مسیرهای خوداشتغالی و مخترعان برای متخصصان مستقل و آفرینندگان.", tag: "فنلاند · فرانسه" },
      { title: "ثبت اختراع", body: "ثبت مالکیت فکری و اختراع بین‌المللی برای حفاظت و بهره‌برداری از اختراع شما.", tag: "بین‌المللی" },
    ],

    // Process
    "process.eyebrow": "فرآیند کار",
    "process.h2": "فرآیندی راهبری‌شده در چهار مرحله",
    "process.note": "همکاری مبتنی بر نقاط عطف — خروجی‌های روشن در هر مرحله، بدون غافلگیری.",
    "process.items": [
      { n: "۰۱", title: "ارزیابی رایگان", body: "بررسی شرایط در ۳۰ دقیقه. پروفایل شما را با برنامه‌هایی که بیشترین شانس موفقیت را دارند تطبیق می‌دهیم." },
      { n: "۰۲", title: "راهبرد و برنامه", body: "درخواست، طرح کسب‌وکار و مجموعه مدارک شما را مطابق استاندارد هر کشور آماده می‌کنیم." },
      { n: "۰۳", title: "ثبت و پشتیبانی", body: "درخواست را ثبت می‌کنیم، با مراجع و مراکز رشد در ارتباطیم و در هر مرحله شما را در جریان می‌گذاریم." },
      { n: "۰۴", title: "ورود و استقرار", body: "جابه‌جایی، امور بانکی، ورود به بازار و استقرار خانواده پس از تأیید مجوز شما." },
    ],

    // Eligibility
    "elig.eyebrow": "بررسی ۲ دقیقه‌ای",
    "elig.h2": "ببینید کدام برنامه‌ها مناسب شما هستند",
    "elig.lead": "به دو پرسش کوتاه پاسخ دهید تا بی‌درنگ و بدون تعهد، بهترین مسیرهای خود را ببینید.",
    "elig.countryLabel": "می‌خواهید به کجا بروید؟",
    "elig.countryPlaceholder": "یک کشور را انتخاب کنید",
    "elig.profileLabel": "کدام گزینه شما را بهتر توصیف می‌کند؟",
    "elig.profilePlaceholder": "یک نمایه را انتخاب کنید",
    "elig.checkbox": "آماده‌ام طی ۱۲ ماه آینده جابه‌جا شوم",
    "elig.button": "بررسی شرایط من",
    "elig.countries": { Canada: "کانادا", France: "فرانسه", Finland: "فنلاند", Netherlands: "هلند" },
    "elig.profiles": { Founder: "بنیان‌گذار", "Skilled professional": "متخصص ماهر", Freelancer: "فریلنسر", Inventor: "مخترع" },
    "elig.programs": {
      Founder: "ویزای استارتاپ",
      "Skilled professional": "ویزای استعداد جهانی",
      Freelancer: "مسیر فریلنسر و مخترع",
      Inventor: "ثبت اختراع + ویزای مخترع",
    },
    "elig.result.strong": (c) => `تطابق قوی در ${c}`,
    "elig.result.likely": (c) => `تطابق محتمل در ${c}`,
    "elig.result.msg": (p, ready) =>
      `بر اساس نمایه‌ی شما، ${p} بهترین مسیر به نظر می‌رسد.` +
      (ready ? " بیایید زمان ارزیابی شما را تعیین کنیم." : " آمادگی برای جابه‌جایی، پرونده‌ی شما را قوی‌تر می‌کند."),
    "elig.result.warnTitle": "کمی جزئیات بیشتر",
    "elig.result.warnMsg": "برای دیدن برنامه‌های متناسب، یک کشور و نمایه‌ی خود را انتخاب کنید.",

    // Footer
    "footer.ctaTitle": "آماده‌ی شروع هستید؟",
    "footer.ctaLead": "یک ارزیابی رایگان رزرو کنید تا سریع‌ترین و امن‌ترین مسیر شما به خارج از کشور را ترسیم کنیم.",
    "footer.ctaBtn": "رزرو مشاوره",
    "footer.blurb": "مشاوره‌ی مهاجرت برای بنیان‌گذاران و متخصصان ماهر. از درخواست تا ورود، با دقت مدیریت‌شده.",
    "footer.cols": [
      { h: "برنامه‌ها", items: ["ویزای استارتاپ", "ویزای استعداد جهانی", "فریلنسر و مخترع", "ثبت اختراع"] },
      { h: "کشورها", items: ["کانادا", "فرانسه", "فنلاند", "هلند"] },
      { h: "شرکت", items: ["درباره ما", "فرآیند ما", "مقالات", "تماس"] },
    ],
    "footer.copyright": "© ۲۰۲۶ اسمارت‌آپ ویزا · مهاجرت جهانی",
    "footer.legal": ["حریم خصوصی", "قوانین", "سامانه RCIC"],
  },

  en: {
    dir: "ltr",
    "nav.links": ["Programs", "How it works", "Countries", "About", "Insights"],
    "nav.login": "Client login",
    "nav.cta": "Free assessment",
    "lang.switch": "Language",

    "hero.eyebrow": "Global mobility, handled",
    "hero.h1.pre": "A clearer path to ",
    "hero.h1.em": "living and building",
    "hero.h1.post": " abroad.",
    "hero.lead":
      "We guide founders and skilled professionals end-to-end — from eligibility and application to relocation and market entry across Canada and Europe.",
    "hero.cta.primary": "Start your free assessment",
    "hero.cta.secondary": "How it works",
    "hero.avatars.bold": "1,200+ founders",
    "hero.avatars.rest1": "placed across 4 countries",
    "hero.avatars.rest2": "since 2014",
    "hero.case.label": "Case snapshot",
    "hero.case.badge": "Approved",
    "hero.case.title": "Finnish Startup Permit",
    "hero.case.sub": "Fintech founder · Helsinki · relocated with family",
    "hero.case.stat1.v": "11wk",
    "hero.case.stat1.l": "to first decision",
    "hero.case.stat2.v": "100%",
    "hero.case.stat2.l": "docs accepted",
    "hero.chip.v": "98% approval",
    "hero.chip.l": "across all programs",

    "proof.quote":
      "“SmartUp handled everything — the plan, the incubator, the paperwork. We landed in Helsinki with our family and a company ready to run.”",
    "proof.name": "Maria K.",
    "proof.avatar": "M",
    "proof.role": "Fintech founder · Finnish Startup Permit",
    "proof.stats": [
      { v: "98%", l: "application approval rate", s: "2019–2025" },
      { v: "1,200+", l: "founders & families placed" },
      { v: "4", l: "countries supported" },
      { v: "11yrs", l: "of immigration practice" },
    ],

    "services.eyebrow": "Programs",
    "services.h2": "One team for every step of the journey",
    "services.lead":
      "Choose the pathway that fits your ambition. We handle the immigration side and the business side, so you can focus on what's next.",
    "services.items": [
      { title: "Start-up Visa", body: "For founders building scalable companies. Eligibility, incubator support, business plan, and PR filing.", tag: "Canada · Europe" },
      { title: "Global Talent Visa", body: "Fast-track residency for highly skilled professionals in tech, science, and the arts.", tag: "France · NL" },
      { title: "Freelancer & Inventor", body: "Self-employment and inventor pathways for independent professionals and creators.", tag: "Finland · France" },
      { title: "Patent Registration", body: "International IP and patent registration to protect and capitalise on your invention.", tag: "Global" },
    ],

    "process.eyebrow": "How it works",
    "process.h2": "A guided, four-stage process",
    "process.note": "Milestone-based engagement — clear deliverables at every stage, no surprises.",
    "process.items": [
      { n: "01", title: "Free assessment", body: "A 30-minute eligibility review. We map your profile to the programs most likely to succeed." },
      { n: "02", title: "Strategy & plan", body: "We build your application, business plan, and document set to each country's standard." },
      { n: "03", title: "File & support", body: "We file, liaise with authorities and incubators, and keep you updated at every milestone." },
      { n: "04", title: "Land & settle", body: "Relocation, banking, market entry, and family setup once your permit is approved." },
    ],

    "elig.eyebrow": "2-minute check",
    "elig.h2": "See which programs fit you",
    "elig.lead": "Answer two quick questions for an instant, no-obligation read on your best pathways.",
    "elig.countryLabel": "Where do you want to go?",
    "elig.countryPlaceholder": "Choose a country",
    "elig.profileLabel": "Which best describes you?",
    "elig.profilePlaceholder": "Choose a profile",
    "elig.checkbox": "I'm ready to relocate within 12 months",
    "elig.button": "Check my eligibility",
    "elig.countries": { Canada: "Canada", France: "France", Finland: "Finland", Netherlands: "Netherlands" },
    "elig.profiles": { Founder: "Founder", "Skilled professional": "Skilled professional", Freelancer: "Freelancer", Inventor: "Inventor" },
    "elig.programs": {
      Founder: "Start-up Visa",
      "Skilled professional": "Global Talent Visa",
      Freelancer: "Freelancer & Inventor pathway",
      Inventor: "Patent Registration + Inventor visa",
    },
    "elig.result.strong": (c) => `Strong match in ${c}`,
    "elig.result.likely": (c) => `Likely match in ${c}`,
    "elig.result.msg": (p, ready) =>
      `Based on your profile, the ${p} looks like your best route.` +
      (ready ? " Let's book your assessment." : " Readiness to relocate strengthens your case."),
    "elig.result.warnTitle": "A little more detail",
    "elig.result.warnMsg": "Select a country and your profile to see matching programs.",

    "footer.ctaTitle": "Ready to begin?",
    "footer.ctaLead": "Book a free assessment and we'll map your fastest, safest route abroad.",
    "footer.ctaBtn": "Book a consultation",
    "footer.blurb": "Immigration consultancy for founders and skilled professionals. Application to arrival, handled with care.",
    "footer.cols": [
      { h: "Programs", items: ["Start-up Visa", "Global Talent Visa", "Freelancer & Inventor", "Patent Registration"] },
      { h: "Countries", items: ["Canada", "France", "Finland", "Netherlands"] },
      { h: "Company", items: ["About us", "Our process", "Insights", "Contact"] },
    ],
    "footer.copyright": "© 2026 SmartUp Visa · Global Mobility",
    "footer.legal": ["Privacy", "Terms", "RCIC Registry"],
  },
};

// Stable internal keys (never translated — used as <option> values & logic keys)
export const COUNTRY_KEYS = ["Canada", "France", "Finland", "Netherlands"];
export const PROFILE_KEYS = ["Founder", "Skilled professional", "Freelancer", "Inventor"];

export function useT() {
  return React.useContext(LangContext);
}
