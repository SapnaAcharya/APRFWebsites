import PerspectivePapersHero from "@/components/publications/perspective-papers/PerspectivePapersHero";
import PerspectivePapersIntroduction from "@/components/publications/perspective-papers/PerspectivePapersIntroduction";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import PerspectivePaperStructure from "@/components/publications/perspective-papers/PerspectivePaperStructure";
import PerspectivePaperLibrary from "@/components/publications/perspective-papers/PerspectivePaperLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/perspectives");
}

export default async function PerspectivePapersPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.perspectivePapers`, publicationsText.perspectivePapers);

  return (
    <PublicationPageSections page="perspectives" sections={{ hero: <PerspectivePapersHero text={text.hero} />, intro: <PerspectivePapersIntroduction text={text.intro} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="perspective-papers"
      />, structure: <PerspectivePaperStructure text={text.structure} />, library: <PerspectivePaperLibrary text={text.library} /> }} />
  );
}
