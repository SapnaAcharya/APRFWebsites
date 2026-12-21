import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, CalendarDays, Clock, FileText, Images, MapPin, MonitorPlay } from "lucide-react";
import { eventDateTile, formatEventWhen, formatLabels, statusLabel } from "@/lib/content/events";
import type { PublicEvent } from "@/lib/db/events";

/*
 * One event on the Upcoming and Past pages: cover (or a date tile), status,
 * title linking to the event's page, summary, date, time, place, and
 * Register (upcoming events with a registration link) or what the archive
 * holds (photos, resources) for past events.
 * Styles: src/styles/pages/events/event-records.css.
 */
/** labels: "Register" and "Event details", from the list's page wording (Admin → Page wording → Events). */
export default function EventCard({
  event,
  heading: Heading = "h3",
  labels,
}: {
  event: PublicEvent;
  heading?: "h3" | "h4";
  labels: { cardRegister: string; cardDetails: string };
}) {
  const when = formatEventWhen(event, event.status);
  const tile = eventDateTile(event.startsAt);
  const place = event.format === "ONLINE" ? null : event.venue;
  const past = event.status === "past";

  return (
    <article className={`event-card is-${event.status}`}>
      <div className={`event-card-media${event.cover ? " has-image" : ""}`}>
        {event.cover ? (
          <Image
            src={event.cover.path}
            alt={event.cover.alt}
            fill
            sizes="(max-width: 760px) 100vw, 380px"
          />
        ) : (
          // The date is also given in words below; this is the picture of it.
          <div className="event-date-tile" aria-hidden="true">
            <span>{tile.month}</span>
            <b>{tile.day}</b>
            <span>{tile.year}</span>
          </div>
        )}
        <span className={`event-status is-${event.status}`}>{statusLabel(event.status, event.startTimeSet)}</span>
      </div>

      <div className="event-card-body">
        <p className="event-card-format">
          <MonitorPlay size={14} aria-hidden="true" />
          {formatLabels[event.format]}
        </p>

        <Heading className="event-card-title">
          <Link href={event.href}>{event.title}</Link>
        </Heading>

        {event.summary && <p className="event-card-summary">{event.summary}</p>}

        <ul className="event-card-facts">
          <li>
            <CalendarDays size={15} aria-hidden="true" />
            <time dateTime={event.startsAt}>{when.date}</time>
          </li>
          {when.time && (
            <li>
              <Clock size={15} aria-hidden="true" />
              {when.time}
            </li>
          )}
          {(place || event.format !== "ONLINE") && (
            <li>
              <MapPin size={15} aria-hidden="true" />
              {place ?? "Venue to be announced"}
            </li>
          )}
          {past && event.photoCount > 0 && (
            <li>
              <Images size={15} aria-hidden="true" />
              {event.photoCount} {event.photoCount === 1 ? "photo" : "photos"}
            </li>
          )}
          {past && event.resourceCount > 0 && (
            <li>
              <FileText size={15} aria-hidden="true" />
              {event.resourceCount} {event.resourceCount === 1 ? "resource" : "resources"}
            </li>
          )}
        </ul>

        <div className="event-card-actions">
          {!past && event.registrationUrl && (
            <a className="event-register" href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
              {labels.cardRegister}
              <ArrowUpRight size={15} aria-hidden="true" />
              <span className="sr-only"> for {event.title} (opens in a new tab)</span>
            </a>
          )}
          <Link className="event-details-link" href={event.href}>
            {labels.cardDetails}
            <ArrowRight size={15} aria-hidden="true" />
            <span className="sr-only">: {event.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
