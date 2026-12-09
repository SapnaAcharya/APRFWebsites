import Link from "next/link";
import {
  ArrowUpRight,
  CalendarClock,
  CalendarCheck,
} from "lucide-react";

const eventCategories = [
  {
    number: "01",
    title: "Upcoming Events",
    subtitle: "WHAT'S AHEAD",
    description:
      "Explore scheduled events, future engagements, and opportunities to participate in upcoming activities.",
    details: [
      "Event dates and schedules",
      "Venue or online participation details",
      "Registration information when available",
    ],
    href: "/events/upcoming",
    icon: CalendarClock,
    className: "upcoming",
  },
  {
    number: "02",
    title: "Past Events",
    subtitle: "LOOKING BACK",
    description:
      "Explore the archive of completed events and discover documented activities, discussions, and event resources.",
    details: [
      "Event summaries and highlights",
      "Photographs and documentation",
      "Presentations and related resources",
    ],
    href: "/events/past",
    icon: CalendarCheck,
    className: "past",
  },
];

export default function EventsCategories() {
  return (
    <section id="events-collections" className="events-categories section">
      <div className="container">
        <div className="events-categories-heading">
          <span className="section-label">EXPLORE EVENTS</span>

          <h2 className="section-heading">
            Stay Connected with APRF Activities.
          </h2>

          <p className="section-description">
            Explore future opportunities to participate or revisit
            previously documented events.
          </p>
        </div>

        <div className="events-category-grid">
          {eventCategories.map((category) => {
            const Icon = category.icon;

            return (
              <article
                className={`events-category-card ${category.className}`}
                key={category.number}
              >
                <div className="events-category-top">
                  <div className="events-category-icon">
                    <Icon size={29} />
                  </div>

                  <span>{category.number}</span>
                </div>

                <span className="events-category-subtitle">
                  {category.subtitle}
                </span>

                <h3>{category.title}</h3>
                <p>{category.description}</p>

                <ul>
                  {category.details.map((detail) => (
                    <li key={detail}>{detail}</li>
                  ))}
                </ul>

                <Link
                  href={category.href}
                  className="events-category-link"
                >
                  Explore {category.title}
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}