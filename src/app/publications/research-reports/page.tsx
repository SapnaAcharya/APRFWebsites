import ResearchReportsHero from "@/components/publications/research-reports/ResearchReportsHero";
import ResearchReportsIntroduction from "@/components/publications/research-reports/ResearchReportsIntroduction";
import ResearchReportLibrary from "@/components/publications/research-reports/ResearchReportLibrary";

export const metadata = {
  title: "Research Reports | APRF",
  description: "Explore research reports from Apex Policy Research Foundation.",
};

export default function ResearchReportsPage() {
  return (
    <>
      <ResearchReportsHero />
      <ResearchReportsIntroduction />
      <ResearchReportLibrary />
    </>
  );
}
