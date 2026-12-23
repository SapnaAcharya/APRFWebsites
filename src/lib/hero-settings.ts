import type { CSSProperties } from "react";

/*
 * The three Policy Research domain heroes (Economic, Social, Environmental),
 * managed in Admin → Policy Research → Hero management. Everything is stored
 * in SiteContent, and a value at its default has no row:
 *
 *   page.research.<domain>.hero.<field>  wording: breadcrumb, label (eyebrow),
 *                                        title, subtitle, primaryAction,
 *                                        secondaryAction. The keys the page
 *                                        already reads through getPageText(),
 *                                        so Page wording shows the same text.
 *   image.research.<domain>.hero         banner photo (the existing image slot)
 *   hero.research.<domain>.primaryHref   button links: /page, #section,
 *   hero.research.<domain>.secondaryHref https://… or mailto:…
 *   hero.research.<domain>.focus         "X% Y%", each 0–100 (object-position)
 *   hero.research.<domain>.overlay       "strong" | "light" ("standard" = no row)
 *
 * With nothing saved the hero gets no style at all: the CSS fallbacks are
 * today's look (the --hero-pos / --hero-wash rules in each *-story.css).
 * Shared by the public pages, the admin form and the server action, so it
 * holds no server-only code.
 */

export const HERO_DOMAINS = ["economic", "social", "environmental"] as const;
export type HeroDomain = (typeof HERO_DOMAINS)[number];

export const isHeroDomain = (value: unknown): value is HeroDomain =>
  typeof value === "string" && (HERO_DOMAINS as readonly string[]).includes(value);

export const HERO_DOMAIN_NAMES: Record<HeroDomain, string> = {
  economic: "Economic Policy",
  social: "Social Policy",
  environmental: "Environmental Policy",
};

/** Today's focal point of each banner photo (also the CSS fallback). */
export const DEFAULT_FOCUS: Record<HeroDomain, HeroFocus> = {
  economic: { x: 60, y: 28 },
  social: { x: 62, y: 30 },
  environmental: { x: 58, y: 42 },
};

/** Overlay strength: a multiplier on every alpha of the domain's green wash. */
export const OVERLAY_PRESETS = {
  strong: { label: "Strong", help: "Darker wash: for bright or busy photos.", wash: 1.25 },
  standard: { label: "Standard", help: "Today's look.", wash: 1 },
  light: { label: "Light", help: "More of the photo shows. Check the text is still easy to read.", wash: 0.7 },
} as const;
export type HeroOverlay = keyof typeof OVERLAY_PRESETS;
export const HERO_OVERLAYS = Object.keys(OVERLAY_PRESETS) as HeroOverlay[];
export const DEFAULT_OVERLAY: HeroOverlay = "standard";

export const isHeroOverlay = (value: unknown): value is HeroOverlay =>
  typeof value === "string" && (HERO_OVERLAYS as string[]).includes(value);

export type HeroFocus = { x: number; y: number };
export type HeroLinks = { primary: string; secondary: string };
export type HeroSettings = { focus: HeroFocus; overlay: HeroOverlay; links: HeroLinks };

/** Today's button destinations (also used when nothing is saved). */
export const DEFAULT_LINKS: Record<HeroDomain, HeroLinks> = {
  economic: { primary: "#economic-overview", secondary: "/contact" },
  social: { primary: "#social-overview", secondary: "/contact" },
  environmental: { primary: "#environmental-overview", secondary: "/contact" },
};

/** Suggested button destinations in the admin: the domain page's own sections, then other pages. */
export const HERO_LINK_SUGGESTIONS: Record<HeroDomain, { href: string; label: string }[]> = {
  economic: [
    { href: "#economic-overview", label: "This page: research perspective" },
    { href: "#economic-research-areas", label: "This page: focus areas" },
    { href: "#economic-approach", label: "This page: research approach" },
  ],
  social: [
    { href: "#social-overview", label: "This page: overview" },
    { href: "#social-research-areas", label: "This page: research areas" },
    { href: "#social-research-approach", label: "This page: research approach" },
  ],
  environmental: [
    { href: "#environmental-overview", label: "This page: overview" },
    { href: "#environmental-research-areas", label: "This page: policy areas" },
    { href: "#environmental-approach", label: "This page: research approach" },
  ],
};
export const HERO_PAGE_SUGGESTIONS = [
  { href: "/contact", label: "Contact page" },
  { href: "/policy-research", label: "Policy Research overview" },
  { href: "/projects", label: "Projects" },
  { href: "/publications", label: "Publications" },
  { href: "/events/upcoming", label: "Upcoming events" },
];

