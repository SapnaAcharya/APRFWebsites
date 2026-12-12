
import DocAnatomy, { type DocPart } from "@/components/publications/graphics/DocAnatomy";

const parts: [DocPart, DocPart, DocPart] = [
  {
    icon: "message-circle",
    title: "Encourage Dialogue",
    description:
      "Create space for thoughtful discussion on emerging policy questions and important development issues.",
  },
  {
    icon: "lightbulb",
    title: "Explore New Ideas",
    description:
      "Present different perspectives that can broaden understanding and encourage fresh thinking.",
  },
  {
    icon: "globe",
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

        <div className="ra-panel fam-perspectives">
          <DocAnatomy parts={parts} />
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
