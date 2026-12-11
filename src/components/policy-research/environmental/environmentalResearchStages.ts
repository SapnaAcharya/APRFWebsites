import { CloudSun, FileSearch, Lightbulb, Search, Sprout, type LucideIcon } from "lucide-react";

/*
 * Our Research Journey: the page's illustrative five-stage research journey
 * (shown by EnvironmentalResearchJourney.tsx). Wording moved here unchanged
 * from the earlier stepper in EnvironmentalPolicyApproach.tsx; it is not part
 * of the official domain document and awaits APRF approval.
 */
export interface EnvironmentalResearchStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
  icon: LucideIcon;
}

export const environmentalResearchStages: EnvironmentalResearchStage[] = [
  {
    number: "01",
    title: "Identify Environmental Challenges",
    subtitle: "Understand the context",
    description:
      "Explore environmental challenges and understand the social, economic, and institutional contexts in which they emerge.",
    activities: [
      "Identify relevant environmental concerns",
      "Understand affected communities and sectors",
      "Explore existing policy and institutional contexts",
    ],
    icon: Search,
  },
  {
    number: "02",
    title: "Gather Relevant Evidence",
    subtitle: "Build an evidence base",
    description:
      "Bring together relevant information and research materials to develop a clearer understanding of environmental issues and their wider implications.",
    activities: [
      "Review relevant research and publications",
      "Identify available environmental information",
      "Consider stakeholder perspectives",
    ],
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Analyse Policy Context",
    subtitle: "Examine policy responses",
    description:
      "Consider existing policy approaches, institutional arrangements, and implementation challenges related to environmental sustainability.",
    activities: [
      "Review relevant policies and frameworks",
      "Examine institutional and implementation gaps",
      "Consider national and international perspectives",
    ],
    icon: CloudSun,
  },
  {
    number: "04",
    title: "Develop Policy Insights",
    subtitle: "Explore practical perspectives",
    description:
      "Use the available evidence and policy analysis to identify potential opportunities and develop informed policy perspectives.",
    activities: [
      "Identify potential policy options",
      "Consider environmental and development priorities",
      "Develop evidence-informed recommendations",
    ],
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Sustainable Development",
    subtitle: "Connect insights with action",
    description:
      "Present research insights in accessible ways that can contribute to policy discussions, institutional learning, and sustainable development.",
    activities: [
      "Communicate research findings",
      "Support informed policy dialogue",
      "Encourage collaboration and knowledge sharing",
    ],
    icon: Sprout,
  },
];
