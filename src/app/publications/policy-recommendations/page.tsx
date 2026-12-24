import PolicyRecommendationsHero from "@/components/publications/policy-recommendations/PolicyRecommendationsHero";
import PolicyRecommendationsIntro from "@/components/publications/policy-recommendations/PolicyRecommendationsIntro";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import RecommendationFramework from "@/components/publications/policy-recommendations/RecommendationFramework";
import PolicyRecommendationLibrary from "@/components/publications/policy-recommendations/PolicyRecommendationLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/policy-recommendations");
}

export default async function PolicyRecommendationsPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.policyRecommendations`, publicationsText.policyRecommendations),
    // page images: Admin → Publications → Images inside the pages
    getImageSlots(),
  ]);
  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "collection" | "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.policyRecommendations.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections page="policy-recommendations" sections={{ hero: <PolicyRecommendationsHero text={text.hero} />, intro: <PolicyRecommendationsIntro text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />, domains: <DomainStrip
        id="recommendation-domains"
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="policy-recommendations"
      />, framework: <RecommendationFramework text={text.framework} />, library: <PolicyRecommendationLibrary text={text.library} image={chosen("collection")} /> }} />
  );
}
