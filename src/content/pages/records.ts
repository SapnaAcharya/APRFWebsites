/*
 * The fixed words on the pages of single records: one project
 * (/projects/<slug>), one event (/events/<slug>) and one publication
 * (/publications/<slug>). The record's own title, text, photos and files
 * come from its admin form; these are only the headings and labels around
 * them. Every default is the wording the pages already used.
 *
 * Edits are saved as SiteContent rows under "page.records.*"
 * (Admin → Page wording → Record pages); with no row, the default is shown.
 * {list} in a back link is the name of the list, in lower case.
 * publicationList: the labels of the publication lists (search, filters,
 * buttons) on every publication page; shared with them by the publications
 * layout through PublicationsContext.
 */

export const RECORDS_TEXT_PREFIX = "page.records";

export const recordsText = {
  common: {
    home: "Home",
    photos: "Photos",
    openFullSize: "(open full size in a new tab)",
    opensNewTab: "(opens in a new tab)",
    pdf: "PDF",
    link: "Link",
  },
  project: {
    notFound: "Project not found",
    parent: "Projects",
    ongoingList: "Ongoing Projects",
    completedList: "Completed Projects",
    ongoingTag: "Ongoing project",
    completedTag: "Completed project",
    domainSuffix: "Policy Research",
    stage: "Stage",
    of: "of",
    about: "About the project",
    objectives: "Objectives",
    stands: "Where the project stands",
    stageDone: "done",
    stageCurrent: "current",
    partners: "Partners",
    documents: "Reports and documents",
    backLink: "All {list}",
  },
  event: {
    notFound: "Event not found",
    parent: "Events",
    pastList: "Past Events",
    upcomingList: "Upcoming Events",
    defaultDescription: "An event of the Apex Policy Research Foundation.",
    register: "Register",
    about: "About the event",
    resources: "Resources",
    backLink: "All {list}",
  },
  publication: {
    notFound: "Publication not found",
    parent: "Publications",
    download: "Download PDF",
    readOnline: "Read online",
    summary: "Summary",
    backLink: "All {list}s",
  },
  publicationList: {
    latest: "Latest",
    read: "Read",
    download: "Download",
    search: "Search publications",
    all: "All",
    allTypes: "All types",
    showingArea: "Showing research area",
    noMatch: "No publications match this search.",
    clearAll: "Clear search and filters",
    showing: "Showing",
    of: "of",
    clear: "Clear",
    onePublication: "publication",
    manyPublications: "publications",
    exploreArea: "Explore the research area",
    // breadcrumb of the publication heroes: Home / Publications / <page>
    breadcrumbHome: "Home",
    breadcrumbPublications: "Publications",
  },
};

export type RecordsText = typeof recordsText;

/** "All {list}" with the list's name in lower case. */
export const backLinkText = (template: string, list: string) => template.replace("{list}", list.toLowerCase());
