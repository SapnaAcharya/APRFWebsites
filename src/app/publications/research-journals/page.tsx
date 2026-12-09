import ResearchJournalsHero from "@/components/publications/research-journals/ResearchJournalsHero";
import ResearchJournalsIntroduction from "@/components/publications/research-journals/ResearchJournalsIntroduction";
import ResearchJournalLibrary from "@/components/publications/research-journals/ResearchJournalLibrary";
import ResearchJournalsClosing from "@/components/publications/research-journals/ResearchJournalsClosing";

export const metadata = {
  title: "Research Journals | APRF",
  description:
    "Explore research journals and scholarly knowledge resources from Apex Policy Research Foundation.",
};

export default function ResearchJournalsPage() {
  return (
    <>
      <ResearchJournalsHero />
      <ResearchJournalsIntroduction />
      <ResearchJournalLibrary />
      <ResearchJournalsClosing />
    </>
  );
}