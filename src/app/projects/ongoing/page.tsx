import ProjectsHero from "@/components/projects/story/ProjectsHero";
import ProjectDomains from "@/components/projects/story/ProjectDomains";
import ProjectWorkflow from "@/components/projects/story/ProjectWorkflow";
import ProjectsIntro from "@/components/projects/story/ProjectsIntro";
import { getImageSlots, getSiteContent } from "@/lib/db/queries";
import { getProjects } from "@/lib/db/projects";
import "../projects-story.css";
import { pageMetadata } from "@/lib/db/seo";
import { getProjectPageSettings } from "@/lib/db/project-page-settings";

export function generateMetadata() {
  return pageMetadata("/projects/ongoing");
}

/*
 * Projects first, then context: hero, project portfolio, how we carry out
 * each project, about our ongoing work. Shares its sections with the
 * Completed Projects page; content in projectPages.ts.
 */
export default async function OngoingProjectsPage() {
  // wording edits (Admin → Page wording → Projects); defaults in projectPages.ts
  const [saved, projects, slots, settings] = await Promise.all([
    getSiteContent("page.projects.ongoing."),
    getProjects("ONGOING"),
    // banner photo: Admin → Projects → Page banners
    getImageSlots(),
    getProjectPageSettings(),
  ]);
  const page = settings.pages.ongoing;
  const sections = {
    hero: <ProjectsHero page="ongoing" saved={saved} photo={slots["projects.ongoing.hero"]} />,
    projects: <ProjectDomains page="ongoing" saved={saved} projects={projects} domainPhotos={{ economic: slots["home.research.economic"].src, social: slots["home.research.social"].src, environmental: slots["home.research.environmental"].src }} />,
    workflow: <ProjectWorkflow page="ongoing" saved={saved} />,
    intro: <ProjectsIntro page="ongoing" saved={saved} />,
  };

  return (
    <>
      <div className="project-page-sections" data-project-motion={page.motion}>
        {page.order.filter((key) => !page.hidden.includes(key)).map((key) => <div className="project-page-section" key={key}>{sections[key as keyof typeof sections]}</div>)}
      </div>
    </>
  );
}
