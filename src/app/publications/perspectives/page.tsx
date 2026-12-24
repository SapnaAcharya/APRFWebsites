import PerspectivePapersHero from "@/components/publications/perspective-papers/PerspectivePapersHero";
import PerspectivePapersIntroduction from "@/components/publications/perspective-papers/PerspectivePapersIntroduction";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import PerspectivePaperStructure from "@/components/publications/perspective-papers/PerspectivePaperStructure";
import PerspectivePaperLibrary from "@/components/publications/perspective-papers/PerspectivePaperLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/perspectives");
}

export default async function PerspectivePapersPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.perspectivePapers`, publicationsText.perspectivePapers),
    // page images: Admin → Publications → Images inside the pages
    getImageSlots(),
  ]);
  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "collection" | "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.perspectivePapers.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections page="perspectives" sections={{ hero: <PerspectivePapersHero text={text.hero} />, intro: <PerspectivePapersIntroduction text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="perspective-papers"
      />, structure: <PerspectivePaperStructure text={text.structure} />, library: <PerspectivePaperLibrary text={text.library} image={chosen("collection")} /> }} />
  );
}
