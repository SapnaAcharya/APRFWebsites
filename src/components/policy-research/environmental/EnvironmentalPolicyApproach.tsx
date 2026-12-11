import EnvironmentalResearchJourney from "./EnvironmentalResearchJourney";

/*
 * Our Research Journey: the page's illustrative five-stage research journey,
 * drawn as one connected path (EnvironmentalResearchJourney.tsx; data
 * environmentalResearchStages.ts). Replaces the earlier click-through
 * stepper, so every stage is visible without interaction. The closing note
 * is kept as a small caption: the stages are one way to think about policy
 * research, not a fixed method. Keeps the #environmental-approach anchor.
 * Styles: .ej-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalPolicyApproach() {
  return (
    <section className="ej-section section" id="environmental-approach">
      <div className="container">
        <div className="ej-heading">
          <span className="section-label">OUR RESEARCH JOURNEY</span>
          <h2 className="section-heading">
            From Environmental Challenges
            <span className="green-text"> to Informed Policy Perspectives.</span>
          </h2>
          <p className="section-description">
            Explore an illustrative journey showing how environmental challenges can be examined through
            evidence, policy analysis, and informed perspectives.
          </p>
        </div>

        <EnvironmentalResearchJourney />

        <p className="ej-note">
          The stages shown offer one way to think about policy research; the methods used depend on the
          research question and available evidence.
        </p>
      </div>
    </section>
  );
}
