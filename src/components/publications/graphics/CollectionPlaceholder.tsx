import Link from "next/link";
import { ArrowRight } from "lucide-react";
import TypeCover from "./TypeCover";
import type { CoverShape } from "./publicationTypes";
import type { ReactNode } from "react";

/*
 * Drawn "coming soon" state for a collection with no verified records: three
 * empty outlines of the publication type on a shelf, one per research
 * domain colour. It shows no titles, dates, counts or covers, so it makes no
 * claim about publications that do not exist yet.
 * Styles: .colph-* in src/styles/pages/publications/graphics.css.
 */

const tones = ["economic", "social", "environmental"] as const;

export default function CollectionPlaceholder({
  shape,
  label,
  title,
  text,
  contactLabel = "Get in Touch",
  link = true,
  contactHref = "/contact",
  children,
}: {
  shape: CoverShape;
  label: string;
  title: string;
  text: string;
  contactLabel?: string;
  /** show the contact link (default true) */
  link?: boolean;
  /** where the contact link goes (default /contact) */
  contactHref?: string;
  /** extra content under the text (e.g. a short list of what the page will hold) */
  children?: ReactNode;
}) {
  return (
    <div className="colph">
      <div className="colph-shelf" aria-hidden="true">
        {tones.map((tone) => (
          <div key={tone} className={`colph-slot tone-${tone}`}>
            <TypeCover shape={shape} className="colph-art" />
            <i />
          </div>
        ))}
      </div>

      <span className="colph-label">{label}</span>
      <h3>{title}</h3>
      <p>{text}</p>

      {children}

      {link && (
        <Link href={contactHref} className="colph-link">
          {contactLabel}
          <ArrowRight size={17} />
        </Link>
      )}
    </div>
  );
}
