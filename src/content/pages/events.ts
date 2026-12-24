/*
 * Default wording for the Events pages (copied word for word from the
 * components). Admins edit it in Admin → Page wording → Events; saved
 * edits are stored as SiteContent "page.events.<path>" and replace these.
 * Text markers: *text* = accent colour, a new line = line break.
 */
export const EVENTS_TEXT_PREFIX = "page.events";

export const eventsText = {
  upcomingHero: {
    label: "WHAT'S AHEAD",
    heading: "Be Part of the\n*Conversation Ahead.*",
    description:
      "APRF convenes policymakers, scholars, industry leaders, civil society, and international organizations through interactive forums to bridge research and real-world policymaking. Together, we deliberate, exchange experiences, identify best practices, and shape actionable recommendations on the most pressing issues of the day. Follow our upcoming and past policy dialogues, seminars, workshops, conferences, and roundtables designed to spark informed debate and collaborative decision-making.",
    primaryAction: "View Upcoming Events",
    secondaryAction: "Learn More",
    breadcrumbHome: "Home",
    breadcrumbParent: "Events",
    breadcrumb: "Upcoming Events",
  },
  upcomingIntro: {
    label: "UPCOMING ACTIVITIES",
    heading: "Discover What's Happening Next.",
    description:
      "This section will bring together information about scheduled APRF events, helping visitors understand what is planned, when it takes place, and how they can participate.",
    cards: [
      { title: "Event Schedule", description: "Find event dates, timings, and schedules to plan your participation." },
      { title: "Venue and Access", description: "Check venue details or online participation information when provided." },
      { title: "Participation", description: "Access registration and participation instructions for events that offer them." },
    ],
  },
  upcomingList: {
    label: "EVENT CALENDAR",
    heading: "Upcoming Events.",
    description: "Explore scheduled activities and find opportunities to participate in upcoming APRF events.",
    emptyLabel: "APRF EVENT CALENDAR",
    emptyTitle: "No Upcoming Events Announced",
    emptyText:
      "There are currently no upcoming events to display. Please revisit this page for future event announcements and participation opportunities.",
    note: "Event schedules and registration details will be displayed here once verified information is available.",
    cardRegister: "Register",
    cardDetails: "Event details",
  },
  pastHero: {
    label: "EVENT ARCHIVE",
    heading: "Looking Back.\n*Connecting Experiences.*",
    description:
      "APRF convenes policymakers, scholars, industry leaders, civil society, and international organizations through interactive forums to bridge research and real-world policymaking. Together, we deliberate, exchange experiences, identify best practices, and shape actionable recommendations on the most pressing issues of the day. Follow our upcoming and past policy dialogues, seminars, workshops, conferences, and roundtables designed to spark informed debate and collaborative decision-making.",
    primaryAction: "Explore Event Archive",
    secondaryAction: "Discover More",
    breadcrumbHome: "Home",
    breadcrumbParent: "Events",
    breadcrumb: "Past Events",
  },
  pastIntro: {
    label: "EVENT DOCUMENTATION",
    heading: "Preserving Experiences. Sharing Knowledge.",
    description:
      "An event archive provides a record of completed activities and makes their documentation accessible beyond the event itself. It can help visitors revisit discussions, explore shared resources, and understand previous engagements.",
    cards: [
      {
        title: "Event Documentation",
        description: "Access event descriptions, summaries, and relevant information about completed activities.",
      },
      { title: "Event Highlights", description: "Explore photographs and visual documentation from events when available." },
      {
        title: "Resources and Materials",
        description: "Find presentations, supporting documents, and other event-related resources when published.",
      },
    ],
  },
  pastList: {
    label: "EVENT ARCHIVE",
    heading: "Explore Past Events.",
    description: "Revisit completed activities and explore their documentation and resources as they become available.",
    emptyLabel: "APRF EVENT ARCHIVE",
    emptyTitle: "Past Events Coming Soon",
    emptyText:
      "Event records and documentation will be featured here as verified information becomes available. Please check back for future updates.",
    cardRegister: "Register",
    cardDetails: "Event details",
    // read out by screen readers for the year links above the archive
    yearsMenuLabel: "Past events by year",
  },
};

export type EventsText = typeof eventsText;
