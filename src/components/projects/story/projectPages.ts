import {
  BarChart3,
  BookOpen,
  BookOpenCheck,
  ClipboardList,
  FileCheck2,
  FileSearch,
  Lightbulb,
  Megaphone,
  Users,
  type LucideIcon,
} from "lucide-react";

/*
 * Content for the Ongoing and Completed Projects pages. Both pages share
 * one layout and order (hero, projects by domain, the project workflow,
 * about the work; components in this folder) and one stylesheet
 * (src/app/projects/projects-story.css); only the words and pictures here
 * differ. Components pick a page by its key, so icons never have to cross
 * from server to client.
 *
 * Wording: section texts are kept from each page's earlier version. Hero
 * subtitles are condensed from the earlier hero paragraphs, and the project
 * workflow is illustrative; both await APRF approval. No project facts
 * appear.
 */
export type ProjectPageKey = "ongoing" | "completed";

export interface WorkflowStage {
  title: string;
  text: string;
  produces: string;
  icon: LucideIcon;
}

export interface ProjectPage {
  hero: {
    crumb: string;
    label: string;
    title: string;
    subtitle: string;
    image: string;
    imagePosition: string;
    primary: string;
    /** the link back to the Projects page, in the breadcrumb */
    parentCrumb: string;
    secondary: string;
  };
  domains: {
    label: string;
    heading: string;
    text: string;
    slotTitle: string;
    slotText: string;
    note: string;
    /** the green word after the heading */
    headingAccent: string;
    /** the three domain group titles, in the order economic, social, environmental */
    domainTitles: string[];
    otherTitle: string;
    areaLink: string;
    stage: string;
    of: string;
    viewProject: string;
    exploreArea: string;
    contactLink: string;
  };
  /** How a project moves through its stages, worded for this page */
  workflow: {
    label: string;
    heading: [string, string];
    text: string;
    stages: WorkflowStage[];
    /** label above each stage's last line */
    footLabel: string;
    finish: { title: string; text: string; link: { label: string; href: string } };
  };
  intro: {
    label: string;
    heading: [string, string];
    step: string;
    strands: { icon: LucideIcon; title: string; text: string }[];
    goal: { small: string; text: string };
    caption: string;
  };
}

/*
 * One project workflow, five stages, told two ways: the Ongoing page in the
 * present ("we define...", and what visitors can follow at each stage), the
 * Completed page as done (and what each stage produced).
 */
const ONGOING_STAGES: WorkflowStage[] = [
  {
    title: "Planning and Scoping",
    text: "We define the research question, objectives and approach.",
    produces: "Project scope and objectives",
    icon: ClipboardList,
  },
  {
    title: "Evidence Gathering",
    text: "We collect data and review relevant research and information.",
    produces: "Research under way",
    icon: FileSearch,
  },
  {
    title: "Analysis",
    text: "We examine the evidence and the policy context it relates to.",
    produces: "Emerging insights",
    icon: BarChart3,
  },
  {
    title: "Reporting and Review",
    text: "We prepare the research report and review it with stakeholders.",
    produces: "Report under review",
    icon: FileCheck2,
  },
  {
    title: "Sharing the Results",
    text: "We publish the results and share them with policymakers and the public.",
    produces: "Results published",
    icon: Megaphone,
  },
];

const COMPLETION_STAGES: WorkflowStage[] = [
  {
    title: "Planning and Scoping",
    text: "The research question, objectives and approach were defined.",
    produces: "Research plan",
    icon: ClipboardList,
  },
  {
    title: "Evidence Gathering",
    text: "Data was collected and relevant research and information reviewed.",
    produces: "Data and literature review",
    icon: FileSearch,
  },
  {
    title: "Analysis",
    text: "The evidence and its policy context were examined.",
    produces: "Research findings",
    icon: BarChart3,
  },
  {
    title: "Reporting and Review",
    text: "The research report was prepared and reviewed with stakeholders.",
    produces: "Final report",
    icon: FileCheck2,
  },
  {
    title: "Sharing the Results",
    text: "The results were published and shared with policymakers and the public.",
    produces: "Publications and policy briefs",
    icon: Megaphone,
  },
];

