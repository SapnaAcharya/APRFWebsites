import { Building2, GraduationCap, Users } from "lucide-react";
import ArticleAnatomy from "./ArticleAnatomy";
import DomainTiles from "@/components/publications/graphics/DomainTiles";
import ReachRow from "@/components/publications/graphics/ReachRow";
import { renderAccent, withGreen } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";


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

/* One icon per reader group, in order (wording: text.readers) */
const READER_ICONS = [Users, GraduationCap, Building2];

export default function ResearchArticlesIntroduction({ text }: { text: PublicationsText["researchArticles"]["intro"] }) {
  return (
    <section className="research-articles-intro section">
      <div className="container">
        <div className="research-articles-intro-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>
          </div>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="ra-panel fam-research">
          {/* 1. research domains */}
          <DomainTiles lead={text.domainsLead} />

          {/* 2. the annotated article page */}
          <p className="ra-anno-caption">{text.partsCaption}</p>
          <ArticleAnatomy parts={text.parts} />

          <p className="ra-note">{text.note}</p>

          {/* 3. who articles reach */}
          <ReachRow readers={text.readers.map((name, i) => ({ name, Icon: READER_ICONS[i % READER_ICONS.length] }))}>
            {renderAccent(text.reach, (s, k) => <strong key={k}>{s}</strong>)}
          </ReachRow>
        </div>
      </div>
    </section>
  );
}
