/*
 * Words in the site header and footer that are not menu links (the links
 * are in Admin → Menus) and not organisation details (Admin → Site details).
 * Defaults are the wording the header and footer already used. Edits are
 * saved under "page.layout.*" (Admin → Page wording → Header and footer).
 */

export const LAYOUT_TEXT_PREFIX = "page.layout";

export const layoutText = {
  header: {
    cta: "Get Involved",
    openMenu: "Open menu",
    closeMenu: "Close menu",
  },
  footer: {
    exploreHeading: "Explore",
    resourcesHeading: "Resources",
    contactHeading: "Contact Information",
  },
};

export type LayoutText = typeof layoutText;
