
import PublicationsHero from "@/components/publications/PublicationsHero";
import PublicationsIntroduction from "@/components/publications/PublicationsIntroduction";
import LibraryMap from "@/components/publications/graphics/LibraryMap";
import PublicationCategories from "@/components/publications/PublicationCategories";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications");
}

export default async function PublicationsPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.overview`, publicationsText.overview);

  return (
    <PublicationPageSections page="overview" sections={{ hero: <PublicationsHero text={text.hero} />, intro: <PublicationsIntroduction text={text.intro} />, map: <LibraryMap text={text.map} names={text.categories} />, categories: <PublicationCategories text={text.categories} /> }} />
  );
}
