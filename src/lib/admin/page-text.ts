import "server-only";

import { prisma } from "@/app/lib/prisma";
import { listText, labelForPath, type DefaultText } from "@/lib/content/page-text";
import type { TextSection } from "@/lib/admin/content";
import { CONTACT_TEXT_PREFIX, contactText } from "@/content/pages/contact";
import { EVENTS_TEXT_PREFIX, eventsText } from "@/content/pages/events";
import { PROJECTS_TEXT_PREFIX, projectsText } from "@/content/pages/projects";
import { PUBLICATIONS_TEXT_PREFIX, publicationsText } from "@/content/pages/publications";
import { POLICY_RESEARCH_TEXT_PREFIX, policyResearchText } from "@/content/pages/policy-research";
import { HOME_TEXT_PREFIX, homeText } from "@/content/pages/home";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { RECORDS_TEXT_PREFIX, recordsText } from "@/content/pages/records";
import { LAYOUT_TEXT_PREFIX, layoutText } from "@/content/pages/layout";

/*
 * The page areas whose wording has defaults in code (src/content/pages/)
 * and edits in the database. Each top-level key of `defaults` is one
 * section of a "Page text" card in the admin (on the module's own screen).
 */
type PageTextGroup = {
  title: string;
  description: string;
  prefix: string;
  defaults: Record<string, unknown>;
  sections: Record<string, string>;
};

export const PAGE_TEXT_GROUPS = {
  home: {
    title: "Homepage",
    description:
      "The words inside the homepage graphics, its small labels and where its buttons go. Edited in each section's card on the Homepage screen. Lists keep their number of items: each item is one place in a drawing.",
    prefix: HOME_TEXT_PREFIX,
    defaults: homeText,
    sections: {
      chapters: "Section menu (right edge)",
      hero: "Top of the page: evidence-to-impact graphic, location, scroll cue",
      about: "About preview: challenges graphic",
      research: "Research domains: cards and shared-purpose graphic",
      visionMission: "Vision and mission: the climb and statement cards",
      collaborate: "Collaboration: ways to work with APRF",
    },
  },
  about: {
    title: "About",
    description:
      "Edit About page buttons, captions, scroll cues, and links here.",
    prefix: ABOUT_TEXT_PREFIX,
    defaults: aboutText,
    sections: {
      hero: "Top of the page: buttons, building sentence, scroll cues",
      intro: "Who we are: bridge picture and the three columns under it",
      message: "Executive Director's message",
      mission: "Mission and vision road",
      values: "Values compass",
      objectives: "Objectives map",
      people: "Advisory Board and Team links",
      pillarsPage: "Core Pillars page (/about/core-pillars)",
      valuesPage: "Institutional Values page (/about/values)",
      objectivesPage: "Key Objectives page (/about/objectives)",
      team: "Team of Experts page (/about/team)",
      advisory: "Advisory Board page (/about/advisory-board)",
    },
  },
  layout: {
    title: "Header and footer",
    description:
      "Footer column headings and the menu button's labels. The menu links themselves are under Settings → Menus; the tagline and footer text under Settings → General; contact details under Contact.",
    prefix: LAYOUT_TEXT_PREFIX,
    defaults: layoutText,
    sections: {
      header: "Header (Get Involved button, menu button on phones)",
      footer: "Footer column headings",
    },
  },
  records: {
    title: "Record pages and lists",
    description:
      "Headings and labels around a single project, event or publication (its own page). The record's title, text, photos and files are edited in its own admin form. {list} in a back link is the list's name in lower case.",
    prefix: RECORDS_TEXT_PREFIX,
    defaults: recordsText,
    sections: {
      common: "Shared words (breadcrumb, photos, files)",
      project: "One project",
      event: "One event",
      publication: "One publication",
      publicationList: "Publication lists: search, filters and buttons on every publication page",
    },
  },
  contact: {
    title: "Contact",
    description: "The Contact page (/contact). Address, phone, email and website are in Contact details above.",
    prefix: CONTACT_TEXT_PREFIX,
    defaults: contactText,
    sections: {
      hero: "Banner",
      intro: "How can we connect",
      details: "Contact details: headings and card labels",
      location: "Office location: headings and labels",
      form: "Message form: headings, consent and thank-you message",
    },
  },
  events: {
    title: "Events",
    description: "The Upcoming Events (/events/upcoming) and Past Events (/events/past) pages.",
    prefix: EVENTS_TEXT_PREFIX,
    defaults: eventsText,
    sections: {
      upcomingHero: "Upcoming events: banner",
      upcomingIntro: "Upcoming events: introduction",
      upcomingList: "Upcoming events: list heading and empty message",
      pastHero: "Past events: banner",
      pastIntro: "Past events: introduction",
      pastList: "Past events: list heading and empty message",
    },
  },
  projects: {
    title: "Projects",
    description: "The Projects pages (/projects, /projects/ongoing, /projects/completed).",
    prefix: PROJECTS_TEXT_PREFIX,
    defaults: projectsText,
    sections: {
      landing: "Projects overview page (/projects)",
      ongoing: "Ongoing projects page",
      completed: "Completed projects page",
    },
  },
  publications: {
    title: "Publications",
    description:
      "The Publications overview (/publications) and each category page. Publication records are added separately; this is the wording around them.",
    prefix: PUBLICATIONS_TEXT_PREFIX,
    defaults: publicationsText,
    sections: {
      overview: "Publications overview page (/publications)",
      researchArticles: "Research Articles",
      researchJournals: "Research Journals",
      researchReports: "Research Reports",
      reviewPapers: "Review Papers",
      policyBriefs: "Policy Briefs",
      policyRecommendations: "Policy Recommendations",
      opinionsAndViews: "Opinions and Views",
      perspectivePapers: "Perspective Papers",
      aprfBulletin: "APRF Bulletin",
      studyReports: "Study Reports and Blogs",
      blogs: "Blogs",
    },
  },
  research: {
    title: "Policy Research",
    description:
      "Edit the Policy Research and domain page text. Manage research areas above. Use {count} / {Count} for area totals; update areasText when Social or Environmental areas change. Use *stars* for accent colour and new lines for heading breaks.",
    prefix: POLICY_RESEARCH_TEXT_PREFIX,
    defaults: policyResearchText,
    sections: {
      hub: "Policy Research overview page (/policy-research)",
      economic: "Economic Policy Research",
      social: "Social Policy Research",
      environmental: "Environmental Policy Research",
    },
  },
} satisfies Record<string, PageTextGroup>;

