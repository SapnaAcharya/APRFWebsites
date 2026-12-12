import StudyReportsHero from "@/components/publications/study-reports-and-blogs/StudyReportsHero";
import StudyReportsIntroduction from "@/components/publications/study-reports-and-blogs/StudyReportsIntroduction";
import StudyReportsContentTypes from "@/components/publications/study-reports-and-blogs/StudyReportsContentTypes";
import DomainStrip from "@/components/publications/graphics/DomainStrip";
import StudyReportsLibrary from "@/components/publications/study-reports-and-blogs/StudyReportsLibrary";

export const metadata = {
  title: "Study Reports and Blogs | APRF",
  description:
    "Explore study reports, research analysis, and accessible discussions across economic, social, and environmental policy domains.",
};

export default function StudyReportsAndBlogsPage() {
  return (
    <>
      <StudyReportsHero />
      <StudyReportsIntroduction />
      <StudyReportsContentTypes />
      <DomainStrip
        label="RESEARCH THEMES"
        heading="Exploring the Issues That Shape Development."
        description="Study reports and blogs can address interconnected challenges across economic, social, and environmental development."
        categories={["study-reports", "blogs"]}
      />
      <StudyReportsLibrary />
    </>
  );
}