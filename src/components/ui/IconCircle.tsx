import type { ReactNode } from "react";

/**
 * An icon in a soft tinted circle. The tone sets the colour; the domain
 * tones use the research-domain colours so they mean the same everywhere.
 *
 *   <IconCircle tone="economic"><EconomicIcon /></IconCircle>
 *   <IconCircle size={72}><SomeIcon /></IconCircle>
 *
 * Decorative by default (hidden from screen readers); give a label when
 * the icon carries meaning on its own.
 * Styles: .ui-icon in src/app/design-system.css.
 */
export default function IconCircle({
  children,
  tone = "brand",
  size = 56,
  label,
}: {
  children: ReactNode;
  tone?: "brand" | "economic" | "social" | "environmental";
  size?: number;
  label?: string;
}) {
  return (
    <span
      className={`ui-icon${tone === "brand" ? "" : ` is-${tone}`}`}
      style={{ ["--size" as string]: `${size}px` }}
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
    >
      {children}
    </span>
  );
}
