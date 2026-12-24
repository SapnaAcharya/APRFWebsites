import BlogsHero from "@/components/publications/blogs/BlogsHero";
import BlogsIntroduction from "@/components/publications/blogs/BlogsIntroduction";
import BlogLibrary from "@/components/publications/blogs/BlogLibrary";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import { getPublicationPageSettings } from "@/lib/db/publication-page-settings";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/blogs");
}

export default async function BlogsPage() {
  const [text, slots, settings] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.blogs`, publicationsText.blogs),
    // page images: Admin → Publications → Images inside the pages
    getImageSlots(),
    // buttons, links and cards: Admin → Publications → Blogs: buttons, links and cards
    getPublicationPageSettings("blogs"),
  ]);
  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "collection" | "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.blogs.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };
  // Once the cards are saved in the admin they (and their photos) replace the three wording cards.
  const cards = settings.configured ? settings.cards : undefined;
  const cardImages: (PageImage | null)[] = settings.configured
    ? settings.cards.map((card) => (card.image ? { src: card.image, alt: "", width: null, height: null } : null))
    : [chosen("card1"), chosen("card2"), chosen("card3")];

  return (
    <PublicationPageSections
      page="blogs"
      sections={{
        hero: <BlogsHero text={text.hero} primaryHref={settings.heroPrimaryHref} secondaryHref={settings.heroSecondaryHref} />,
        intro: <BlogsIntroduction text={text.intro} cards={cards} images={cardImages} links={settings.domainLinks} />,
        library: <BlogLibrary text={text.library} image={chosen("collection")} contactHref={settings.contactHref} />,
      }}
    />
  );
}
