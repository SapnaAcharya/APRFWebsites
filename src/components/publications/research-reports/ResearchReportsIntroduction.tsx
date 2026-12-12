import { Building2, GraduationCap, Users } from "lucide-react";
import DomainTiles from "@/components/publications/graphics/DomainTiles";
import ReachRow from "@/components/publications/graphics/ReachRow";
import ReportAnatomy from "./ReportAnatomy";

/*
 * About Research Reports, as one illustrated panel: the three research
 * domains as tiles, a drawn report with a callout for each existing part,
 * and who reports reach. Heading, paragraph and the three parts are the
 * site's existing wording. The drawing carries no text, values or data.
 * Styles: .ra-* / .rr-* in src/styles/pages/publications/research-articles.css.
 */

const readers = [
  { name: "Institutions", Icon: Building2 },
  { name: "Researchers", Icon: GraduationCap },
  { name: "Interested readers", Icon: Users },
];

export default function ResearchReportsIntroduction() {
  return (
    <section className="research-reports-intro section">
      <div className="container">
        <div className="research-reports-intro-heading">
          <div>
            <span className="section-label">ABOUT RESEARCH REPORTS</span>

            <h2 className="section-heading">
              Comprehensive Research.
              <span className="green-text"> Meaningful Insights.</span>
            </h2>
          </div>

          <p className="section-description">
            Research reports present detailed examinations of topics,
            research questions, and development challenges. They provide
            a structured way to communicate research findings, supporting
            evidence, and analytical perspectives.
          </p>
        </div>

        <div className="ra-panel fam-research">
          <DomainTiles lead="Research reports examine questions and challenges across different areas of policy and development." />

          <p className="ra-anno-caption">What research reports offer</p>
          <ReportAnatomy />

          <ReachRow readers={readers}>
            Research reports make information and perspectives accessible
            to institutions, researchers, and interested readers.
          </ReachRow>
        </div>
      </div>
    </section>
  );
}
