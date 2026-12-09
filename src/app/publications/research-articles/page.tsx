import ResearchArticlesHero from "@/components/publications/research-articles/ResearchArticlesHero";
import ResearchArticlesIntroduction from "@/components/publications/research-articles/ResearchArticlesIntroduction";
import ResearchArticlesLibrary from "@/components/publications/research-articles/ResearchArticlesLibrary";
import ResearchArticlesClosing from "@/components/publications/research-articles/ResearchArticlesClosing";

export const metadata = {
  title: "Research Articles | APRF",
  description:
    "Explore research articles, analytical perspectives, and scholarly contributions from Apex Policy Research Foundation.",
};

export default function ResearchArticlesPage() {
  return (
    <>
      <ResearchArticlesHero />
      <ResearchArticlesIntroduction />
      <ResearchArticlesLibrary />
      <ResearchArticlesClosing />
    </>
  );
}