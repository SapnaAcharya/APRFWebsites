import ResearchReportsHero from "@/components/publications/research-reports/ResearchReportsHero";
import ResearchReportsIntroduction from "@/components/publications/research-reports/ResearchReportsIntroduction";
import ResearchReportLibrary from "@/components/publications/research-reports/ResearchReportLibrary";
import ResearchReportsClosing from "@/components/publications/research-reports/ResearchReportsClosing";

export const metadata = {
  title: "Research Reports | APRF",
  description:
    "Explore research reports, detailed analysis, and knowledge resources from Apex Policy Research Foundation.",
};

export default function ResearchReportsPage() {
  return (
    <>
      <ResearchReportsHero />
      <ResearchReportsIntroduction />
      <ResearchReportLibrary />
      <ResearchReportsClosing />
    </>
  );
}