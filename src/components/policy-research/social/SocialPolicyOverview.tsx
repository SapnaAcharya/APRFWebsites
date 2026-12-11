import SocialPerspective from "./SocialPerspective";

/*
 * "Understanding Social Development": the section heading, then the
 * three-step graphic story (influence flow, people hub, link to the
 * research areas), which builds as the visitor scrolls. See
 * SocialPerspective.tsx. Styles: .sp-* in
 * src/app/policy-research/social/social-story.css.
 */
export default function SocialPolicyOverview() {
  return (
    <section className="social-overview section" id="social-overview">
      <div className="container">
        <div className="sp-heading">
          <span className="section-label">UNDERSTANDING SOCIAL DEVELOPMENT</span>
          <h2 className="section-heading">
            Building Stronger Foundations
            for <span className="green-text">Society.</span>
          </h2>
        </div>

        <SocialPerspective />
      </div>
    </section>
  );
}
