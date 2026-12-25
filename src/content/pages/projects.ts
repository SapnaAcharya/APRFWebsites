import { projectPages } from "@/components/projects/story/projectPages";

/*
 * Default wording for the Projects pages. The landing page (/projects) is
 * below (copied word for word from its components); the Ongoing and
 * Completed pages keep theirs in src/components/projects/story/projectPages.ts
 * (with their icons and photos). Admins edit both in Admin → Page wording →
 * Projects; saved edits are stored as SiteContent "page.projects.<path>",
 * e.g. "page.projects.ongoing.hero.title", and replace these.
 * Text markers: *text* = accent colour.
 */
export const PROJECTS_TEXT_PREFIX = "page.projects";

export const projectsLandingText = {
  hero: {
    label: "RESEARCH. COLLABORATION. DEVELOPMENT.",
    heading: "Turning Research *Into Real-World Impact.*",
    description:
      "APRF collaborates with governments, development agencies, academic institutions, and the private sector to transform empirical research into measurable policy impact. Review our ongoing and completed projects, field and feasibility studies, policy evaluations, and capacity building addressing critical economic, social, and environmental challenges in Nepal and beyond.",
    primaryAction: "Explore Our Projects",
    secondaryAction: "Connect With APRF",
    caption: "PROJECTS & INITIATIVES",
    scrollLabel: "DISCOVER OUR WORK",
  },
  intro: {
    label: "ABOUT OUR PROJECTS",
    heading: "Connecting Research *With Development Priorities.*",
    lead: "Research becomes more meaningful when it contributes to understanding real-world challenges and informing development priorities.",
    description:
      "The Projects section presents APRF's ongoing and completed initiatives. It provides a space to explore project objectives, areas of focus, activities and documented outcomes as verified project information becomes available.",
    link: "Explore Project Initiatives",
    imageLabel: "RESEARCH & DEVELOPMENT",
    imageCaption: "Ideas. Engagement. Progress.",
    sideNote: "Exploring initiatives through research, collaboration and informed perspectives.",
    themes: [
      {
        title: "Research & Evidence",
        description: "Connect research and evidence with relevant development questions and policy priorities.",
      },
      {
        title: "Collaboration",
        description: "Recognize the importance of engagement among institutions, experts and communities.",
      },
      {
        title: "Practical Perspectives",
        description: "Explore ideas and perspectives that can inform policy discussions and development initiatives.",
      },
    ],
  },
  categories: {
    label: "OUR PROJECTS",
    heading: "Explore Our *Project Portfolio*",
    description: "Browse our project portfolio through two categories, bringing together ongoing initiatives and completed work.",
    cardLabel: "PROJECT CATEGORY",
    cards: [
      {
        title: "Ongoing Projects",
        description:
          "Explore research projects and initiatives currently being undertaken by the Apex Policy Research Foundation.",
        link: "Explore ongoing work",
      },
      {
        title: "Completed Projects",
        description:
          "Discover completed research projects and initiatives that contribute to policy understanding and development.",
        link: "Explore completed work",
      },
    ],
  },
};

export type ProjectsLandingText = typeof projectsLandingText;

/** Everything the admin can edit for Projects, under PROJECTS_TEXT_PREFIX. */
export const projectsText = {
  landing: projectsLandingText,
  ongoing: projectPages.ongoing,
  completed: projectPages.completed,
};
