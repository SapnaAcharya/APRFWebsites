import DocAnatomy from "@/components/publications/graphics/DocAnatomy";
import type { PublicationsText } from "@/content/pages/publications";

export default function ReviewPapersIntroduction({ text }: { text: PublicationsText["reviewPapers"]["intro"] }) {
  return (
    <section id="review-introduction" className="review-intro section">
      <div className="container">
        <div className="review-intro-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="ra-panel fam-research">
          <DocAnatomy parts={text.parts} />
        </div>

        <p className="review-editorial-note">{text.note}</p>
      </div>
    </section>
  );
}