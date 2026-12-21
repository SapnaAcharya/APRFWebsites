import { CalendarSearch } from "lucide-react";
import type { EventsText } from "@/content/pages/events";
import type { PublicEvent } from "@/lib/db/events";
import EventCard from "../EventCard";

/*
 * Wording: Admin → Page wording → Events (src/content/pages/events.ts).
 * Events: Admin → Events (published, not yet over), soonest first. The
 * empty message and the note show only while there are none.
 */
export default function UpcomingEventsLibrary({
  text,
  events,
}: {
  text: EventsText["upcomingList"];
  events: PublicEvent[];
}) {
  return (
    <section
      id="upcoming-events-library"
      className="event-listing-section section"
    >
      <div className="container">
        <div className="event-listing-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        {events.length > 0 ? (
          <div className="event-grid">
            {events.map((event) => (
              <EventCard key={event.id} event={event} labels={text} />
            ))}
          </div>
        ) : (
          <>
            <div className="event-empty-state">
              <div className="event-empty-icon">
                <CalendarSearch size={35} aria-hidden="true" />
              </div>

              <span className="event-empty-label">{text.emptyLabel}</span>

              <h3>{text.emptyTitle}</h3>

              <p>{text.emptyText}</p>
            </div>

            <p className="event-editorial-note">{text.note}</p>
          </>
        )}
      </div>
    </section>
  );
}
