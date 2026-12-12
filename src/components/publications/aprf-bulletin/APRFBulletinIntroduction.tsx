
import DocAnatomy, { type DocPart } from "@/components/publications/graphics/DocAnatomy";
import DomainTiles from "@/components/publications/graphics/DomainTiles";

const parts: [DocPart, DocPart, DocPart] = [
  {
    icon: "book-open",
    title: "Research Highlights",
    description:
      "Share accessible updates about research activities and emerging policy discussions.",
  },
  {
    icon: "lightbulb",
    title: "Ideas and Perspectives",
    description:
      "Present perspectives and insights on economic, social, and environmental development.",
  },
  {
    icon: "network",
    title: "Institutional Activities",
    description:
      "Keep readers informed about organizational developments, events, and collaborations.",
  },
];

export default function APRFBulletinIntroduction() {
  return (
    <section className="section aprf-bulletin-intro">
      <div className="container">
        <div className="aprf-bulletin-intro-grid">
          <div className="aprf-bulletin-intro-heading">
            <span className="section-label">
              ABOUT THE BULLETIN
            </span>

            <h2 className="section-heading">
              Keeping Knowledge Moving.{" "}
              <span className="green-text">
                Sharing What Matters.
              </span>
            </h2>
          </div>

          <div className="aprf-bulletin-intro-content">
            <p>
              The APRF Bulletin is envisioned as a platform for
              sharing institutional updates, research highlights,
              policy perspectives, and activities connected with
              the Foundation&apos;s work.
            </p>

            <p>
              Through accessible and periodic updates, the
              bulletin can help readers follow developments in
              research, policy discussions, and sustainable
              development.
            </p>
          </div>
        </div>

        <div className="ra-panel fam-updates">
          <DomainTiles lead="The bulletin can share perspectives and insights on economic, social, and environmental development." />
          <DocAnatomy parts={parts} cover="bulletin" />
        </div>
      </div>
    </section>
  );
}
