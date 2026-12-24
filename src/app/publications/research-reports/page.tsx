import ResearchReportsHero from "@/components/publications/research-reports/ResearchReportsHero";
import ResearchReportsIntroduction from "@/components/publications/research-reports/ResearchReportsIntroduction";
import ResearchReportLibrary from "@/components/publications/research-reports/ResearchReportLibrary";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/research-reports");
}

export default async function ResearchReportsPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.researchReports`, publicationsText.researchReports),
    // page image: Admin → Publications → Images inside the pages
    getImageSlots(),
  ]);
  // only a photo the admin chose; otherwise the built-in drawing stays
  const header = slots["publications.researchReports.collection"];
  const collectionImage: PageImage | null = header.customised
    ? { src: header.src, alt: header.alt ?? "", width: header.width, height: header.height }
    : null;

  return (
    <PublicationPageSections page="research-reports" sections={{ hero: <ResearchReportsHero text={text.hero} />, intro: <ResearchReportsIntroduction text={text.intro} />, library: <ResearchReportLibrary text={text.library} image={collectionImage} /> }} />
  );
}
