import {
  Activity,
  BookOpen,
  Droplet,
  Droplets,
  GraduationCap,
  HeartPulse,
  Hospital,
  Landmark,
  Leaf,
  Stethoscope,
  Users,
  Wrench,
  type LucideIcon,
} from "lucide-react";

/*
 * The three social research areas, shared by the step-2 street panels
 * (SocialPerspective) and the areas section (SocialPolicyArea).
 * Titles are APRF's official area titles. Descriptions and focus points are
 * the wording the page already used (moved here from SocialPolicyArea.tsx,
 * unchanged); the official domain document lists titles only.
 * `id` keeps the anchors stable: #social-area-education, etc.
 */
export interface SocialArea {
  id: string;
  number: string;
  title: string;
  description: string;
  focus: { text: string; icon: LucideIcon }[];
  icon: LucideIcon;
}

export const socialAreas: SocialArea[] = [
  {
    id: "education",
    number: "01",
    title: "Education Policy",
    description:
      "Explore policy perspectives on education systems, access to learning, educational quality, and the role of education in creating inclusive opportunities.",
    focus: [
      { text: "Access to inclusive and equitable education", icon: Users },
      { text: "Education quality and learning outcomes", icon: GraduationCap },
      { text: "Education systems and policy development", icon: Landmark },
    ],
    icon: BookOpen,
  },
  {
    id: "healthcare",
    number: "02",
    title: "Healthcare Policy",
    description:
      "Examine policy approaches to healthcare access, health system development, service delivery, and the factors that influence population health and wellbeing.",
    focus: [
      { text: "Access to quality healthcare services", icon: Stethoscope },
      { text: "Healthcare systems and service delivery", icon: Hospital },
      { text: "Public health policy and wellbeing", icon: Activity },
    ],
    icon: HeartPulse,
  },
  {
    id: "water-sanitation",
    number: "03",
    title: "Water and Sanitation Policy",
    description:
      "Consider policy perspectives on safe water access, sanitation services, sustainable resource management, and the importance of public health and environmental wellbeing.",
    focus: [
      { text: "Safe and reliable water access", icon: Droplet },
      { text: "Sanitation services and infrastructure", icon: Wrench },
      { text: "Sustainable water resource management", icon: Leaf },
    ],
    icon: Droplets,
  },
];

export const socialAreaAnchor = (id: string) => `social-area-${id}`;

