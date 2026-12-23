import {
  Banknote,
  Briefcase,
  Building2,
  Coins,
  Cpu,
  Factory,
  Globe,
  Handshake,
  Landmark,
  Lightbulb,
  Network,
  Scale,
  Ship,
  TrendingUp,
  Users,
  Zap,
  type LucideIcon,
} from "lucide-react";
import type { ForceIcon } from "@/lib/forces-graphic";

/* The approved icons of the "Interconnected policy decisions" nodes, by the
   names stored in SiteContent (FORCE_ICONS in src/lib/forces-graphic.ts).
   Used by the graphic (PerspectiveStory.tsx) and the admin icon choice. */
export const FORCE_ICON: Record<ForceIcon, LucideIcon> = {
  landmark: Landmark,
  factory: Factory,
  ship: Ship,
  users: Users,
  cpu: Cpu,
  network: Network,
  banknote: Banknote,
  coins: Coins,
  building: Building2,
  briefcase: Briefcase,
  globe: Globe,
  "trending-up": TrendingUp,
  scale: Scale,
  handshake: Handshake,
  lightbulb: Lightbulb,
  zap: Zap,
};
