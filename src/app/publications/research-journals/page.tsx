import ResearchJournalsHero from "@/components/publications/research-journals/ResearchJournalsHero";
import ResearchJournalsIntroduction from "@/components/publications/research-journals/ResearchJournalsIntroduction";
import ResearchJournalLibrary from "@/components/publications/research-journals/ResearchJournalLibrary";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/research-journals");
}

export default async function ResearchJournalsPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.researchJournals`, publicationsText.researchJournals),
    // page image: Admin → Publications → Images inside the pages
    getImageSlots(),
  ]);
  // only a photo the admin chose; otherwise the built-in drawing stays
  const header = slots["publications.researchJournals.collection"];
  const collectionImage: PageImage | null = header.customised
    ? { src: header.src, alt: header.alt ?? "", width: header.width, height: header.height }
    : null;

  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.researchJournals.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections page="research-journals" sections={{ hero: <ResearchJournalsHero text={text.hero} />, intro: <ResearchJournalsIntroduction text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />, library: <ResearchJournalLibrary text={text.library} image={collectionImage} /> }} />
  );
}
