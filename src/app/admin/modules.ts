/*
 * The registry of admin sections: the one place that says which sections
 * exist. The sidebar, its badges, the dashboard's key figures and quick
 * actions are all built from this list (AdminShell.tsx, page.tsx), so
 * adding a section means adding one entry here.
 *
 *   group      sidebar group it sits in (GROUPS gives their order)
 *   superAdmin shown to super admins only
 *   planned    not built yet: greyed with "Soon", not a link
 *   badge      sidebar figure: "new" (needs a reply) or "draft" (a reminder),
 *              counted by getNavCounts() under `source`
 *   stat       a key-figure card on the dashboard: label, order (left to right) and
 *              an optional link; the figures are in page.tsx (statFigures)
 *   quick      dashboard quick actions that belong to this section
 */

export const GROUPS = ["Overview", "Website Management", "Content & Resources", "Administration"] as const;
export type AdminGroup = (typeof GROUPS)[number];

export type BadgeSource = "messages" | "publications" | "projects" | "events";

export type QuickAction = { href: string; label: string; icon: string };

export type AdminModuleDef = {
  id: string;
  group: AdminGroup;
  href: string;
  label: string;
  icon: string;
  superAdmin?: boolean;
  planned?: boolean;
  badge?: { kind: "new" | "draft"; source: BadgeSource };
  stat?: { label?: string; order: number; href?: string; icon?: string };
  quick?: QuickAction[];
};

export const ADMIN_MODULES = [
  { id: "dashboard", group: "Overview", href: "/admin", label: "Dashboard", icon: "dashboard" },

  {
    id: "homepage",
    group: "Website Management",
    href: "/admin/homepage",
    label: "Homepage",
    icon: "home",
    quick: [{ href: "/admin/homepage", label: "Edit Homepage", icon: "home" }],
  },
  {
    id: "about",
    group: "Website Management",
    href: "/admin/about",
    label: "About Us",
    icon: "about",
  },
  {
    id: "people",
    group: "Website Management",
    href: "/admin/people",
    label: "Board & Team",
    icon: "people",
    quick: [{ href: "/admin/people/new", label: "Add Team Member", icon: "add-person" }],
  },
  {
    id: "research",
    group: "Website Management",
    href: "/admin/research-areas",
    label: "Policy Research",
    icon: "areas",
    quick: [{ href: "/admin/research-areas", label: "Manage Research Areas", icon: "areas" }],
  },

  {
    id: "projects",
    group: "Website Management",
    href: "/admin/projects",
    label: "Projects",
    icon: "projects",
    badge: { kind: "draft", source: "projects" },
    stat: { order: 3 },
    quick: [{ href: "/admin/projects/new", label: "Add Project", icon: "add-project" }],
  },
  {
    id: "publications",
    group: "Website Management",
    href: "/admin/publications",
    label: "Publications",
    icon: "publications",
    badge: { kind: "draft", source: "publications" },
    stat: { order: 2 },
    quick: [{ href: "/admin/publications/new", label: "Add Publication", icon: "add-publication" }],
  },
  {
    id: "events",
    group: "Website Management",
    href: "/admin/events",
    label: "Events",
    icon: "events",
    badge: { kind: "draft", source: "events" },
    stat: { order: 4 },
    quick: [{ href: "/admin/events/new", label: "Create Event", icon: "events" }],
  },

  {
    id: "messages",
    group: "Website Management",
    href: "/admin/messages",
    label: "Contact",
    icon: "messages",
    badge: { kind: "new", source: "messages" },
    stat: { label: "New Messages", order: 5 },
  },

  { id: "content-library", group: "Content & Resources", href: "/admin/content-library", label: "Content Library", icon: "library" },
  {
    id: "media",
    group: "Content & Resources",
    href: "/admin/media",
    label: "Media Manager",
    icon: "media",
    quick: [{ href: "/admin/media", label: "Upload Media", icon: "upload-media" }],
  },
  { id: "categories", group: "Content & Resources", href: "/admin/categories", label: "Categories & Tags", icon: "tags" },

  { id: "users", group: "Administration", href: "/admin/users", label: "Users & Roles", icon: "users", superAdmin: true },
  { id: "analytics", group: "Administration", href: "/admin/analytics", label: "Analytics", icon: "analytics" },
  { id: "activity", group: "Administration", href: "/admin/activity", label: "Activity Logs", icon: "activity", superAdmin: true },
  { id: "site", group: "Administration", href: "/admin/site", label: "Settings", icon: "site", stat: { label: "Website Pages", order: 1, href: "/admin/seo", icon: "pages" } },
] as const satisfies readonly AdminModuleDef[];

/** The screen being shown, for highlighting its sidebar item (My Account has none). */
export type AdminSection = (typeof ADMIN_MODULES)[number]["href"] | "/admin/account";

type Role = string;
const visibleTo = (m: AdminModuleDef, role: Role) => !m.superAdmin || role === "SUPER_ADMIN";

const modules: readonly AdminModuleDef[] = ADMIN_MODULES;

/** Sections this role may see, in the registry's order. */
export const modulesFor = (role: Role) => modules.filter((m) => visibleTo(m, role));

/** Sidebar groups for a role (empty groups are left out). */
export function navGroupsFor(role: Role) {
  return GROUPS.map((title) => ({
    title,
    items: modulesFor(role).filter((m) => m.group === title),
  })).filter((g) => g.items.length > 0);
}

/** Dashboard quick actions this role may use, in the registry's order. */
export const quickActionsFor = (role: Role): QuickAction[] =>
  modulesFor(role).flatMap((m) => m.quick ?? []);
