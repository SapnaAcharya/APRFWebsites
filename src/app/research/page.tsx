
import ResearchHero from "@/components/research/ResearchHero";
import ResearchIntroduction from "@/components/research/ResearchIntroduction";
import ResearchDomains from "@/components/research/ResearchDomains";
import ResearchApproach from "@/components/research/ResearchApproach";
import ResearchClosing from "@/components/research/ResearchClosing";

export const metadata = {
  title: "Research Areas | APRF",
  description:
    "Explore the research domains and policy-focused work of Apex Policy Research Foundation.",
};

export default function ResearchPage() {
  return (
    <>
      <ResearchHero />
      <ResearchIntroduction />
      <ResearchDomains />
      <ResearchApproach />
      <ResearchClosing />
    </>
  );
}
