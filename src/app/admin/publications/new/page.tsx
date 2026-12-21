import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getMediaLibrary } from "@/lib/admin/media";
import AdminShell from "../../AdminShell";
import EditorLayout, { SideCard } from "../../EditorLayout";
import { createPublication } from "../../publication-actions";
import PublicationForm from "../PublicationForm";

export const metadata = { title: "Add a publication" };

export default function NewPublicationPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <NewPublication />
    </Suspense>
  );
}

async function NewPublication() {
  const admin = await requireAdmin();
  const library = await getMediaLibrary();

  const aside = (
    <SideCard id="pub-steps-title" title="How it works">
      <ol className="admin-side-steps">
        <li>Fill in the details and save. It is saved as a draft, not shown on the website.</li>
        <li>
          Add the PDF and cover in the <Link href="/admin/media">Media Manager</Link> first, then choose them here.
        </li>
        <li>Publish it on the next screen, once it has a PDF or a link.</li>
      </ol>
    </SideCard>
  );

  return (
    <AdminShell admin={admin} current="/admin/publications">
      <EditorLayout
        back={{ href: "/admin/publications", label: "All publications" }}
        title="Add a publication"
        lead="It is saved as a draft. You can publish it on the next screen, once it has a PDF or a link."
        aside={aside}
      >
        <PublicationForm
          action={createPublication}
          record={null}
          images={library.filter((m) => m.mimeType.startsWith("image/"))}
          pdfs={library.filter((m) => m.mimeType === "application/pdf")}
          submitLabel="Save draft"
        />
      </EditorLayout>
    </AdminShell>
  );
}