export const projectPages: Record<ProjectPageKey, ProjectPage> = {
  ongoing: {
    hero: {
      crumb: "Ongoing Projects",
      label: "Current Research Initiatives",
      title: "Ongoing Projects",
      subtitle: "Research in progress, turning evidence into policy understanding and sustainable development.",
      image: "/images/hero/about/intro.jpg",
      imagePosition: "50% 62%",
      primary: "Explore Ongoing Projects",
      parentCrumb: "Projects",
      secondary: "Connect With APRF",
    },
    domains: {
      label: "Project portfolio",
      heading: "Current",
      text: "Ongoing projects will be published here, organised by research domain, as verified project details become available.",
      slotTitle: "Project details coming soon",
      slotText: "Verified projects will be listed here.",
      note: "For enquiries about research initiatives and project collaborations, please",
      headingAccent: "Projects.",
      domainTitles: ["Economic Policy Research", "Social Policy Research", "Environmental Policy Research"],
      otherTitle: "Other projects",
      areaLink: "About this research area",
      stage: "Stage",
      of: "of",
      viewProject: "View project",
      exploreArea: "Explore the research area",
      contactLink: "get in touch with APRF",
    },
    workflow: {
      label: "How we carry out our projects",
      heading: ["How We Work", "on Each Project."],
      text: "Every ongoing project moves through the same stages. Each project in the portfolio above will show the stage it has reached and what has been shared so far.",
      stages: ONGOING_STAGES,
      footLabel: "What you can follow",
      finish: {
        title: "Then listed as completed",
        text: "Once its results are shared, the project moves to",
        link: { label: "Completed Projects", href: "/projects/completed" },
      },
    },
    intro: {
      label: "About our ongoing work",
      heading: ["Research That Responds to", "Emerging Challenges."],
      step: "Our ongoing work brings together",
      strands: [
        { icon: BookOpen, title: "Research and Evidence", text: "Research activities that examine development challenges and policy questions." },
        { icon: Lightbulb, title: "Policy Insights", text: "Research intended to contribute evidence and perspectives to policy discussions." },
        { icon: Users, title: "Collaboration", text: "Engagement and knowledge exchange among relevant institutions and stakeholders." },
      ],
      goal: { small: "connecting", text: "Evidence with development questions" },
      caption: "Through research, policy engagement, and collaboration, these initiatives can help connect evidence with important development questions.",
    },
  },

  completed: {
    hero: {
      crumb: "Completed Projects",
      label: "Completed Research Initiatives",
      title: "Completed Projects",
      subtitle: "Research completed, with documented work and contributions to policy understanding.",
      image: "/images/hero/hero.webp",
      imagePosition: "50% 55%",
      primary: "Explore Completed Projects",
      parentCrumb: "Projects",
      secondary: "Connect With APRF",
    },
    domains: {
      label: "Project archive",
      heading: "Completed",
      text: "Completed projects will be published here, organised by research domain, as verified project details become available.",
      slotTitle: "Project archive coming soon",
      slotText: "Verified completed projects will be listed here.",
      note: "For information about completed research and available publications, please",
      headingAccent: "Projects.",
      domainTitles: ["Economic Policy Research", "Social Policy Research", "Environmental Policy Research"],
      otherTitle: "Other projects",
      areaLink: "About this research area",
      stage: "Stage",
      of: "of",
      viewProject: "View project",
      exploreArea: "Explore the research area",
      contactLink: "get in touch with APRF",
    },
    workflow: {
      label: "How our projects are completed",
      heading: ["From Start", "to Completion."],
      text: "Every completed project went through the same stages. Each project in the archive above will show what each stage produced.",
      stages: COMPLETION_STAGES,
      footLabel: "Produces",
      finish: {
        title: "Completed and documented",
        text: "The project, its findings and its outputs are recorded in the archive above. Projects still under way are listed in",
        link: { label: "Ongoing Projects", href: "/projects/ongoing" },
      },
    },
    intro: {
      label: "About our completed work",
      heading: ["Research Contributions.", "Documented and Shared."],
      step: "Our completed work brings together",
      strands: [
        { icon: FileCheck2, title: "Documented Work", text: "Completed projects presented through verified descriptions, records, and relevant project documentation." },
        { icon: BookOpenCheck, title: "Research Outputs", text: "Available reports, publications, and other documented research outputs." },
        { icon: Lightbulb, title: "Policy Perspectives", text: "Relevant insights and perspectives supported by the completed research." },
      ],
      goal: { small: "shared as", text: "Knowledge that matters" },
      caption: "The completed projects portfolio provides an overview of research initiatives that have reached completion, presenting project information, objectives, and documented outputs in an accessible format.",
    },
  },
};
