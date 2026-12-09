
import APRFBulletinHero from "@/components/publications/aprf-bulletin/APRFBulletinHero";
import APRFBulletinIntroduction from "@/components/publications/aprf-bulletin/APRFBulletinIntroduction";
import LatestBulletin from "@/components/publications/aprf-bulletin/LatestBulletin";
import BulletinArchive from "@/components/publications/aprf-bulletin/BulletinArchive";
import BulletinHighlights from "@/components/publications/aprf-bulletin/BulletinHighlights";
import APRFBulletinClosing from "@/components/publications/aprf-bulletin/APRFBulletinClosing";

export const metadata = {
  title: "APRF Bulletin | APRF",
  description:
    "Explore institutional updates, research highlights, and publications from Apex Policy Research Foundation.",
};

export default function APRFBulletinPage() {
  return (
    <>
      <APRFBulletinHero />
      <APRFBulletinIntroduction />
      <LatestBulletin />
      <BulletinArchive />
      <BulletinHighlights />
      <APRFBulletinClosing />
    </>
  );
}
