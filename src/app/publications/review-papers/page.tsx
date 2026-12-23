import ReviewPapersHero from "@/components/publications/review-papers/ReviewPapersHero";
import ReviewPapersIntroduction from "@/components/publications/review-papers/ReviewPapersIntroduction";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import ReviewPaperProcess from "@/components/publications/review-papers/ReviewPaperProcess";
import ReviewPaperLibrary from "@/components/publications/review-papers/ReviewPaperLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/review-papers");
}

export default async function ReviewPapersPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.reviewPapers`, publicationsText.reviewPapers);

  return (
    <PublicationPageSections page="review-papers" sections={{ hero: <ReviewPapersHero text={text.hero} />, intro: <ReviewPapersIntroduction text={text.intro} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="review-papers"
      />, process: <ReviewPaperProcess text={text.process} />, library: <ReviewPaperLibrary text={text.library} /> }} />
  );
}
