import ProjectsHero from "@/components/projects/story/ProjectsHero";
import ProjectDomains from "@/components/projects/story/ProjectDomains";
import ProjectWorkflow from "@/components/projects/story/ProjectWorkflow";
import ProjectsIntro from "@/components/projects/story/ProjectsIntro";
import "../projects-story.css";

export const metadata = {
  title: "Ongoing Projects | APRF",
  description:
    "Explore ongoing research projects and initiatives of Apex Policy Research Foundation.",
};

/*
 * Projects first, then context: hero, project portfolio, how we carry out
 * each project, about our ongoing work. Shares its sections with the
 * Completed Projects page; content in projectPages.ts.
 */
export default function OngoingProjectsPage() {
  return (
    <>
      <ProjectsHero page="ongoing" />
      <ProjectDomains page="ongoing" />
      <ProjectWorkflow page="ongoing" />
      <ProjectsIntro page="ongoing" />
    </>
  );
}
