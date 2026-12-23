import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getMediaLibrary } from "@/lib/admin/media";
import { getAdminEvent } from "@/lib/admin/events";
import { formatLabels, statusLabel } from "@/lib/content/events";
import AdminShell from "../../AdminShell";
import ConfirmSubmit from "../../ConfirmSubmit";
import SaveForm from "../../SaveForm";
import PhotosEditor from "../../PhotosEditor";
import ResourcesEditor from "../../ResourcesEditor";
import EditorLayout, { EditorCard, SideCard, SideFacts } from "../../EditorLayout";
import { StatusPill } from "../../ListParts";
import { deleteEvent, setEventPublished, updateEvent } from "../../event-actions";
import EventForm from "../EventForm";

export const metadata = { title: "Edit event" };

type Params = Promise<{ id: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

export default function EditEventPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <EditEvent params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function EditEvent({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const { id } = await params;
  const created = (await searchParams).created === "1";

  const eventId = Number(id);
  if (!Number.isInteger(eventId)) notFound();
  const [event, library] = await Promise.all([getAdminEvent(eventId), getMediaLibrary()]);
  if (!event) notFound();

  const images = library.filter((m) => m.mimeType.startsWith("image/"));
  const pdfs = library.filter((m) => m.mimeType === "application/pdf");
  const when = [event.startDate, event.startTime].filter(Boolean).join(", ");
  const ends = [event.endDate, event.endTime].filter(Boolean).join(", ");

  const aside = (
    <>
      <SideCard id="event-status-title" title="Status">
        <p className="admin-side-pills">
          <StatusPill tone={event.isPublished ? "live" : "draft"}>{event.isPublished ? "Published" : "Draft"}</StatusPill>
          <StatusPill tone={event.status === "past" ? "done" : "hidden"}>
            {statusLabel(event.status, event.startTime !== "")}
          </StatusPill>
        </p>
        {event.isPublished ? (
          <p className="admin-help">
            On the website since {event.publishedAt ?? "-"}:{" "}
            <a href={`/events/${event.slug}`} target="_blank" rel="noopener noreferrer">
              /events/{event.slug}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
            . It is listed under {event.status === "past" ? "Past Events" : "Upcoming Events"}.
          </p>
        ) : (
          <p className="admin-help">Not on the website. Publish it when the details are ready.</p>
        )}
        <SaveForm
          action={setEventPublished}
          submitLabel={event.isPublished ? "Unpublish" : "Publish"}
          className="admin-side-form"
        >
          <input type="hidden" name="id" value={event.id} />
          <input type="hidden" name="publish" value={event.isPublished ? "0" : "1"} />
        </SaveForm>
      </SideCard>

      <SideCard id="event-facts-title" title="At a glance">
        <SideFacts
          items={[
            ["Starts", when],
            ["Ends", ends],
            ["Format", formatLabels[event.format]],
            ["Venue", event.format === "ONLINE" ? "Online" : event.venue],
            ["Registration", event.registrationUrl ? "Link added" : ""],
            ["Photos", event.photoIds.length ? String(event.photoIds.length) : ""],
            ["Resources", event.resources.length ? String(event.resources.length) : ""],
          ]}
        />
      </SideCard>

      <SideCard id="event-delete-title" title="Delete" tone="danger">
        <form action={deleteEvent}>
          <input type="hidden" name="id" value={event.id} />
          <p className="admin-help">
            Removes this event from the website and the admin. Its images and files stay in the Media Manager.
          </p>
          <ConfirmSubmit question={`Delete "${event.title}"? This cannot be undone.`} className="admin-button is-danger">
            Delete event
          </ConfirmSubmit>
        </form>
      </SideCard>
    </>
  );

  return (
    <AdminShell admin={admin} current="/admin/events">
      <EditorLayout
        back={{ href: "/admin/events", label: "All events" }}
        title={event.title}
        lead="Edit the details, then save. Photos and resources save on their own, further down."
        view={event.isPublished ? { href: `/events/${event.slug}`, label: "View on website" } : null}
        aside={aside}
      >
        {created && (
          <p className="admin-saved admin-editor-flash" role="status">
            Saved as a draft.
          </p>
        )}
        <EventForm action={updateEvent} record={event} images={images} submitLabel="Save changes" />

        <EditorCard id="event-photos-title" title="Photos">
          <PhotosEditor owner="event" ownerId={event.id} images={images} chosen={event.photoIds} what="event" />
        </EditorCard>

        <EditorCard id="event-resources-title" title="Resources">
          <ResourcesEditor
            owner="event"
            ownerId={event.id}
            resources={event.resources}
            pdfs={pdfs}
            help="Slides, reports and other material from the event."
            placeholder="e.g. Presentation slides"
          />
        </EditorCard>
      </EditorLayout>
    </AdminShell>
  );
}
