
import PolicyRecommendationsHero from "@/components/publications/policy-recommendations/PolicyRecommendationsHero";
import PolicyRecommendationsIntro from "@/components/publications/policy-recommendations/PolicyRecommendationsIntro";
import PolicyRecommendationsDomains from "@/components/publications/policy-recommendations/PolicyRecommendationsDomains";
import RecommendationFramework from "@/components/publications/policy-recommendations/RecommendationFramework";
import PolicyRecommendationLibrary from "@/components/publications/policy-recommendations/PolicyRecommendationLibrary";
import PolicyRecommendationsClosing from "@/components/publications/policy-recommendations/PolicyRecommendationsClosing";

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
      <PolicyRecommendationsDomains />
      <RecommendationFramework />
      <PolicyRecommendationLibrary />
      <PolicyRecommendationsClosing />
    </>
  );
}
