import OpinionsViewsHero from "@/components/publications/opinions-and-views/OpinionsViewsHero";
import OpinionsViewsIntroduction from "@/components/publications/opinions-and-views/OpinionsViewsIntroduction";
import FeaturedPerspectives from "@/components/publications/opinions-and-views/FeaturedPerspectives";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import OpinionLibrary from "@/components/publications/opinions-and-views/OpinionLibrary";
import { withGreen } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/opinions-and-views");
}

export default async function OpinionsAndViewsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.opinionsAndViews`, publicationsText.opinionsAndViews);

  return (
    <PublicationPageSections page="opinions-and-views" sections={{ hero: <OpinionsViewsHero text={text.hero} />, intro: <OpinionsViewsIntroduction text={text.intro} />, featured: <FeaturedPerspectives text={text.featured} />, domains: <DomainStrip
        label={text.domains.label}
        heading={withGreen(text.domains.heading)}
        description={text.domains.description}
        categories="opinions-and-views"
      />, library: <OpinionLibrary text={text.library} /> }} />
  );
}
