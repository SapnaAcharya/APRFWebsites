
import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsIntroduction from "@/components/projects/ProjectsIntroduction";
import ProjectCategories from "@/components/projects/ProjectCategories";

export const metadata = {
  title: "Projects | APRF",
  description:
    "Explore the projects and initiatives of Apex Policy Research Foundation.",
};

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHero />
      <ProjectsIntroduction />
      <ProjectCategories />
    </>
  );
}
