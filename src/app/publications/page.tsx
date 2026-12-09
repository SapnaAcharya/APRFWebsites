
import PublicationsHero from "@/components/publications/PublicationsHero";
import PublicationsIntroduction from "@/components/publications/PublicationsIntroduction";
import PublicationCategories from "@/components/publications/PublicationCategories";
import PublicationsClosing from "@/components/publications/PublicationsClosing";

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
      <PublicationCategories />
      <PublicationsClosing />
    </>
  );
}
