import type { ReactNode } from "react";

/**
 * The heading block at the top of a section: small label, title, intro.
 *
 *   <SectionHeading
 *     label="Our core pillars"
 *     title="Research for a"
 *     accent="better tomorrow."
 *     intro="Optional sentence under the title."
 *     align="center"
 *   />
 *
 * On a dark background, wrap the section in an element with the class
 * "ui-on-dark" and the colours switch automatically.
 * Styles: .ui-heading in src/app/design-system.css.
 */
export default function SectionHeading({
  label,
  title,
  accent,
  intro,
  align = "left",
  as: Tag = "h2",
  id,
}: {
  label?: string;
  title: ReactNode;
  /** Words after the title, shown in brand green. */
  accent?: string;
  intro?: ReactNode;
  align?: "left" | "center";
  as?: "h2" | "h3";
  id?: string;
}) {
  return (
    <div className={`ui-heading${align === "center" ? " is-center" : ""}`}>
      {label && <span className="ui-label">{label}</span>}
      <Tag id={id}>
        {title}
        {accent && <em> {accent}</em>}
      </Tag>
      {intro && <p>{intro}</p>}
    </div>
  );
}
