import { Building2, GraduationCap, Users } from "lucide-react";
import DomainTiles from "@/components/publications/graphics/DomainTiles";
import ReachRow from "@/components/publications/graphics/ReachRow";
import JournalAnatomy from "./JournalAnatomy";

/*
 * About Research Journals, as one illustrated panel: the three research
 * domains as tiles, a drawn journal with a callout for each existing part,
 * and who journals reach. Heading, paragraph and the three parts are the
 * site's existing wording. The drawing carries no volume, issue, year or
 * peer-review claim.
 * Styles: .ra-* / .rj-* in src/styles/pages/publications/research-articles.css.
 */

const readers = [
  { name: "Researchers", Icon: GraduationCap },
  { name: "Institutions", Icon: Building2 },
  { name: "Interested readers", Icon: Users },
];

export default function ResearchJournalsIntroduction() {
  return (
    <section className="research-journals-intro section">
      <div className="container">
        <div className="research-journals-intro-heading">
          <div>
            <span className="section-label">ABOUT RESEARCH JOURNALS</span>

            <h2 className="section-heading">
              Advancing Scholarship.
              <span className="green-text"> Connecting Knowledge.</span>
            </h2>
          </div>

          <p className="section-description">
            Research journals provide a platform for sharing scholarly
            contributions, examining emerging ideas, and engaging with
            research across different fields. They help make academic
            knowledge accessible to researchers, institutions, and
            interested readers.
          </p>
        </div>

        <div className="ra-panel fam-research">
          <DomainTiles lead="Research journals connect academic thinking with economic, social, and environmental development questions." />

          <p className="ra-anno-caption">What research journals offer</p>
          <JournalAnatomy />

          <ReachRow readers={readers}>
            Research journals help make academic knowledge accessible to
            researchers, institutions, and interested readers.
          </ReachRow>
        </div>
      </div>
    </section>
  );
}
