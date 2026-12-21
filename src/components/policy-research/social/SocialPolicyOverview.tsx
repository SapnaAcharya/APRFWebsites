import SocialPerspective from "./SocialPerspective";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { PolicyArea } from "../areaRegistry";
import { defaultInfluence, shownItems, type InfluenceStructure } from "@/lib/influence-graphic";

/*
 * "Understanding Social Development": the section heading, then the
 * three-step graphic story (influence flow, people hub, link to the
 * research areas), which builds as the visitor scrolls. See
 * SocialPerspective.tsx. Styles: .sp-* in
 * src/app/policy-research/social/social-story.css.
 * influence: the order, shown items, descriptions and pictures of step 1
 * (Admin → Policy Research → Social Policy graphical content); the
 * original graphic when omitted.
 */
export default function SocialPolicyOverview({
  text,
  areas,
  influence = defaultInfluence("social"),
}: {
  text: PolicyResearchText["social"]["overview"];
  areas: PolicyArea[];
  influence?: InfluenceStructure;
}) {
  const items = shownItems<"social">(influence, text.influenceItems);
  return (
    <section className="social-overview section" id="social-overview">
      <div className="container">
        <div className="sp-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
        </div>

        <SocialPerspective text={text} areas={areas} items={items} />
      </div>
    </section>
  );
}
