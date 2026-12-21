import DocAnatomy from "@/components/publications/graphics/DocAnatomy";
import type { PublicationsText } from "@/content/pages/publications";

export default function StudyReportsIntroduction({ text }: { text: PublicationsText["studyReports"]["intro"] }) {
  return (
    <section
      id="study-reports-introduction"
      className="study-reports-intro section"
    >
      <div className="container">
        <div className="study-reports-intro-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="ra-panel fam-updates">
          <DocAnatomy parts={text.parts} />
        </div>

        <p className="study-reports-editorial-note">{text.note}</p>
      </div>
    </section>
  );
}