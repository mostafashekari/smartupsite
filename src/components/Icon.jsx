import {
  ArrowRight,
  ArrowUpRight,
  Play,
  ShieldCheck,
  Rocket,
  Award,
  Laptop,
  Scroll,
  ClipboardCheck,
  FilePen,
  Send,
  Plane,
  Sparkles,
  CheckCircle,
  AlertCircle,
  Info,
  Quote,
  Linkedin,
  Twitter,
  Instagram,
  Youtube,
} from "lucide-react";

// SmartUp Visa — Lucide icon wrapper.
// flipRtl: directional icons (arrows) get .su-flip-rtl, mirrored by CSS under [dir="rtl"].
const ICONS = {
  "arrow-right": ArrowRight,
  "arrow-up-right": ArrowUpRight,
  play: Play,
  "shield-check": ShieldCheck,
  rocket: Rocket,
  award: Award,
  laptop: Laptop,
  scroll: Scroll,
  "clipboard-check": ClipboardCheck,
  "file-pen": FilePen,
  send: Send,
  plane: Plane,
  sparkles: Sparkles,
  "check-circle": CheckCircle,
  "alert-circle": AlertCircle,
  info: Info,
  quote: Quote,
  linkedin: Linkedin,
  twitter: Twitter,
  instagram: Instagram,
  youtube: Youtube,
};

export function Icon({ name, size = 20, strokeWidth = 1.8, color = "currentColor", flipRtl = false, style = {} }) {
  const Glyph = ICONS[name];
  if (!Glyph) return null;
  return (
    <span
      className={flipRtl ? "su-flip-rtl" : undefined}
      style={{ display: "inline-flex", alignItems: "center", color, ...style }}
    >
      <Glyph size={size} strokeWidth={strokeWidth} />
    </span>
  );
}
