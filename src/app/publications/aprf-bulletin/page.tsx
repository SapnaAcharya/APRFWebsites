import APRFBulletinHero from "@/components/publications/aprf-bulletin/APRFBulletinHero";
import APRFBulletinIntroduction from "@/components/publications/aprf-bulletin/APRFBulletinIntroduction";
import LatestBulletin from "@/components/publications/aprf-bulletin/LatestBulletin";
import BulletinArchive from "@/components/publications/aprf-bulletin/BulletinArchive";
import BulletinHighlights from "@/components/publications/aprf-bulletin/BulletinHighlights";
import { getPageText } from "@/lib/db/page-text";
import { getImageSlots } from "@/lib/db/queries";
import { getPublicationLayout } from "@/lib/db/publication-layout";
import type { PageImage } from "@/components/publications/graphics/PageImage";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/aprf-bulletin");
}

export default async function APRFBulletinPage() {
  const [text, slots, layout] = await Promise.all([
    getPageText(`${PUBLICATIONS_TEXT_PREFIX}.aprfBulletin`, publicationsText.aprfBulletin),
    // page image: Admin → Publications → Images inside the pages
    getImageSlots(),
    getPublicationLayout(),
  ]);
  // Same order as Policy Briefs (banner, about, collection, footer): while the
  // separate "Latest bulletin" section is hidden, the newest edition is shown
  // at the top of the collection instead, so it is never lost or shown twice.
  const latestInCollection = layout.pages["aprf-bulletin"].hidden.includes("latest");
  // only a photo the admin chose; otherwise the built-in drawing stays
  const header = slots["publications.aprfBulletin.collection"];
  const archiveImage: PageImage | null = header.customised
    ? { src: header.src, alt: header.alt ?? "", width: header.width, height: header.height }
    : null;

  // only the photos the admin chose; the others keep the built-in drawings
  const chosen = (slot: "card1" | "card2" | "card3"): PageImage | null => {
    const image = slots[`publications.aprfBulletin.${slot}`];
    return image.customised ? { src: image.src, alt: image.alt ?? "", width: image.width, height: image.height } : null;
  };

  return (
    <PublicationPageSections page="aprf-bulletin" sections={{ hero: <APRFBulletinHero text={text.hero} />, intro: <APRFBulletinIntroduction text={text.intro} images={[chosen("card1"), chosen("card2"), chosen("card3")]} />, latest: <LatestBulletin text={text.latest} />, archive: <BulletinArchive text={text.archive} image={archiveImage} featured={latestInCollection ? <LatestBulletin text={text.latest} embedded /> : null} />, highlights: <BulletinHighlights text={text.highlights} /> }} />
  );
}
