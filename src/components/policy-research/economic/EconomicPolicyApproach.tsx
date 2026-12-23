import ResearchJourney from "./ResearchJourney";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { ResearchJourneyVisual } from "@/lib/content/research-visual-settings";

/*
 * Research in Action: the page's illustrative five-stage research journey,
 * drawn as one connected path (ResearchJourney.tsx; data researchStages.ts).
 * The note at the end is kept: the stages are one way to think about policy
 * research, not a fixed method.
 * Styles: .economic-approach / -heading in globals.css, .rj-* in
 * src/app/policy-research/economic/economic-story.css.
 */
export default function EconomicPolicyApproach({ text, identifyIllustration, visuals }: { text: PolicyResearchText["economic"]["approach"]; identifyIllustration?: string; visuals: ResearchJourneyVisual }) {
  return (
    <section className="economic-approach section" id="economic-approach">
      <div className="container">
        <div className="economic-approach-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{withGreen(text.heading)}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <ResearchJourney text={text} identifyIllustration={identifyIllustration} visuals={visuals} />

        <div className="economic-approach-note">
          <span>{text.noteLabel}</span>
          <p>{text.note}</p>
        </div>
      </div>
    </section>
  );
}
