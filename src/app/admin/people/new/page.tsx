import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getPeopleImageChoices } from "@/lib/admin/people";
import AdminShell from "../../AdminShell";
import EditorLayout, { SideCard } from "../../EditorLayout";
import PersonForm from "../PersonForm";
import { savePerson } from "../../people-actions";

export const metadata = { title: "Add a profile" };

export default function NewPersonPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <NewPerson />
    </Suspense>
  );
}

async function NewPerson() {
  const admin = await requireAdmin();
  const images = await getPeopleImageChoices();

  const aside = (
    <SideCard id="person-steps-title" title="How it works">
      <ol className="admin-side-steps">
        <li>
          Upload the portrait in the <Link href="/admin/media">Media Manager</Link> first, then choose it here.
        </li>
        <li>Choose the group: Advisory Board or Team of Experts.</li>
        <li>Untick “Show this profile on the website” to keep it hidden for now.</li>
      </ol>
    </SideCard>
  );

  return (
    <AdminShell admin={admin} current="/admin/people">
      <EditorLayout
        back={{ href: "/admin/people", label: "All profiles" }}
        title="Add a profile"
        lead="A member of the Advisory Board or the Team of Experts, as shown on the About pages."
        aside={aside}
      >
        <PersonForm action={savePerson} person={null} images={images} />
      </EditorLayout>
    </AdminShell>
  );
}
