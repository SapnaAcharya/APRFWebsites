import OpinionsViewsHero from "@/components/publications/opinions-and-views/OpinionsViewsHero";
import OpinionsViewsIntroduction from "@/components/publications/opinions-and-views/OpinionsViewsIntroduction";
import FeaturedPerspectives from "@/components/publications/opinions-and-views/FeaturedPerspectives";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import OpinionLibrary from "@/components/publications/opinions-and-views/OpinionLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/opinions-and-views");
}

export default async function OpinionsAndViewsPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.opinionsAndViews`, publicationsText.opinionsAndViews),
    // page images: Admin → Publications → Images inside the pages
    getImageSlots(),
  ]);
  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "collection" | "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.opinionsAndViews.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections page="opinions-and-views" sections={{ hero: <OpinionsViewsHero text={text.hero} />, intro: <OpinionsViewsIntroduction text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />, featured: <FeaturedPerspectives text={text.featured} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="opinions-and-views"
      />, library: <OpinionLibrary text={text.library} image={chosen("collection")} /> }} />
  );
}
