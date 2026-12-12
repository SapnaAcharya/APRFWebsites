
import PublicationsHero from "@/components/publications/PublicationsHero";
import PublicationsIntroduction from "@/components/publications/PublicationsIntroduction";
import LibraryMap from "@/components/publications/graphics/LibraryMap";
import PublicationCategories from "@/components/publications/PublicationCategories";

export const metadata = {
  title: "Publications | APRF",
  description:
    "Explore research publications, policy briefs, reports, and knowledge resources from Apex Policy Research Foundation.",
};

export default function PublicationsPage() {
  return (
    <>
      <PublicationsHero />
      <PublicationsIntroduction />
      <LibraryMap />
      <PublicationCategories />
    </>
  );
}
