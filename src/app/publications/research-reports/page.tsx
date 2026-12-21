import ResearchReportsHero from "@/components/publications/research-reports/ResearchReportsHero";
import ResearchReportsIntroduction from "@/components/publications/research-reports/ResearchReportsIntroduction";
import ResearchReportLibrary from "@/components/publications/research-reports/ResearchReportLibrary";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/research-reports");
}

export default async function ResearchReportsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.researchReports`, publicationsText.researchReports);

  return (
    <PublicationPageSections page="research-reports" sections={{ hero: <ResearchReportsHero text={text.hero} />, intro: <ResearchReportsIntroduction text={text.intro} />, library: <ResearchReportLibrary text={text.library} /> }} />
  );
}
