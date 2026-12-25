/*
 * Admin-managed look of the Executive Director's message on the About page
 * (Admin → About Us → Executive Director's message): whether it is shown,
 * where the portrait sits, the portrait photo (Media library), the large
 * pull-quote and the entrance motion. The words (heading, paragraphs, name,
 * title, quote) are page text "page.about.message.*" (Page wording).
 * Until the admin first saves, the defaults below apply.
 * Stored in SiteContent as "about.message.settings".
 */
export const ABOUT_MESSAGE_SETTINGS_KEY = "about.message.settings";

export const ABOUT_MESSAGE_LAYOUTS = ["portrait-left", "portrait-right", "letter-only"] as const;
export type AboutMessageLayout = (typeof ABOUT_MESSAGE_LAYOUTS)[number];
export const ABOUT_MESSAGE_LAYOUT_LABELS: Record<AboutMessageLayout, string> = {
  "portrait-left": "Portrait on the left, letter on the right",
  "portrait-right": "Letter on the left, portrait on the right",
  "letter-only": "Letter only (no portrait card)",
};

export const ABOUT_MESSAGE_MOTIONS = ["reveal", "still"] as const;
export type AboutMessageMotion = (typeof ABOUT_MESSAGE_MOTIONS)[number];
export const ABOUT_MESSAGE_MOTION_LABELS: Record<AboutMessageMotion, string> = {
  reveal: "Soft reveal when it scrolls into view",
  still: "Still (no animation)",
};

export type AboutMessageSettings = {
  /** false until the admin first saves */
  configured: boolean;
  visible: boolean;
  layout: AboutMessageLayout;
  showQuote: boolean;
  motion: AboutMessageMotion;
  portraitMediaId: number | null;
  portrait: string | null;
  portraitAlt: string;
};

export const DEFAULT_ABOUT_MESSAGE_SETTINGS: AboutMessageSettings = {
  configured: false,
  visible: true,
  layout: "portrait-left",
  showQuote: true,
  motion: "reveal",
  portraitMediaId: null,
  portrait: null,
  portraitAlt: "",
};
