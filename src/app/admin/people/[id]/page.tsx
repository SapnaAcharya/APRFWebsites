import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminPerson, getPeopleImageChoices } from "@/lib/admin/people";
import AdminShell from "../../AdminShell";
import ConfirmSubmit from "../../ConfirmSubmit";
import EditorLayout, { SideCard, SideFacts } from "../../EditorLayout";
import { StatusPill } from "../../ListParts";
import PersonForm from "../PersonForm";
import { deletePerson, savePerson } from "../../people-actions";

export const metadata = { title: "Edit profile" };
type Params = Promise<{ id: string }>;

const dateTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default function EditPersonPage({ params }: { params: Params }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <EditPerson params={params} />
    </Suspense>
  );
}

async function EditPerson({ params }: { params: Params }) {
  const admin = await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const [person, images] = await Promise.all([getAdminPerson(id), getPeopleImageChoices()]);
  if (!person) notFound();

  const board = person.category === "ADVISORY_BOARD";
  const page = board ? "/about/advisory-board" : "/about/team";
  const initials = person.name.split(/\s+/).filter(Boolean).slice(0, 2).map((w) => w[0]).join("").toUpperCase();

  const aside = (
    <>
      <SideCard id="person-card-title" title="Profile card">
        <div className="admin-side-person">
          {person.image ? (
            // eslint-disable-next-line @next/next/no-img-element -- admin preview of an uploaded portrait
            <img src={person.image} alt="" />
          ) : (
            <span aria-hidden="true">{initials}</span>
          )}
          <div>
            <strong>{person.name}</strong>
            <small>{person.designation}</small>
          </div>
        </div>
        <p className="admin-side-pills">
          <StatusPill tone={person.isActive ? "live" : "draft"}>{person.isActive ? "Visible" : "Hidden"}</StatusPill>
          <StatusPill tone="hidden">{board ? "Advisory Board" : "Team of Experts"}</StatusPill>
        </p>
        <SideFacts
          items={[
            ["Display order", String(person.sortOrder)],
            ["Last changed", dateTime.format(person.updatedAt)],
          ]}
        />
      </SideCard>

      <SideCard id="person-delete-title" title="Delete" tone="danger">
        <form action={deletePerson}>
          <input type="hidden" name="id" value={person.id} />
          <p className="admin-help">
            Removes this profile from the website and the admin. To take it off the website for now, untick “Show this
            profile on the website” instead.
          </p>
          <ConfirmSubmit question={`Delete ${person.name}'s profile? This cannot be undone.`} className="admin-button is-danger">
            Delete profile
          </ConfirmSubmit>
        </form>
      </SideCard>
    </>
  );

  return (
    <AdminShell admin={admin} current="/admin/people">
      <EditorLayout
        back={{ href: "/admin/people", label: "All profiles" }}
        title={person.name}
        lead="Edit the profile, then save."
        view={person.isActive ? { href: page, label: board ? "View Advisory Board" : "View Team" } : null}
        aside={aside}
      >
        <PersonForm action={savePerson} person={person} images={images} />
      </EditorLayout>
    </AdminShell>
  );
}
