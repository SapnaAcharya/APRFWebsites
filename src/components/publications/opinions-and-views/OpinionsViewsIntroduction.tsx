
import { MessageCircle, Lightbulb, Globe2 } from "lucide-react";

const perspectives = [
  {
    icon: MessageCircle,
    number: "01",
    title: "Encourage Dialogue",
    description:
      "Create space for thoughtful discussion on emerging policy questions and important development issues.",
  },
  {
    icon: Lightbulb,
    number: "02",
    title: "Explore New Ideas",
    description:
      "Present different perspectives that can broaden understanding and encourage fresh thinking.",
  },
  {
    icon: Globe2,
    number: "03",
    title: "Connect Perspectives",
    description:
      "Explore how local, national, and global developments influence policy conversations.",
  },
];

export default function OpinionsViewsIntroduction() {
  return (
    <section
      className="section opinions-intro"
      id="opinions-introduction"
    >
      <div className="container">
        <div className="opinions-intro-heading">
          <span className="section-label">
            THE POWER OF PERSPECTIVES
          </span>

          <h2 className="section-heading">
            Understanding Issues Through{" "}
            <span className="green-text">Different Perspectives</span>
          </h2>

          <p className="section-description">
            Opinions and views provide space to examine policy
            questions, discuss emerging developments, and consider
            different ways of understanding complex challenges.
          </p>
        </div>

        <div className="opinions-intro-grid">
          {perspectives.map((item) => {
            const Icon = item.icon;

            return (
              <article className="opinions-intro-card" key={item.number}>
                <div className="opinions-intro-card-top">
                  <span>{item.number}</span>
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <p className="opinions-editorial-note">
          This section is intended as a platform for opinion pieces
          and perspectives. Individual contributions will be
          presented with their verified authorship and publication
          details.
        </p>
      </div>
    </section>
  );
}