export type PageTextGroupId = keyof typeof PAGE_TEXT_GROUPS;

export const isPageTextGroupId = (v: unknown): v is PageTextGroupId =>
  typeof v === "string" && Object.hasOwn(PAGE_TEXT_GROUPS, v);

/** Every editable string of a group: key → default. */
export function pageTextDefaults(group: PageTextGroupId): Map<string, DefaultText> {
  const def = PAGE_TEXT_GROUPS[group];
  return new Map(listText(def.defaults, def.prefix).map((d) => [d.key, d]));
}

/** Label shown in the admin for one key, e.g. "Hero › Primary Action". */
export function pageTextLabel(group: PageTextGroupId, d: DefaultText): string {
  const sectionTitle = (PAGE_TEXT_GROUPS[group].sections as Record<string, string>)[d.path[0]] ?? d.path[0];
  return d.path.length > 1 ? `${labelForPath(d.path.slice(1))}` : sectionTitle;
}

/** Sections for the editor: current values (saved edit, else default). */
export async function getPageTextSections(group: PageTextGroupId): Promise<TextSection[]> {
  const def = PAGE_TEXT_GROUPS[group];
  const defaults = [...pageTextDefaults(group).values()];
  const rows = await prisma.siteContent.findMany({
    where: { key: { startsWith: `${def.prefix}.` } },
    select: { key: true, content: true },
  });
  const saved = new Map(rows.map((r) => [r.key, r.content]));

  return Object.entries(def.sections as Record<string, string>).map(([section, title]) => ({
    id: `${group}-${section}`,
    title,
    fields: defaults
      .filter((d) => d.path[0] === section)
      .map((d) => {
        const value = saved.get(d.key) ?? d.value;
        const edited = saved.has(d.key) && saved.get(d.key) !== d.value;
        return {
          key: d.key,
          label: pageTextLabel(group, d),
          value,
          kind: value.length > 90 || value.includes("\n") ? ("textarea" as const) : ("text" as const),
          help: edited ? `Changed from the original: “${d.value}”` : undefined,
        };
      }),
  }));
}
