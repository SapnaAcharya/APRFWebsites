import StudyReportsHero from "@/components/publications/study-reports-and-blogs/StudyReportsHero";
import StudyReportsIntroduction from "@/components/publications/study-reports-and-blogs/StudyReportsIntroduction";
import StudyReportsContentTypes from "@/components/publications/study-reports-and-blogs/StudyReportsContentTypes";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import StudyReportsLibrary from "@/components/publications/study-reports-and-blogs/StudyReportsLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/study-reports-and-blogs");
}

export default async function StudyReportsAndBlogsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.studyReports`, publicationsText.studyReports);

  return (
    <PublicationPageSections page="study-reports-and-blogs" sections={{ hero: <StudyReportsHero text={text.hero} />, intro: <StudyReportsIntroduction text={text.intro} />, formats: <StudyReportsContentTypes text={text.formats} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories={["study-reports", "blogs"]}
      />, library: <StudyReportsLibrary text={text.library} /> }} />
  );
}
