
import CompletedProjectsHero from "@/components/projects/CompletedProjectsHero";
import CompletedProjectsIntroduction from "@/components/projects/CompletedProjectsIntroduction";
import CompletedProjectList from "@/components/projects/CompletedProjectList";
import CompletedProjectsClosing from "@/components/projects/CompletedProjectsClosing";

export const metadata = {
  title: "Completed Projects | APRF",
  description:
    "Explore completed research projects and initiatives of Apex Policy Research Foundation.",
};

export default function CompletedProjectsPage() {
  return (
    <>
      <CompletedProjectsHero />
      <CompletedProjectsIntroduction />
      <CompletedProjectList />
      <CompletedProjectsClosing />
    </>
  );
}
