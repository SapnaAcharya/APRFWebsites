
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import { PublicationsProvider } from "@/components/publications/PublicationsContext";
import { getPublishedPublications } from "@/lib/db/publications";
import { getPolicyAreas } from "@/lib/db/research-areas";
import { getPageText } from "@/lib/db/page-text";
import { getHomeResearchDomains, getImageSlots } from "@/lib/db/queries";
import { RECORDS_TEXT_PREFIX, recordsText } from "@/content/pages/records";
import "./publications.css";

const PUBLICATION_HERO_PHOTOS = ["library", "research", "policy", "policy-briefs", "research-articles", "research-journals", "research-reports", "review-papers", "policy-recommendations", "opinions-and-views", "perspective-papers", "aprf-bulletin", "study-reports", "blogs", "perspectives", "updates"] as const;

export default async function PublicationsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [records, areas, listText, domains, slots] = await Promise.all([
    getPublishedPublications(),
    getPolicyAreas(),
    getPageText(`${RECORDS_TEXT_PREFIX}.publicationList`, recordsText.publicationList),
    getHomeResearchDomains(),
    // banner photos: Admin → Publications → Page banners
    getImageSlots(),
  ]);
  const domainTitles = Object.fromEntries(domains.map((d) => [d.slug, d.title]));
  // only the banners changed from their default files
  const heroPhotos = Object.fromEntries(
    PUBLICATION_HERO_PHOTOS.flatMap((name) => {
      const slot = slots[`publications.hero.${name}`];
      return slot.customised ? [[name, slot.src]] : [];
    }),
  );

  const heroAnimations = Object.fromEntries(
    PUBLICATION_HERO_PHOTOS.flatMap((name) => {
      const animation = slots[`publications.hero.${name}`].animation;
      return animation === "none" ? [] : [[name, animation]];
    }),
  );

  return (
    <PublicationsProvider records={records} areas={areas} listText={listText} domainTitles={domainTitles} heroPhotos={heroPhotos} heroAnimations={heroAnimations}>
      <Navbar />
      <main className="pub-pages">{children}</main>
      <Footer />
    </PublicationsProvider>
  );
}
