import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { InsightsScene, PerspectivesScene, DecisionsScene } from "@/components/publications/policy-briefs/PolicyBriefScenes";
import PagePhoto, { type PageImage } from "@/components/publications/graphics/PageImage";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * Research into action, laid out like About Policy Briefs: a heading beside
 * its text, then three cards, each a drawn scene (or a photo chosen in
 * Admin → Publications → Images inside the pages) above its title and text.
 * The cards are the existing three "connection" steps; the domain links sit
 * under the middle card. Everything is visible at once, with no numbering.
 * Styles: the .policy-briefs-intro and .pb-* rules in
 * src/styles/pages/publications/policy-briefs.css.
 */

/* One drawing per card, in order */
const SCENES = [InsightsScene, PerspectivesScene, DecisionsScene];

const domains = [
  { name: "Economic", href: "/policy-research/economic", tone: "economic" },
  { name: "Social", href: "/policy-research/social", tone: "social" },
  { name: "Environmental", href: "/policy-research/environmental", tone: "environmental" },
];

export default function PolicyRecommendationsIntro({
  text,
  images = [],
}: {
  text: PublicationsText["policyRecommendations"]["intro"];
  /** photos chosen in the admin, one per card in order; null keeps the drawing */
  images?: (PageImage | null)[];
}) {
  return (
    <section className="policy-briefs-intro section">
      <div className="container">
        <div className="policy-briefs-intro-heading">
          <div>
            <span className="section-label">{text.label}</span>
            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <div>
            <p className="section-description">{text.lead}</p>
            {text.paragraphs.map((paragraph, i) => (
              <p className="section-description" key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="pb-scenes fam-policy">
          {text.steps.map((card, i) => {
            const Scene = SCENES[i % SCENES.length];
            return (
              <article className="pb-scene-card" key={i}>
                <div className={`pb-scene-art${images[i] ? " has-photo" : ""}`}>
                  {images[i] ? <PagePhoto image={images[i]} className="pb-scene-photo" sizes="(max-width: 900px) 100vw, 360px" /> : <Scene />}
                </div>
                <h3>{card.title}</h3>
                <p>{card.description}</p>
                {/* the domain links sit under the middle card */}
                {i === 1 && (
                  <ul className="pb-scene-links">
                    {domains.map(({ name, href, tone }) => (
                      <li key={name}>
                        <Link href={href} className={`tone-${tone}`}>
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
      </div>
    </section>
  );
}
