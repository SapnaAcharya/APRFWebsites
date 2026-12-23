import {
  Activity,
  BookOpen,
  Briefcase,
  BriefcaseBusiness,
  Building2,
  CircleDot,
  CloudSun,
  Coins,
  Cpu,
  Droplet,
  Droplets,
  Factory,
  Globe,
  GraduationCap,
  HandCoins,
  HeartPulse,
  Home,
  Hospital,
  Landmark,
  Leaf,
  Lightbulb,
  Mountain,
  Network,
  PiggyBank,
  Recycle,
  Scale,
  ShieldCheck,
  Sprout,
  Stethoscope,
  Sun,
  Tractor,
  Trash2,
  TreePine,
  TrendingUp,
  Truck,
  Users,
  Wheat,
  Wind,
  Wrench,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { economicAreas } from "./economic/economicAreas";
import { socialAreas } from "./social/socialAreas";
import { environmentalAreas } from "./environmental/environmentalAreas";

/*
 * The research areas of the three Policy Research domains.
 *
 * Areas live in the database (ResearchArea, Admin → Research areas): their
 * order, titles, wording, focus points, icon and whether they are shown.
 * This file holds what stays in code:
 * - AREA_ICONS: the icons an admin can choose from.
 * - BUILT_IN_AREAS: the 11 original areas. Each is linked to its database
 *   row by `artKey`, which selects its hand-drawn illustrations (scene,
 *   diagram, interior, window); `index` is its place in those drawings.
 *   Their wording here is the default shown until an admin edits it
 *   (economic descriptions: APRF's official wording).
 * An area added later has no artKey and gets generic illustrations drawn
 * from its icon and focus points.
 */

export const AREA_ICONS = {
  landmark: Landmark,
  factory: Factory,
  users: Users,
  lightbulb: Lightbulb,
  network: Network,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  "heart-pulse": HeartPulse,
  stethoscope: Stethoscope,
  hospital: Hospital,
  activity: Activity,
  droplets: Droplets,
  droplet: Droplet,
  wrench: Wrench,
  "cloud-sun": CloudSun,
  leaf: Leaf,
  recycle: Recycle,
  "shield-check": ShieldCheck,
  "tree-pine": TreePine,
  "trending-up": TrendingUp,
  sprout: Sprout,
  building: Building2,
  "trash-2": Trash2,
  briefcase: Briefcase,
  "briefcase-business": BriefcaseBusiness,
  coins: Coins,
  "hand-coins": HandCoins,
  "piggy-bank": PiggyBank,
  scale: Scale,
  globe: Globe,
  cpu: Cpu,
  home: Home,
  tractor: Tractor,
  wheat: Wheat,
  truck: Truck,
  zap: Zap,
  sun: Sun,
  wind: Wind,
  mountain: Mountain,
  "circle-dot": CircleDot,
} satisfies Record<string, LucideIcon>;

export type AreaIconKey = keyof typeof AREA_ICONS;
export const DEFAULT_AREA_ICON: AreaIconKey = "circle-dot";

export const isAreaIconKey = (v: unknown): v is AreaIconKey =>
  typeof v === "string" && Object.hasOwn(AREA_ICONS, v);

/** The icon for a key; unknown keys get the default icon. */
export const areaIcon = (key: string | null | undefined): LucideIcon =>
  isAreaIconKey(key) ? AREA_ICONS[key] : AREA_ICONS[DEFAULT_AREA_ICON];

/** "heart-pulse" → "Heart pulse" (admin icon list). */
export const areaIconLabel = (key: string) => (key.charAt(0).toUpperCase() + key.slice(1)).replace(/-/g, " ").replace(/ 2$/, "");

const keyOf = (Icon: LucideIcon): AreaIconKey =>
  (Object.entries(AREA_ICONS).find(([, v]) => v === Icon)?.[0] as AreaIconKey | undefined) ?? DEFAULT_AREA_ICON;

export const POLICY_DOMAIN_SLUGS = ["economic", "social", "environmental"] as const;
export type PolicyDomainSlug = (typeof POLICY_DOMAIN_SLUGS)[number];
export const isPolicyDomainSlug = (v: unknown): v is PolicyDomainSlug =>
  typeof v === "string" && (POLICY_DOMAIN_SLUGS as readonly string[]).includes(v);

export type BuiltInArea = {
  artKey: string;
  index: number;
  title: string;
  description: string;
  summary: string | null;
  focus: { text: string; icon: AreaIconKey }[];
  icon: AreaIconKey;
};

const ECONOMIC_ART_KEYS = ["fiscal-monetary", "industry-trade", "labor-migration", "digital-economy", "fiscal-federalism"];

export const BUILT_IN_AREAS: Record<PolicyDomainSlug, BuiltInArea[]> = {
  economic: economicAreas.map((a, index) => ({
    artKey: ECONOMIC_ART_KEYS[index],
    index,
    title: a.title,
    description: a.description,
    summary: null,
    focus: [],
    icon: keyOf(a.icon),
  })),
  social: socialAreas.map((a, index) => ({
    artKey: a.id,
    index,
    title: a.title,
    description: a.description,
    summary: null,
    focus: a.focus.map((f) => ({ text: f.text, icon: keyOf(f.icon) })),
    icon: keyOf(a.icon),
  })),
  environmental: environmentalAreas.map((a, index) => ({
    artKey: a.id,
    index,
    title: a.title,
    description: a.expandedDescription,
    summary: a.shortDescription,
    focus: a.focus.map((f) => ({ text: f.text, icon: keyOf(f.icon) })),
    icon: keyOf(a.icon),
  })),
};

export const builtInArea = (domain: PolicyDomainSlug, artKey: string | null | undefined) =>
  artKey ? BUILT_IN_AREAS[domain].find((a) => a.artKey === artKey) ?? null : null;

/** Limits for Admin → Research areas. */
export const MAX_VISIBLE_AREAS = 8;
export const MAX_FOCUS_POINTS = 6;

/** One area as the public pages show it (resolved from the database). */
export type PolicyArea = {
  id: number;
  /** anchor: `${domain}-area-${key}` */
  key: string;
  anchor: string;
  number: string;
  title: string;
  description: string;
  summary: string | null;
  focus: { text: string; icon: AreaIconKey }[];
  icon: AreaIconKey;
  /** place in the original hand-drawn illustrations, or null for generic art */
  artIndex: number | null;
  /** Optional image selected from the Admin Media library. */
  image: { path: string; altText: string | null } | null;
};

const NUMBER_WORDS = ["zero", "one", "two", "three", "four", "five", "six", "seven", "eight", "nine", "ten"];

/** 5 → "five" (as digits above ten). */
export const countWord = (n: number) => NUMBER_WORDS[n] ?? String(n);

/**
 * Replaces {count} / {Count} in every string of a page-text object with the
 * number of areas, written as a word ("five" / "Five").
 */
export function fillCount<T>(value: T, n: number): T {
  const word = countWord(n);
  const Word = word.charAt(0).toUpperCase() + word.slice(1);
  const walk = (v: unknown): unknown => {
    if (typeof v === "string") return v.replace(/\{count\}/g, word).replace(/\{Count\}/g, Word);
    if (Array.isArray(v)) return v.map(walk);
    if (typeof v === "object" && v !== null && Object.getPrototypeOf(v) === Object.prototype) return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, walk(x)]));
    return v;
  };
  return walk(value) as T;
}

/** Grid columns for a row of n windows/cards: all in one row up to 4, else 3 per row. */
export const columnsFor = (n: number) => (n <= 4 ? Math.max(n, 1) : 3);
