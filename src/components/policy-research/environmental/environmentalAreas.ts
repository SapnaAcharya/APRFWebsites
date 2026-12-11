import {
  Building2,
  CloudSun,
  Factory,
  HeartPulse,
  Landmark,
  Leaf,
  Recycle,
  ShieldCheck,
  Sprout,
  Trash2,
  TreePine,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";

/*
 * The three environmental research areas, shared by the step-2 valley
 * (EnvironmentalValley) and the areas section (EnvironmentalPolicyAreas).
 * Titles are APRF's official area titles. Descriptions and focus points are
 * the wording the page's accordion already used (moved here from
 * EnvironmentalPolicyAreas.tsx, unchanged); the official domain document
 * lists titles only. `id` keeps the anchors stable:
 * #environmental-area-climate-action, etc.
 */
export interface EnvironmentalArea {
  id: string;
  number: string;
  title: string;
  shortDescription: string;
  expandedDescription: string;
  focus: { text: string; icon: LucideIcon }[];
  icon: LucideIcon;
}

export const environmentalAreas: EnvironmentalArea[] = [
  {
    id: "climate-action",
    number: "01",
    title: "Climate Action",
    shortDescription:
      "Exploring policy perspectives on climate challenges, environmental resilience, and sustainable development.",
    expandedDescription:
      "Climate Action focuses on understanding the policy dimensions of climate-related challenges and the approaches that can support preparedness, adaptation, and environmental resilience.",
    focus: [
      { text: "Climate policy and governance", icon: Landmark },
      { text: "Climate adaptation and resilience", icon: ShieldCheck },
      { text: "Environmental sustainability", icon: TreePine },
    ],
    icon: CloudSun,
  },
  {
    id: "green-economy",
    number: "02",
    title: "Green Economy",
    shortDescription:
      "Examining the relationship between economic development, environmental sustainability, and responsible resource use.",
    expandedDescription:
      "Green Economy explores policy perspectives that connect economic activities with environmental responsibility, sustainable resource use, and long-term development.",
    focus: [
      { text: "Sustainable economic development", icon: TrendingUp },
      { text: "Green growth and resource efficiency", icon: Sprout },
      { text: "Environmentally responsible development", icon: Building2 },
    ],
    icon: Leaf,
  },
  {
    id: "pollution-waste",
    number: "03",
    title: "Pollution Control and Waste Management",
    shortDescription:
      "Exploring policy approaches to pollution prevention, effective waste management, and healthier environments.",
    expandedDescription:
      "Pollution Control and Waste Management examines policy issues related to environmental pollution, waste management systems, and approaches that support cleaner and healthier communities.",
    focus: [
      { text: "Pollution prevention and control", icon: Factory },
      { text: "Waste management systems", icon: Trash2 },
      { text: "Environmental quality and public well-being", icon: HeartPulse },
    ],
    icon: Recycle,
  },
];

export const environmentalAreaAnchor = (id: string) => `environmental-area-${id}`;
