import PerspectiveStory from "./PerspectiveStory";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import { defaultInfluence, shownItems, type InfluenceStructure } from "@/lib/influence-graphic";
import { DEFAULT_FORCE_STRUCTURE, shownForces, type ForceStructure } from "@/lib/forces-graphic";

/*
 * "Our Research Perspective": the section heading, then the three-step
 * graphic story (influence flow, forces hub, pointer to the focus areas),
 * which builds as the visitor scrolls. See PerspectiveStory.tsx.
 * Styles: .economic-overview* in globals.css, .pv-* in
 * src/app/policy-research/economic/economic-story.css.
 * influence: the order, shown items, descriptions and pictures of step 1
 * (Admin → Policy Research → Economic Policy graphical content); the
 * defaults when nothing is saved.
 * forces: the same for the step 2 nodes (src/lib/forces-graphic.ts).
 */
export default function EconomicPolicyOverview({
  text,
  influence = defaultInfluence("economic"),
  forces = DEFAULT_FORCE_STRUCTURE,
}: {
  text: PolicyResearchText["economic"]["overview"];
  influence?: InfluenceStructure;
  forces?: ForceStructure;
}) {
  const items = shownItems<"economic">(influence, text.influenceItems);
  const nodes = shownForces(forces, text.forceItems);

  return (
    <section className="economic-overview section" id="economic-overview">
      <div className="container">
        <div className="economic-overview-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
        </div>

        <PerspectiveStory text={text} items={items} forces={nodes} />
      </div>
    </section>
  );
}