/** The hero's wording fields: their key under page.research.<domain>.hero, admin label and limit. */
export const HERO_TEXT_FIELDS = [
  { field: "breadcrumb", label: "Breadcrumb label", max: 60 },
  { field: "label", label: "Eyebrow text", max: 80 },
  { field: "title", label: "Main heading", max: 160 },
  { field: "subtitle", label: "Subtitle", max: 300 },
  { field: "primaryAction", label: "Primary button label", max: 60 },
  { field: "secondaryAction", label: "Secondary button label", max: 60 },
] as const;
export type HeroTextField = (typeof HERO_TEXT_FIELDS)[number]["field"];

export const heroTextKey = (domain: HeroDomain, field: HeroTextField) => `page.research.${domain}.hero.${field}`;

const MAX_LINK = 500;

/**
 * A button destination, or null when not allowed: a page of this site
 * (/path), a section of the page (#name), https://… or mailto:…. The same
 * kinds of link Page wording allows (page-text-actions.ts), without plain http.
 */
export function checkHeroLink(value: string): string | null {
  const v = value.trim();
  if (!v || v.length > MAX_LINK || /\s/.test(v)) return null;
  if (/^#[A-Za-z][\w-]*$/.test(v)) return v;
  if (/^\/(?![/\\])[^\s\\<>"']*$/.test(v)) return v;
  if (/^mailto:[^\s@<>"']+@[^\s@<>"']+\.[a-z]{2,}$/i.test(v)) return v;
  if (/^https:\/\//i.test(v)) {
    try {
      const url = new URL(v);
      return url.protocol === "https:" && url.hostname.includes(".") ? v : null;
    } catch {
      return null;
    }
  }
  return null;
}

/** The 3 × 3 grid of focal points offered in the admin. */
export const FOCUS_GRID: { x: number; y: number; label: string }[] = [0, 50, 100].flatMap((y) =>
  [0, 50, 100].map((x) => ({
    x,
    y,
    label: `${y === 0 ? "Top" : y === 50 ? "Middle" : "Bottom"} ${x === 0 ? "left" : x === 50 ? "centre" : "right"}`,
  })),
);

export const heroKey = (domain: HeroDomain, setting: "focus" | "overlay" | "primaryHref" | "secondaryHref") =>
  `hero.research.${domain}.${setting}`;

/** A percentage from 0 to 100, rounded to a whole number; null if not a number. */
export function clampPercent(value: unknown): number | null {
  const text = String(value ?? "").trim().replace(/%$/, "");
  if (text === "") return null;
  const n = Number(text);
  if (!Number.isFinite(n)) return null;
  return Math.round(Math.min(100, Math.max(0, n)));
}

export const focusText = (focus: HeroFocus) => `${focus.x}% ${focus.y}%`;

/** A stored "X% Y%" value, or null when it is not one. */
export function parseFocus(value: string | null | undefined): HeroFocus | null {
  const m = /^(\d{1,3})% (\d{1,3})%$/.exec((value ?? "").trim());
  if (!m) return null;
  const x = Number(m[1]);
  const y = Number(m[2]);
  return x <= 100 && y <= 100 ? { x, y } : null;
}

export const sameFocus = (a: HeroFocus, b: HeroFocus) => a.x === b.x && a.y === b.y;

/**
 * The hero's inline style: only the settings that differ from the default,
 * as CSS variables. Undefined when both are default, so the page is exactly
 * as before.
 */
export function heroStyle(domain: HeroDomain, settings: HeroSettings): CSSProperties | undefined {
  const vars: Record<string, string> = {};
  if (!sameFocus(settings.focus, DEFAULT_FOCUS[domain])) vars["--hero-pos"] = focusText(settings.focus);
  if (settings.overlay !== DEFAULT_OVERLAY) vars["--hero-wash"] = String(OVERLAY_PRESETS[settings.overlay].wash);
  return Object.keys(vars).length ? (vars as CSSProperties) : undefined;
}
