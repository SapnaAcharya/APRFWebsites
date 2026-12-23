import PolicyBriefsHero from "@/components/publications/policy-briefs/PolicyBriefsHero";
import PolicyBriefsIntroduction from "@/components/publications/policy-briefs/PolicyBriefsIntroduction";
import PolicyBriefLibrary from "@/components/publications/policy-briefs/PolicyBriefLibrary";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/policy-briefs");
}

export default async function PolicyBriefsPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.policyBriefs`, publicationsText.policyBriefs),
    // page images: Admin → Publications → Page banners
    getImageSlots(),
  ]);
  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "collection" | "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.policyBriefs.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections
      page="policy-briefs"
      sections={{
        hero: <PolicyBriefsHero text={text.hero} />,
        intro: <PolicyBriefsIntroduction text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />,
        library: <PolicyBriefLibrary text={text.library} image={chosen("collection")} />,
      }}
    />
  );
}
