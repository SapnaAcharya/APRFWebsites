import ReviewPapersHero from "@/components/publications/review-papers/ReviewPapersHero";
import ReviewPapersIntroduction from "@/components/publications/review-papers/ReviewPapersIntroduction";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import ReviewPaperProcess from "@/components/publications/review-papers/ReviewPaperProcess";
import ReviewPaperLibrary from "@/components/publications/review-papers/ReviewPaperLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/review-papers");
}

export default async function ReviewPapersPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.reviewPapers`, publicationsText.reviewPapers),
    // page images: Admin → Publications → Images inside the pages
    getImageSlots(),
  ]);
  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "collection" | "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.reviewPapers.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections page="review-papers" sections={{ hero: <ReviewPapersHero text={text.hero} />, intro: <ReviewPapersIntroduction text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="review-papers"
      />, process: <ReviewPaperProcess text={text.process} />, library: <ReviewPaperLibrary text={text.library} image={chosen("collection")} /> }} />
  );
}
