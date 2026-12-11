import { BookOpen, FileSearch, Lightbulb, Search, Users, type LucideIcon } from "lucide-react";

/*
 * Our Research Approach: the page's illustrative five-stage research journey
 * (shown by SocialResearchJourney.tsx). Wording moved here unchanged from the
 * earlier stepper in SocialPolicyApproach.tsx; it is not part of the official
 * domain document and awaits APRF approval.
 */
export interface SocialResearchStage {
  number: string;
  title: string;
  description: string;
  details: string;
  focus: string[];
  icon: LucideIcon;
}

export const socialResearchStages: SocialResearchStage[] = [
  {
    number: "01",
    title: "Identify Social Development Challenges",
    description:
      "Understand the social issues and development challenges affecting people and communities.",
    details:
      "Explore challenges and policy questions across education, healthcare, water and sanitation. Consider the needs of different communities and the factors that influence access to essential services.",
    focus: ["Education access and quality", "Healthcare accessibility", "Water and sanitation services"],
    icon: Search,
  },
  {
    number: "02",
    title: "Gather Relevant Evidence",
    description: "Collect relevant information to understand existing conditions and policy gaps.",
    details:
      "Bring together relevant research, reports, available data and stakeholder perspectives to build a clearer understanding of social development issues.",
    focus: [
      "Review existing research and reports",
      "Examine available social indicators",
      "Consider community perspectives",
    ],
    icon: FileSearch,
  },
  {
    number: "03",
    title: "Analyse the Policy Context",
    description: "Examine existing policies, institutional arrangements and implementation challenges.",
    details:
      "Assess how policies address social development needs, identify potential gaps and examine the roles of institutions involved in delivering essential services.",
    focus: ["Review policy frameworks", "Understand institutional responsibilities", "Identify implementation gaps"],
    icon: BookOpen,
  },
  {
    number: "04",
    title: "Develop Policy Insights",
    description: "Translate research and analysis into practical policy perspectives.",
    details:
      "Develop evidence-informed insights that can contribute to discussions about improving social services, strengthening institutions and addressing inequalities.",
    focus: [
      "Identify potential policy responses",
      "Consider inclusive development",
      "Develop practical recommendations",
    ],
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Inform Inclusive Development",
    description: "Support informed dialogue and decision-making for stronger social systems.",
    details:
      "Present research insights in accessible formats and encourage constructive engagement among policymakers, institutions, researchers and communities.",
    focus: [
      "Support policy discussions",
      "Encourage stakeholder engagement",
      "Promote inclusive development perspectives",
    ],
    icon: Users,
  },
];
