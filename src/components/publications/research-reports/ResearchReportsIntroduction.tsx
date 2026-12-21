import { Building2, GraduationCap, Users } from "lucide-react";
import DomainTiles from "@/components/publications/graphics/DomainTiles";
import ReachRow from "@/components/publications/graphics/ReachRow";
import ReportAnatomy from "./ReportAnatomy";
import { withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";


/*
 * About Research Reports, as one illustrated panel: the three research
 * domains as tiles, a drawn report with a callout for each existing part,
 * and who reports reach. Heading, paragraph and the three parts are the
 * site's existing wording. The drawing carries no text, values or data.
 * Styles: .ra-* / .rr-* in src/styles/pages/publications/research-articles.css.
 */

/* One icon per reader group, in order (wording: text.readers) */
const READER_ICONS = [Building2, GraduationCap, Users];

export default function ResearchReportsIntroduction({ text }: { text: PublicationsText["researchReports"]["intro"] }) {
  return (
    <section className="research-reports-intro section">
      <div className="container">
        <div className="research-reports-intro-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="ra-panel fam-research">
          <DomainTiles lead={text.domainsLead} />

          <p className="ra-anno-caption">{text.partsCaption}</p>
          <ReportAnatomy parts={text.parts} />

          <ReachRow readers={text.readers.map((name, i) => ({ name, Icon: READER_ICONS[i % READER_ICONS.length] }))}>
            {text.reach}
          </ReachRow>
        </div>
      </div>
    </section>
  );
}
