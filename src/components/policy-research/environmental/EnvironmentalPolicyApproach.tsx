import EnvironmentalResearchJourney from "./EnvironmentalResearchJourney";
import { withGreen } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { ResearchJourneyVisual } from "@/lib/content/research-visual-settings";

/*
 * Our Research Journey: the page's illustrative five-stage research journey,
 * drawn as one connected path (EnvironmentalResearchJourney.tsx; data
 * environmentalResearchStages.ts). Replaces the earlier click-through
 * stepper, so every stage is visible without interaction. The closing note
 * is kept as a small caption: the stages are one way to think about policy
 * research, not a fixed method. Keeps the #environmental-approach anchor.
 * Styles: .ej-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalPolicyApproach({ text, visuals }: { text: PolicyResearchText["environmental"]["approach"]; visuals: ResearchJourneyVisual }) {
  return (
    <section className="ej-section section" id="environmental-approach">
      <div className="container">
        <div className="ej-heading">
          <span className="section-label">{text.label}</span>
          <h2 className="section-heading">{withGreen(text.heading)}</h2>
          <p className="section-description">{text.description}</p>
        </div>

        <EnvironmentalResearchJourney text={text} visuals={visuals} />

        <p className="ej-note">{text.note}</p>
      </div>
    </section>
  );
}
