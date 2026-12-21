import { plural } from "@/lib/admin/format";
import type { WebsiteOverview } from "@/lib/admin/dashboard";

/*
 * "Website Health" notices on the dashboard. Each rule looks at the website
 * overview and returns a notice, or null when all is well. To add a check,
 * add a rule to NOTICE_RULES: the dashboard needs no other change.
 * Order = importance (most important first).
 */

export type Notice = { id: string; text: string; href: string; tone?: "warn" };
type Rule = (o: WebsiteOverview) => Notice | null;

const CONTACT_FIELDS = [
  ["address", "address"],
  ["phone", "phone"],
  ["email", "email"],
  ["website", "website"],
] as const;

export const NOTICE_RULES: Rule[] = [
  /* drafts waiting to be published */
  ({ drafts }) => {
    const parts = [
      drafts.publications ? plural(drafts.publications, "publication") : "",
      drafts.projects ? plural(drafts.projects, "project") : "",
      drafts.events ? plural(drafts.events, "event") : "",
    ].filter(Boolean);
    if (!parts.length) return null;
    return {
      id: "drafts",
      text: `Drafts not on the website yet: ${parts.join(", ")}`,
      href: drafts.publications ? "/admin/publications" : drafts.projects ? "/admin/projects" : "/admin/events",
    };
  },

  /* preview records that must be off before launch */
  ({ totals }) =>
    totals.samples
      ? {
          id: "samples",
          tone: "warn",
          text: `${plural(totals.samples, "sample publication")} shown for preview. Turn samples off before going live.`,
          href: "/publications",
        }
      : null,

  /* public lists with nothing in them */
  ({ empty }) =>
    empty.length
      ? { id: "empty", tone: "warn", text: `Nothing listed yet: ${empty.map((e) => e.label).join(", ")}`, href: empty[0].edit }
      : null,

  ({ builtInAreas }) =>
    builtInAreas
      ? { id: "built-in-areas", text: "The Policy Research pages use their built-in research areas.", href: "/admin/research-areas" }
      : null,

  ({ publicationPagesWithout: n }) =>
    n ? { id: "empty-publication-pages", text: `${plural(n, "publication page")} without publications yet`, href: "/admin/publications/new" } : null,

  /* published records that no research domain counts */
  ({ untagged }) => {
    const n = untagged.publications + untagged.projects;
    return n
      ? {
          id: "untagged",
          text: `${plural(n, "published record")} without a research domain`,
          href: untagged.publications ? "/admin/publications" : "/admin/projects",
        }
      : null;
  },

  /* contact details every page shows */
  ({ site }) => {
    const missing = CONTACT_FIELDS.filter(([, field]) => !site[field]).map(([label]) => label);
    return missing.length
      ? { id: "contact-details", tone: "warn", text: `Contact details not set: ${missing.join(", ")}`, href: "/admin/messages?part=details" }
      : null;
  },
];

export const buildNotices = (overview: WebsiteOverview): Notice[] =>
  NOTICE_RULES.map((rule) => rule(overview)).filter((n): n is Notice => n !== null);
