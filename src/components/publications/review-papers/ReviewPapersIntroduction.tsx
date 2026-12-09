import {
  Search,
  Layers3,
  Lightbulb,
} from "lucide-react";

const reviewPrinciples = [
  {
    number: "01",
    icon: Search,
    title: "Explore Existing Research",
    description:
      "Examine relevant studies, publications, and available evidence surrounding a particular subject.",
  },
  {
    number: "02",
    icon: Layers3,
    title: "Connect Different Findings",
    description:
      "Bring together insights from multiple sources to understand common themes, differences, and emerging patterns.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Develop Broader Insights",
    description:
      "Identify what existing knowledge tells us and where further investigation may be valuable.",
  },
];

export default function ReviewPapersIntroduction() {
  return (
    <section id="review-introduction" className="review-intro section">
      <div className="container">
        <div className="review-intro-heading">
          <span className="section-label">ABOUT REVIEW PAPERS</span>

          <h2 className="section-heading">
            Looking Beyond Individual Studies to Understand the Bigger Picture.
          </h2>

          <p className="section-description">
            Review papers examine and synthesize existing research on a
            particular topic. They help readers understand what is already
            known, how different studies relate to one another, and which
            questions may deserve further attention.
          </p>
        </div>

        <div className="review-principles">
          {reviewPrinciples.map((item) => {
            const Icon = item.icon;

            return (
              <article className="review-principle-card" key={item.number}>
                <div className="review-principle-top">
                  <span>{item.number}</span>
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <p className="review-editorial-note">
          These descriptions explain the general purpose of review papers.
          They do not represent a formal APRF review methodology.
        </p>
      </div>
    </section>
  );
}