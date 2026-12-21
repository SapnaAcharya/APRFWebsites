import APRFBulletinHero from "@/components/publications/aprf-bulletin/APRFBulletinHero";
import APRFBulletinIntroduction from "@/components/publications/aprf-bulletin/APRFBulletinIntroduction";
import LatestBulletin from "@/components/publications/aprf-bulletin/LatestBulletin";
import BulletinArchive from "@/components/publications/aprf-bulletin/BulletinArchive";
import BulletinHighlights from "@/components/publications/aprf-bulletin/BulletinHighlights";
import { getPageText } from "@/lib/db/page-text";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { pageMetadata } from "@/lib/db/seo";
import PublicationPageSections from "@/components/publications/PublicationPageSections";

export function generateMetadata() {
  return pageMetadata("/publications/aprf-bulletin");
}

export default async function APRFBulletinPage() {
  const text = await getPageText(`${PUBLICATIONS_TEXT_PREFIX}.aprfBulletin`, publicationsText.aprfBulletin);

  return (
    <PublicationPageSections page="aprf-bulletin" sections={{ hero: <APRFBulletinHero text={text.hero} />, intro: <APRFBulletinIntroduction text={text.intro} />, latest: <LatestBulletin text={text.latest} />, archive: <BulletinArchive text={text.archive} />, highlights: <BulletinHighlights text={text.highlights} /> }} />
  );
}
