import StudyReportsHero from "@/components/publications/study-reports-and-blogs/StudyReportsHero";
import StudyReportsIntroduction from "@/components/publications/study-reports-and-blogs/StudyReportsIntroduction";
import StudyReportsContentTypes from "@/components/publications/study-reports-and-blogs/StudyReportsContentTypes";
import StudyReportsThemes from "@/components/publications/study-reports-and-blogs/StudyReportsThemes";
import StudyReportsLibrary from "@/components/publications/study-reports-and-blogs/StudyReportsLibrary";
import StudyReportsClosing from "@/components/publications/study-reports-and-blogs/StudyReportsClosing";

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
      <StudyReportsThemes />
      <StudyReportsLibrary />
      <StudyReportsClosing />
    </>
  );
}