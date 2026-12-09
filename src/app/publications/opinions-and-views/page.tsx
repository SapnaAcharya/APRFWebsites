
import OpinionsViewsHero from "@/components/publications/opinions-and-views/OpinionsViewsHero";
import OpinionsViewsIntroduction from "@/components/publications/opinions-and-views/OpinionsViewsIntroduction";
import FeaturedPerspectives from "@/components/publications/opinions-and-views/FeaturedPerspectives";
import OpinionTopicAreas from "@/components/publications/opinions-and-views/OpinionTopicAreas";
import OpinionLibrary from "@/components/publications/opinions-and-views/OpinionLibrary";
import OpinionsViewsClosing from "@/components/publications/opinions-and-views/OpinionsViewsClosing";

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
      <OpinionTopicAreas />
      <OpinionLibrary />
      <OpinionsViewsClosing />
    </>
  );
}
