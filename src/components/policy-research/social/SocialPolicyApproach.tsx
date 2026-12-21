import SocialResearchJourney from "./SocialResearchJourney";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { ResearchJourneyVisual } from "@/lib/content/research-visual-settings";

/*
 * Our Research Approach: the page's illustrative five-stage research journey,
 * drawn as one connected path (SocialResearchJourney.tsx; data
 * socialResearchStages.ts). Replaces the earlier click-through stepper, so
 * every stage is visible without interaction. The closing note is kept as a
 * small caption: the stages are one way to think about policy research, not
 * a fixed method. Keeps the #social-research-approach anchor.
 * Styles: .sj-* in src/app/policy-research/social/social-story.css.
 */
export default function SocialPolicyApproach({ text, visuals }: { text: PolicyResearchText["social"]["approach"]; visuals: ResearchJourneyVisual }) {
  return (
    <section className="sj-section section" id="social-research-approach">
      <div className="container">
        <div className="sj-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
          <p className="section-description">{text.description}</p>
        </div>

        <SocialResearchJourney text={text} visuals={visuals} />

        <p className="sj-note">{text.note}</p>
      </div>
    </section>
  );
}
