import { Building2, GraduationCap, Users } from "lucide-react";
import ArticleAnatomy from "./ArticleAnatomy";
import DomainTiles from "@/components/publications/graphics/DomainTiles";
import ReachRow from "@/components/publications/graphics/ReachRow";

/*
 * About Research Articles, as one illustrated panel:
 *   1. the three research domains as tiles (links to Policy Research)
 *   2. one drawn article page with plain callouts beside the parts it may
 *      contain. No numbers or connecting sequence; every label and
 *      description is visible, and the drawing has no text, values or data.
 *   3. who research articles reach, as a small drawn scene.
 * Heading and paragraph are the site's existing wording; the section names
 * and descriptions are illustrative and pending APRF approval. APRF has not
 * set one required article format.
 * Styles: .ra-* in src/styles/pages/publications/research-articles.css.
 */

const readers = [
  { name: "Readers", Icon: Users },
  { name: "Researchers", Icon: GraduationCap },
  { name: "Institutions", Icon: Building2 },
];

export default function ResearchArticlesIntroduction() {
  return (
    <section className="research-articles-intro section">
      <div className="container">
        <div className="research-articles-intro-heading">
          <div>
            <span className="section-label">ABOUT RESEARCH ARTICLES</span>

            <h2 className="section-heading">
              Exploring Ideas.
              <span className="green-text"> Advancing Knowledge.</span>
            </h2>
          </div>

          <p className="section-description">
            Research articles provide an opportunity to examine issues
            through structured inquiry, analysis, and evidence. They
            contribute to knowledge sharing and encourage informed
            discussion around policy and development challenges.
          </p>
        </div>

        <div className="ra-panel fam-research">
          {/* 1. research domains */}
          <DomainTiles lead="Research articles address issues connected to economic, social, and environmental development." />

          {/* 2. the annotated article page */}
          <p className="ra-anno-caption">Sections a research article may contain</p>
          <ArticleAnatomy />

          <p className="ra-note">
            Illustration only. APRF has not set one required format: an
            article may include some, all, or different sections, in any
            order.
          </p>

          {/* 3. who articles reach */}
          <ReachRow readers={readers}>
            <strong>Sharing knowledge.</strong> Research articles make
            discussions and scholarly contributions accessible to readers,
            researchers, and institutions.
          </ReachRow>
        </div>
      </div>
    </section>
  );
}
