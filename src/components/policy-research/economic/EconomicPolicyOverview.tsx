import PerspectiveStory from "./PerspectiveStory";

/*
 * "Our Research Perspective": the section heading, then the three-step
 * graphic story (influence flow, forces hub, pointer to the focus areas),
 * which builds as the visitor scrolls. See PerspectiveStory.tsx.
 * Styles: .economic-overview* in globals.css, .pv-* in
 * src/app/policy-research/economic/economic-story.css.
 */
export default function EconomicPolicyOverview() {
  return (
    <section className="economic-overview section" id="economic-overview">
      <div className="container">
        <div className="economic-overview-heading">
          <span className="section-label">OUR RESEARCH PERSPECTIVE</span>
          <h2 className="section-heading">
            Understanding the Forces Behind
            <span className="green-text"> Economic Development</span>
          </h2>
        </div>

        <PerspectiveStory />
      </div>
    </section>
  );
}
