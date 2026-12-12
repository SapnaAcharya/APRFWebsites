
import PolicyRecommendationsHero from "@/components/publications/policy-recommendations/PolicyRecommendationsHero";
import PolicyRecommendationsIntro from "@/components/publications/policy-recommendations/PolicyRecommendationsIntro";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import RecommendationFramework from "@/components/publications/policy-recommendations/RecommendationFramework";
import PolicyRecommendationLibrary from "@/components/publications/policy-recommendations/PolicyRecommendationLibrary";

export const metadata = {
  title: "Policy Recommendations | APRF",
  description:
    "Explore policy perspectives and recommendations across economic, social, and environmental development.",
};

export default function PolicyRecommendationsPage() {
  return (
    <>
      <PolicyRecommendationsHero />
      <PolicyRecommendationsIntro />
      <DomainStrip
        id="recommendation-domains"
        label="EXPLORE POLICY AREAS"
        heading={<>Three Domains. <span className="green-text">Connected Development.</span></>}
        description="Explore APRF's three policy research domains and discover the key areas connected with each field."
        categories="policy-recommendations"
      />
      <RecommendationFramework />
      <PolicyRecommendationLibrary />
    </>
  );
}
