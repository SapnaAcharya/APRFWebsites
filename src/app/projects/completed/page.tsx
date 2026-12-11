import ProjectsHero from "@/components/projects/story/ProjectsHero";
import ProjectDomains from "@/components/projects/story/ProjectDomains";
import ProjectWorkflow from "@/components/projects/story/ProjectWorkflow";
import ProjectsIntro from "@/components/projects/story/ProjectsIntro";
import "../projects-story.css";

export const metadata = {
  title: "Completed Projects | APRF",
  description:
    "Explore completed research projects and initiatives of Apex Policy Research Foundation.",
};

/*
 * Projects first, then context: hero, project archive, how our projects
 * are completed, about our completed work. Same sections and order as the
 * Ongoing Projects page; content in projectPages.ts.
 */
export default function CompletedProjectsPage() {
  return (
    <>
      <ProjectsHero page="completed" />
      <ProjectDomains page="completed" />
      <ProjectWorkflow page="completed" />
      <ProjectsIntro page="completed" />
    </>
  );
}
