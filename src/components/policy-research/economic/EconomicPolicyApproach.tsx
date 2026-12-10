import ResearchJourney from "./ResearchJourney";

/*
 * Research in Action: the page's illustrative five-stage research journey,
 * drawn as one connected path (ResearchJourney.tsx; data researchStages.ts).
 * The note at the end is kept: the stages are one way to think about policy
 * research, not a fixed method.
 * Styles: .economic-approach / -heading in globals.css, .rj-* in
 * src/app/policy-research/economic/economic-story.css.
 */
export default function EconomicPolicyApproach() {
  return (
    <section className="economic-approach section" id="economic-approach">
      <div className="container">
        <div className="economic-approach-heading">
          <span className="section-label">RESEARCH IN ACTION</span>

          <h2 className="section-heading">
            From Economic Questions to
            <span className="green-text"> Policy Insights</span>
          </h2>

          <p className="section-description">
            Explore an illustrative research journey showing how
            economic policy questions can be examined through
            evidence, analysis and informed policy perspectives.
          </p>
        </div>

        <ResearchJourney />

        <div className="economic-approach-note">
          <span>NOTE</span>
          <p>
            The stages shown offer one way to think about policy research;
            the methods used depend on the research question and available
            evidence.
          </p>
        </div>
      </div>
    </section>
  );
}
