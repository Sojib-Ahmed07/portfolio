// src/components/logo.jsx
import { generalIcons } from "@/lib/general-icons";

/** Brand colour, or null when it is too dark to see on the dark site (Next.js, GitHub...). */
export function brandTint(logo) {
  if (logo?.kind !== "brand") return null;
  const n = parseInt(logo.hex, 16);
  const [r, g, b] = [n >> 16, (n >> 8) & 255, n & 255];
  return 0.2126 * r + 0.7152 * g + 0.0722 * b < 58 ? null : `#${logo.hex}`;
}

export function Logo({ logo, className = "" }) {
  if (logo?.kind === "image") return <img src={logo.src} alt="" className={`logo ${className}`} />;
  if (logo?.kind === "brand")
    return (
      <svg viewBox={logo.viewBox || "0 0 24 24"} aria-hidden="true" className={`logo ${className}`} fill="currentColor">
        <path d={logo.path} />
      </svg>
    );
  const Icon = (generalIcons[logo?.name] ?? generalIcons.code).Icon;
  return <Icon aria-hidden="true" className={`logo ${className}`} strokeWidth={1.75} />;
}
