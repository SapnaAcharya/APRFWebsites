import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getMediaLibrary } from "@/lib/admin/media";
import AdminShell from "../../AdminShell";
import EditorLayout, { SideCard } from "../../EditorLayout";
import { createEvent } from "../../event-actions";
import EventForm from "../EventForm";

export const metadata = { title: "Add an event" };

export default function NewEventPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <NewEvent />
    </Suspense>
  );
}

async function NewEvent() {
  const admin = await requireAdmin();
  const library = await getMediaLibrary();

  const aside = (
    <SideCard id="event-steps-title" title="How it works">
      <ol className="admin-side-steps">
        <li>Fill in the details and save. It is saved as a draft, not shown on the website.</li>
        <li>
          Upload the cover in the <Link href="/admin/media">Media Manager</Link> first, then choose it here.
        </li>
        <li>On the next screen, publish it and add photos and resources.</li>
        <li>After its date it moves to Past Events by itself.</li>
      </ol>
    </SideCard>
  );

  return (
    <AdminShell admin={admin} current="/admin/events">
      <EditorLayout
        back={{ href: "/admin/events", label: "All events" }}
        title="Add an event"
        lead="It is saved as a draft. On the next screen you can publish it, and later add photos and resources."
        aside={aside}
      >
        <EventForm
          action={createEvent}
          record={null}
          images={library.filter((m) => m.mimeType.startsWith("image/"))}
          submitLabel="Save draft"
        />
      </EditorLayout>
    </AdminShell>
  );
}
