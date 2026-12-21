/*
 * The kinds of record the change log (AuditLog.entity) can name: what each is
 * called, which admin screen manages it, and its icon (a key of ADMIN_ICONS).
 * Kinds without a screen of their own show without a link. Used by the
 * dashboard's Recent Activities and by the Activity Logs screen.
 */

export type EntityInfo = { label: string; href?: string; icon?: string };

export const ENTITIES: Record<string, EntityInfo> = {
  Publication: { label: "Publications", href: "/admin/publications", icon: "publications" },
  Project: { label: "Projects", href: "/admin/projects", icon: "projects" },
  Event: { label: "Events", href: "/admin/events", icon: "events" },
  TeamMember: { label: "Board & Team", href: "/admin/people", icon: "people" },
  Media: { label: "Media", href: "/admin/media", icon: "media" },
  ResearchArea: { label: "Policy Research", href: "/admin/research-areas", icon: "areas" },
  SiteContent: { label: "Website text" },
  ContactMessage: { label: "Messages", href: "/admin/messages", icon: "messages" },
  NavLink: { label: "Menus" },
  PageSeo: { label: "Search and sharing" },
  CorePillar: { label: "Core pillars", href: "/admin/about?part=pillars" },
  InstitutionalValue: { label: "Institutional values", href: "/admin/about?part=values" },
  Objective: { label: "Key objectives", href: "/admin/about?part=objectives" },
  HomeStep: { label: "Homepage steps", href: "/admin/homepage?part=part-how#steps" },
  ResearchDomain: { label: "Research cards", href: "/admin/homepage?part=part-research#research-cards" },
  Admin: { label: "Users & Roles", href: "/admin/users", icon: "users" },
};

/** Entities with their link only (the shape the screens used before). */
export const ENTITY_LINKS = ENTITIES;

export const ACTION_WORDS: Record<string, string> = {
  CREATE: "Added",
  UPDATE: "Updated",
  DELETE: "Deleted",
  LOGIN: "Signed in",
  LOGOUT: "Signed out",
};
