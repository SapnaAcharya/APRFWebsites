import ProjectsHero from "@/components/projects/ProjectsHero";
import ProjectsIntroduction from "@/components/projects/ProjectsIntroduction";
import ProjectCategories from "@/components/projects/ProjectCategories";
import { PROJECTS_TEXT_PREFIX, projectsLandingText } from "@/content/pages/projects";
import { getPageText } from "@/lib/db/page-text";
import { pageMetadata } from "@/lib/db/seo";
import { getProjectPageSettings } from "@/lib/db/project-page-settings";

export function generateMetadata() {
  return pageMetadata("/projects");
}

export default async function ProjectsPage() {
  const [text, settings] = await Promise.all([getPageText(`${PROJECTS_TEXT_PREFIX}.landing`, projectsLandingText), getProjectPageSettings()]);
  const page = settings.pages.landing;
  const sections = { hero: <ProjectsHero text={text.hero} />, intro: <ProjectsIntroduction text={text.intro} />, categories: <ProjectCategories text={text.categories} /> };

  return (
    <>
      <div className="project-page-sections" data-project-motion={page.motion}>
        {page.order.filter((key) => !page.hidden.includes(key)).map((key) => <div className="project-page-section" key={key}>{sections[key]}</div>)}
      </div>
    </>
  );
}
