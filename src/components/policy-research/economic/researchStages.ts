import {
  Search,
  Database,
  ChartNoAxesCombined,
  Lightbulb,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";

/*
 * Research in Action: the page's illustrative five-stage research journey
 * (shown by ResearchJourney.tsx). Wording awaiting APRF approval; it is not
 * part of the official domain document.
 */
export interface ResearchStage {
  number: string;
  title: string;
  subtitle: string;
  description: string;
  activities: string[];
  outcome: string;
  icon: LucideIcon;
}

export const researchStages: ResearchStage[] = [
  {
    number: "01",
    title: "Identify Economic Challenges",
    subtitle: "Understanding the questions",
    description:
      "Begin by understanding the economic issues, policy questions and development priorities that require closer examination.",
    activities: [
      "Identify relevant economic issues",
      "Understand the policy context",
      "Define research questions",
    ],
    outcome: "Clearly defined research questions",
    icon: Search,
  },
  {
    number: "02",
    title: "Gather Relevant Evidence",
    subtitle: "Building an evidence base",
    description:
      "Identify relevant information and existing knowledge that can help explain the economic issue being examined.",
    activities: [
      "Review relevant research and publications",
      "Identify available economic data",
      "Consider relevant stakeholder perspectives",
    ],
    outcome: "Relevant evidence and research material",
    icon: Database,
  },
  {
    number: "03",
    title: "Analyse Policy Context",
    subtitle: "Examining the wider picture",
    description:
      "Explore the policy environment, institutional arrangements and economic relationships associated with the research question.",
    activities: [
      "Examine relevant policy frameworks",
      "Explore institutional relationships",
      "Analyse available evidence",
    ],
    outcome: "Structured analysis of the policy context",
    icon: ChartNoAxesCombined,
  },
  {
    number: "04",
    title: "Develop Policy Insights",
    subtitle: "Connecting findings with options",
    description:
      "Organise research findings and consider potential policy options in response to the issues being examined.",
    activities: [
      "Organise research findings",
      "Identify possible policy options",
      "Develop evidence-informed insights",
    ],
    outcome: "Research insights and potential policy options",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Decision-Making",
    subtitle: "Communicating research insights",
    description:
      "Present research findings in accessible formats to contribute to informed policy discussion and decision-making.",
    activities: [
      "Communicate research findings",
      "Support informed policy discussions",
      "Share relevant research outputs",
    ],
    outcome: "Accessible research insights for decision-makers",
    icon: MessagesSquare,
  },
];
