/*
 * The site's menus as written in code: the header menu and the footer's two
 * link columns. They are the defaults: once a menu is edited in Admin → Menus
 * its links are read from the NavLink table instead (src/lib/db/navigation.ts).
 * A menu with no saved links always falls back to the one here, so the site
 * never shows an empty menu.
 */

export type MenuLink = { label: string; href: string; children?: MenuLink[] };

export const MENU_IDS = ["HEADER", "FOOTER_EXPLORE", "FOOTER_RESOURCES"] as const;
export type MenuId = (typeof MENU_IDS)[number];

export const MENU_NAMES: Record<MenuId, string> = {
  HEADER: "Header menu",
  FOOTER_EXPLORE: "Footer: first link column",
  FOOTER_RESOURCES: "Footer: second link column",
};

export const DEFAULT_MENUS: Record<MenuId, MenuLink[]> = {
  HEADER: [
    { label: "Home", href: "/" },
    {
      label: "About Us",
      href: "/about",
      children: [
        { label: "Introduction", href: "/about#introduction" },
        { label: "Executive Director's Message", href: "/about#message" },
        { label: "Vision", href: "/about#vision" },
        { label: "Mission", href: "/about#mission" },
        { label: "Core Pillars", href: "/about#core-pillars" },
        { label: "Institutional Values", href: "/about#values" },
        { label: "Key Objectives", href: "/about#objectives" },
        { label: "Advisory Board", href: "/about#advisory-board" },
        { label: "Team of Experts", href: "/about#team" },
      ],
    },
    {
      label: "Policy Research",
      href: "/policy-research",
      children: [
        { label: "Economic Policy Research", href: "/policy-research/economic" },
        { label: "Social Policy Research", href: "/policy-research/social" },
        { label: "Environmental Policy Research", href: "/policy-research/environmental" },
      ],
    },
    {
      label: "Projects",
      href: "/projects",
      children: [
        { label: "Ongoing Projects", href: "/projects/ongoing" },
        { label: "Completed Projects", href: "/projects/completed" },
      ],
    },
    {
      label: "Publications",
      href: "/publications",
      children: [
        { label: "Policy Briefs", href: "/publications/policy-briefs" },
        { label: "Research Article", href: "/publications/research-articles" },
        { label: "Research Journal", href: "/publications/research-journals" },
        { label: "Research Reports", href: "/publications/research-reports" },
        { label: "APRF Bulletin", href: "/publications/aprf-bulletin" },
        { label: "Policy Recommendations", href: "/publications/policy-recommendations" },
        { label: "Opinions and Views", href: "/publications/opinions-and-views" },
        { label: "Perspective Papers", href: "/publications/perspectives" },
        { label: "Review Papers", href: "/publications/review-papers" },
        { label: "Study Reports", href: "/publications/study-reports-and-blogs" },
        { label: "Blogs", href: "/publications/blogs" },
      ],
    },
    {
      label: "Events",
      href: "/events",
      children: [
        { label: "Upcoming Events", href: "/events/upcoming" },
        { label: "Past Events", href: "/events/past" },
      ],
    },
    { label: "Contact", href: "/contact" },
  ],
  FOOTER_EXPLORE: [
    { label: "Home", href: "/" },
    { label: "About Us", href: "/about" },
    { label: "Policy Research", href: "/policy-research" },
    { label: "Projects", href: "/projects" },
  ],
  FOOTER_RESOURCES: [
    { label: "Publications", href: "/publications" },
    { label: "Events", href: "/events" },
    { label: "Contact", href: "/contact" },
  ],
};
