import ResearchArticlesHero from "@/components/publications/research-articles/ResearchArticlesHero";
import ResearchArticlesIntroduction from "@/components/publications/research-articles/ResearchArticlesIntroduction";
import ResearchArticlesLibrary from "@/components/publications/research-articles/ResearchArticlesLibrary";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/research-articles");
}

export default async function ResearchArticlesPage() {
  const [text, slots] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.researchArticles`, publicationsText.researchArticles),
    // page image: Admin → Publications → Page banners
    getImageSlots(),
  ]);
  // only a photo the admin chose; otherwise the built-in drawing stays
  const header = slots["publications.researchArticles.collection"];
  const collectionImage: PageImage | null = header.customised
    ? { src: header.src, alt: header.alt ?? "", width: header.width, height: header.height }
    : null;

  return (
    <PublicationPageSections page="research-articles" sections={{ hero: <ResearchArticlesHero text={text.hero} />, intro: <ResearchArticlesIntroduction text={text.intro} />, library: <ResearchArticlesLibrary text={text.library} image={collectionImage} /> }} />
  );
}
