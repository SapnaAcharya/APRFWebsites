
import DocAnatomy from "@/components/publications/graphics/DocAnatomy";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function OpinionsViewsIntroduction({ text }: { text: PublicationsText["opinionsAndViews"]["intro"] }) {
  return (
    <section
      className="section opinions-intro"
      id="opinions-introduction"
    >
      <div className="container">
        <div className="opinions-intro-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{withGreen(text.heading)}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="ra-panel fam-perspectives">
          <DocAnatomy parts={text.parts} />
        </div>

        <p className="opinions-editorial-note">{text.note}</p>
      </div>
    </section>
  );
}
