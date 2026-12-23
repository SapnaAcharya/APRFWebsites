import { History } from "lucide-react";
import type { EventsText } from "@/content/pages/events";
import { eventDateTile } from "@/lib/content/events";
import type { PublicEvent } from "@/lib/db/events";
import EventCard from "../EventCard";

/*
 * Wording: Admin → Page wording → Events (src/content/pages/events.ts).
 * Events: Admin → Events (published and over), newest first, grouped by
 * year with links to each year once there is more than one.
 */
export default function PastEventsArchive({ text, events }: { text: EventsText["pastList"]; events: PublicEvent[] }) {
  const years: { year: string; events: PublicEvent[] }[] = [];
  for (const event of events) {
    const { year } = eventDateTile(event.startsAt);
    const group = years.find((g) => g.year === year);
    if (group) group.events.push(event);
    else years.push({ year, events: [event] });
  }

  return (
    <section
      id="past-events-archive"
      className="event-listing-section past-events-listing section"
    >
      <div className="container">
        <div className="event-listing-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        {years.length > 1 && (
          <nav className="event-years" aria-label={text.yearsMenuLabel}>
            {years.map((g) => (
              <a key={g.year} href={`#past-events-${g.year}`}>
                {g.year} <span>({g.events.length})</span>
              </a>
            ))}
          </nav>
        )}

        {years.length > 0 ? (
          years.map((g) => (
            <section key={g.year} className="event-year" aria-labelledby={`past-events-${g.year}`}>
              <h3 id={`past-events-${g.year}`} className="event-year-heading">
                {g.year}
              </h3>
              <div className="event-grid">
                {g.events.map((event) => (
                  <EventCard key={event.id} event={event} heading="h4" labels={text} />
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="event-empty-state">
            <div className="event-empty-icon">
              <History size={35} aria-hidden="true" />
            </div>

            <span className="event-empty-label">{text.emptyLabel}</span>

            <h3>{text.emptyTitle}</h3>

            <p>{text.emptyText}</p>
          </div>
        )}
      </div>
    </section>
  );
}
