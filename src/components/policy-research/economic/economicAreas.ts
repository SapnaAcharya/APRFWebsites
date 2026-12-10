import {
  Landmark,
  Factory,
  Users,
  Lightbulb,
  Network,
  type LucideIcon,
} from "lucide-react";

/*
 * APRF's five economic policy research areas.
 * `description` is APRF's official wording; do not edit.
 */
export interface EconomicArea {
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  icon: LucideIcon;
}

export const economicAreas: EconomicArea[] = [
  {
    number: "01",
    title: "Fiscal & Monetary Policy",
    shortTitle: "Fiscal & Monetary",
    description:
      "Tracking macroeconomic stability by analyzing federal budget allocations, public debt sustainability, revenue mobilization, tax reforms, and central bank directives to stabilize inflation and stimulate inclusive economic growth in Nepal.",
    icon: Landmark,
  },
  {
    number: "02",
    title: "Industrial, Investment & Trade Policy",
    shortTitle: "Industry & Trade",
    description:
      "Formulating strategies to boost domestic manufacturing, developing Special Economic Zones (SEZs), addressing Nepal's massive trade deficit, enhancing the ease of doing business, attracting Foreign Direct Investment (FDI) and maximizing preferential trade agreements.",
    icon: Factory,
  },
  {
    number: "03",
    title: "Labor, Employment & Migration Policy",
    shortTitle: "Labor & Migration",
    description:
      "Addressing the domestic employment landscape, creating domestic jobs to counter youth out-migration, minimum wage structures, regulating foreign employment frameworks, including making strategies for effective remittance utilization.",
    icon: Users,
  },
  {
    number: "04",
    title: "Digital Economy & Innovation Policy",
    shortTitle: "Digital Economy",
    description:
      "Broadening digital financial inclusion and bringing the unbanked populations into the formal economy, expanding IT services as a major export driver, regulating e-commerce and artificial intelligence (AI), supporting the Digital Nepal Framework and accelerating Nepal's transition toward a knowledge-based economy.",
    icon: Lightbulb,
  },
  {
    number: "05",
    title: "Fiscal Federalism",
    shortTitle: "Fiscal Federalism",
    description:
      "Assessing intergovernmental fiscal transfers, revenue-sharing models, provincial and local resource mobilization, and the institutional capacities of sub-national governments under Nepal's federal structure.",
    icon: Network,
  },
];
