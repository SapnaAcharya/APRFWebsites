import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InsightsScene, PerspectivesScene, DecisionsScene } from "@/components/publications/policy-briefs/PolicyBriefScenes";
import PagePhoto, { type PageImage } from "./PageImage";
import { withGreen } from "@/lib/content/accent";

/*
 * The "About" part of a publication page, laid out like About Policy Briefs:
 * a heading beside its text, then three cards, each a drawn scene (or a photo
 * chosen in Admin → Publications → Images inside the pages) above its title
 * and text. The domain links sit under the middle card, and an optional note
 * closes the section. Everything is visible at once, with no numbering.
 * Styles: the .policy-briefs-intro and .pb-* rules in
 * src/styles/pages/publications/policy-briefs.css.
 */

/* One drawing per card, in order */
const SCENES = [InsightsScene, PerspectivesScene, DecisionsScene];

const DEFAULT_LINKS = [
  { name: "Economic", href: "/policy-research/economic" },
  { name: "Social", href: "/policy-research/social" },
  { name: "Environmental", href: "/policy-research/environmental" },
];

/** Domain links get their research-domain colour; any other name is neutral. */
const toneOf = (name: string) => (["economic", "social", "environmental"].includes(name.toLowerCase()) ? `tone-${name.toLowerCase()}` : "");

export default function AboutCards({
  id,
  label,
  heading,
  description,
  cards,
  note,
  family,
  images = [],
  links = DEFAULT_LINKS,
}: {
  /** anchor id the page's banner button can scroll to */
  id?: string;
  label: string;
  heading: string;
  description: string;
  cards: { title: string; description: string }[];
  note?: string;
  /** colour family class: fam-research, fam-policy, fam-perspectives or fam-updates */
  family: string;
  /** photos chosen in the admin, one per card in order; null keeps the drawing */
  images?: (PageImage | null)[];
  /** links under the middle card (name and destination); empty hides the list */
  links?: { name: string; href: string }[];
}) {
  return (
    <section className="policy-briefs-intro section" id={id}>
      <div className="container">
        <div className="policy-briefs-intro-heading">
          <div>
            <span className="section-label">{label}</span>
            <h2 className="section-heading">{withGreen(heading)}</h2>
          </div>

          <p className="section-description">{description}</p>
        </div>

        <div className={`pb-scenes ${family}`}>
          {cards.map((card, i) => {
            const Scene = SCENES[i % SCENES.length];
            return (
              <article className="pb-scene-card" key={i}>
                <div className={`pb-scene-art${images[i] ? " has-photo" : ""}`}>
                  {images[i] ? <PagePhoto image={images[i]} className="pb-scene-photo" sizes="(max-width: 900px) 100vw, 360px" /> : <Scene />}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                {/* the domain links sit under the middle card */}
                {i === 1 && links.length > 0 && (
                  <ul className="pb-scene-links">
                    {links.map(({ name, href }) => (
                      <li key={name}>
                        <Link href={href} className={toneOf(name)}>
                          {name}
                          <ArrowUpRight size={13} aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </article>
            );
          })}
        </div>

        {note && <p className="ra-note">{note}</p>}
      </div>
    </section>
  );
}
