import PolicyRecommendationsHero from "@/components/publications/policy-recommendations/PolicyRecommendationsHero";
import PolicyRecommendationsIntro from "@/components/publications/policy-recommendations/PolicyRecommendationsIntro";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import RecommendationFramework from "@/components/publications/policy-recommendations/RecommendationFramework";
import PolicyRecommendationLibrary from "@/components/publications/policy-recommendations/PolicyRecommendationLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/policy-recommendations");
}

export default async function PolicyRecommendationsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.policyRecommendations`, publicationsText.policyRecommendations);

  return (
    <PublicationPageSections page="policy-recommendations" sections={{ hero: <PolicyRecommendationsHero text={text.hero} />, intro: <PolicyRecommendationsIntro text={text.intro} />, domains: <DomainStrip
        id="recommendation-domains"
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="policy-recommendations"
      />, framework: <RecommendationFramework text={text.framework} />, library: <PolicyRecommendationLibrary text={text.library} /> }} />
  );
}
