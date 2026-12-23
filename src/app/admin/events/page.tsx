import { Suspense } from "react";
import Link from "next/link";
import { CalendarDays, MapPin } from "lucide-react";
import { requireAdmin } from "@/lib/auth/session";
import { filterEvents, getAdminEvents, parseEventFilter, type EventListFilter } from "@/lib/admin/events";
import { formatEventWhen, formatLabels, isEventFormat, statusLabel } from "@/lib/content/events";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import PageTextCard from "../PageTextCard";
import ImageSlotPicker from "../ImageSlotPicker";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import { RowActions, StatusPill } from "../ListParts";
import { deleteEvent } from "../event-actions";

export const metadata = { title: "Events" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const FILTERS: { value: EventListFilter; label: string }[] = [
  { value: "ALL", label: "All" },
  { value: "UPCOMING", label: "Upcoming" },
  { value: "PAST", label: "Past" },
  { value: "DRAFT", label: "Drafts" },
];

export default function AdminEventsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <EventList searchParams={searchParams} />
    </Suspense>
  );
}

async function EventList({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const filter = parseEventFilter(params.status);
  const [all, library, choices] = await Promise.all([getAdminEvents(), getMediaLibrary(), getSlotChoices()]);
  const rows = filterEvents(all, filter);

  return (
    <AdminShell admin={admin} current="/admin/events" preview={{ path: "/events", title: "Events preview" }}>
      <PageHeader
        title="Events"
        lead="Manage website events. Published events move to Past Events after they end."
        action={{ href: "/admin/events/new", label: "Add Event" }}
      />

      {params.deleted === "1" && (
        <p className="admin-saved" role="status">
          The event was deleted. Its images and files are still in Media.
        </p>
      )}

      <div className="admin-panel-card admin-list-card">
        <div className="admin-list-toolbar">
          <nav className="admin-filters" aria-label="Filter events">
            {FILTERS.map((f) => (
              <Link
                key={f.value}
                href={`/admin/events?status=${f.value.toLowerCase()}`}
                className="admin-filter"
                aria-current={f.value === filter ? "page" : undefined}
              >
                {f.label} <span className="admin-count">{filterEvents(all, f.value).length}</span>
              </Link>
            ))}
          </nav>
        </div>

        {rows.length === 0 ? (
          <p className="admin-empty admin-list-empty">
            {all.length === 0 ? "No events yet. Add the first one." : "No events match this filter."}
          </p>
        ) : (
          <ul className="admin-event-list">
            {rows.map((row) => {
              const timing = {
                startsAt: row.startsAt,
                startTimeSet: row.startTimeSet,
                endsAt: row.endsAt,
                endTimeSet: row.endTimeSet,
              };
              const when = formatEventWhen(timing, row.status);
              const where = [row.venue, isEventFormat(row.format) && row.format !== "IN_PERSON" ? formatLabels[row.format] : null].filter(Boolean).join(" · ");
              return (
                <li key={row.id} className="admin-event-row">
                  <span className="admin-event-cover">
                    {row.cover ? (
                      // eslint-disable-next-line @next/next/no-img-element -- small admin preview of an uploaded image
                      <img src={row.cover} alt="" loading="lazy" />
                    ) : (
                      <CalendarDays size={26} aria-hidden="true" />
                    )}
                  </span>
                  <div className="admin-event-text">
                    <h2><Link href={`/admin/events/${row.id}`}>{row.title}</Link></h2>
                    <p><CalendarDays size={15} aria-hidden="true" /> {when.date}{when.time ? ` · ${when.time}` : ""}</p>
                    {where && <p><MapPin size={15} aria-hidden="true" /> {where}</p>}
                    {(row.photoCount > 0 || row.resourceCount > 0) && (
                      <p className="admin-event-extra">
                        {[row.photoCount ? `${row.photoCount} photo${row.photoCount === 1 ? "" : "s"}` : "", row.resourceCount ? `${row.resourceCount} resource${row.resourceCount === 1 ? "" : "s"}` : ""].filter(Boolean).join(" · ")}
                      </p>
                    )}
                  </div>
                  <div className="admin-event-side">
                    <span className="admin-event-pills">
                      <StatusPill tone={row.status === "past" ? "done" : "live"}>{statusLabel(row.status, row.startTimeSet)}</StatusPill>
                      {!row.isPublished && <StatusPill tone="draft">Draft</StatusPill>}
                    </span>
                    <RowActions
                      name={row.title}
                      view={row.isPublished ? `/events/${row.slug}` : null}
                      edit={`/admin/events/${row.id}`}
                      remove={{ action: deleteEvent, id: row.id, question: `Delete "${row.title}"? This cannot be undone. Its images and files stay in Media.` }}
                    />
                  </div>
                </li>
              );
            })}
          </ul>
        )}
      </div>

      <section className="admin-panel-card" id="event-banners" aria-labelledby="event-banners-title">
        <div className="admin-card-head">
          <div>
            <h2 id="event-banners-title">Page banners</h2>
            <p className="admin-card-sub admin-collection-sub">
              The photo behind the heading of the <Link href="/events/upcoming" className="admin-link">Upcoming</Link> and{" "}
              <Link href="/events/past" className="admin-link">Past</Link> Events pages. Choose any image from the{" "}
              <Link href="/admin/media" className="admin-link">Media Manager</Link>, or keep the default photo.
            </p>
          </div>
        </div>
        {(["events.upcoming.hero", "events.past.hero"] as const).map((slot) => (
          <ImageSlotPicker key={slot} slot={slot} chosenId={choices[slot]} library={library} />
        ))}
      </section>

      <PageTextCard group="events" title="Events page text" />
    </AdminShell>
  );
}
