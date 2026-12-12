
import OpinionsViewsHero from "@/components/publications/opinions-and-views/OpinionsViewsHero";
import OpinionsViewsIntroduction from "@/components/publications/opinions-and-views/OpinionsViewsIntroduction";
import FeaturedPerspectives from "@/components/publications/opinions-and-views/FeaturedPerspectives";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import OpinionLibrary from "@/components/publications/opinions-and-views/OpinionLibrary";

export const metadata = {
  title: "Opinions and Views | APRF",
  description:
    "Explore opinions, perspectives, and commentary on economic, social, and environmental policy.",
};

export default function OpinionsAndViewsPage() {
  return (
    <>
      <OpinionsViewsHero />
      <OpinionsViewsIntroduction />
      <FeaturedPerspectives />
      <DomainStrip
        label="EXPLORE AREAS OF DISCUSSION"
        heading={<>Perspectives Across <span className="green-text">Policy Domains</span></>}
        description="Explore the policy research areas that provide context for future opinion pieces and institutional discussions."
        categories="opinions-and-views"
      />
      <OpinionLibrary />
    </>
  );
}
