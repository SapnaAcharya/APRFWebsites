
import DocAnatomy from "@/components/publications/graphics/DocAnatomy";
import DomainTiles from "@/components/publications/graphics/DomainTiles";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

export default function APRFBulletinIntroduction({ text }: { text: PublicationsText["aprfBulletin"]["intro"] }) {
  return (
    <section className="section aprf-bulletin-intro">
      <div className="container">
        <div className="aprf-bulletin-intro-grid">
          <div className="aprf-bulletin-intro-heading">
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <div className="aprf-bulletin-intro-content">
            {text.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="ra-panel fam-updates">
          <DomainTiles lead={text.domainsLead} />
          <DocAnatomy parts={text.parts} cover="bulletin" />
        </div>
      </div>
    </section>
  );
}
