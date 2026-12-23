import ReadAlong from "@/components/motion/ReadAlong";
import EnvironmentalRoles from "./EnvironmentalRoles";
import EnvironmentalValley from "./EnvironmentalValley";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { PolicyArea } from "../areaRegistry";
import { defaultInfluence, shownItems, type InfluenceStructure } from "@/lib/influence-graphic";

/*
 * Understanding Environmental Sustainability, in three numbered steps (same
 * layout as the Social page's "Understanding Social Development"):
 *  1. What environmental policies do: the three roles from the first
 *     paragraph, drawn and merging into "a sustainable future"
 *     (EnvironmentalRoles.tsx).
 *  2. The interconnected areas: the research areas as windows on one
 *     valley (EnvironmentalValley.tsx), each linking to its area below.
 *  3. Link to the research areas section.
 * The section's two paragraphs stay, unchanged, as the captions of steps 1
 * and 2. Keeps the #environmental-overview anchor the hero's "Explore
 * Environmental Research" button scrolls to.
 * Styles: .es-* and .ev-* in src/app/policy-research/environmental/environmental-story.css.
 * influence: the order, shown roles, descriptions and pictures of step 1
 * (Admin → Policy Research → Environmental Policy graphical content); the
 * original graphic when omitted.
 */
export default function EnvironmentalPolicyOverview({
  text,
  areas,
  influence = defaultInfluence("environmental"),
}: {
  text: PolicyResearchText["environmental"]["overview"];
  areas: PolicyArea[];
  influence?: InfluenceStructure;
}) {
  const items = shownItems<"environmental">(influence, text.influenceItems);
  return (
    <section className="ev-section section" id="environmental-overview">
      <div className="container">
        <div className="ev-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
        </div>

        {/* 1. What environmental policies do */}
        <figure className="es-figure">
          <figcaption className="es-step">
            <span aria-hidden="true">1</span> {text.step1}
          </figcaption>
          <div className="es-card">
            <EnvironmentalRoles items={items} goalLead={text.goalLead} goal={text.goal} />
            <ReadAlong className="es-caption" text={text.intro} />
          </div>
        </figure>

        {/* 2. The research areas as windows on one valley */}
        <figure className="es-figure">
          <figcaption className="es-step">
            <span aria-hidden="true">2</span> {text.step2}
          </figcaption>
          <div className="es-card">
            <EnvironmentalValley areas={areas} />
            <ReadAlong className="es-caption" text={text.areasText} />
          </div>
        </figure>

        {/* 3. On to the research areas */}
        <a href="#environmental-research-areas" className="es-step es-step-link">
          <span aria-hidden="true">3</span> {text.step3}
        </a>
      </div>
    </section>
  );
}
