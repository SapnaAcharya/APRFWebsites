import SocialResearchJourney from "./SocialResearchJourney";

/*
 * Our Research Approach: the page's illustrative five-stage research journey,
 * drawn as one connected path (SocialResearchJourney.tsx; data
 * socialResearchStages.ts). Replaces the earlier click-through stepper, so
 * every stage is visible without interaction. The closing note is kept as a
 * small caption: the stages are one way to think about policy research, not
 * a fixed method. Keeps the #social-research-approach anchor.
 * Styles: .sj-* in src/app/policy-research/social/social-story.css.
 */
export default function SocialPolicyApproach() {
  return (
    <section className="sj-section section" id="social-research-approach">
      <div className="container">
        <div className="sj-heading">
          <span className="section-label">OUR RESEARCH APPROACH</span>
          <h2 className="section-heading">
            From Social Challenges to
            <span className="green-text"> Informed Policy Perspectives.</span>
          </h2>
          <p className="section-description">
            Explore an illustrative journey showing how social development challenges can be examined
            through evidence, policy analysis and stakeholder engagement.
          </p>
        </div>

        <SocialResearchJourney />

        <p className="sj-note">
          The stages shown offer one way to think about policy research; the methods used depend on the
          research question and available evidence.
        </p>
      </div>
    </section>
  );
}
