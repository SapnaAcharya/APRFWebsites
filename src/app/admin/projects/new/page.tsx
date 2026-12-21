import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getProjectImageChoices } from "@/lib/admin/projects";
import AdminShell from "../../AdminShell";
import EditorLayout, { SideCard } from "../../EditorLayout";
import ProjectForm from "../ProjectForm";
import { saveProject } from "../../project-actions";

export const metadata = { title: "Add a project" };

export default function NewProjectPage() {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <NewProject />
    </Suspense>
  );
}

async function NewProject() {
  const admin = await requireAdmin();
  const images = await getProjectImageChoices();

  const aside = (
    <SideCard id="project-steps-title" title="How it works">
      <ol className="admin-side-steps">
        <li>Fill in the details. Leave “Publish on the website” unticked to save a draft.</li>
        <li>
          Upload the cover in the <Link href="/admin/media">Media Manager</Link> first, then choose it here.
        </li>
        <li>On the next screen, add photos and reports.</li>
      </ol>
    </SideCard>
  );

  return (
    <AdminShell admin={admin} current="/admin/projects">
      <EditorLayout
        back={{ href: "/admin/projects", label: "All projects" }}
        title="Add a project"
        lead="Save as a draft while preparing the content; publish when it is ready for visitors."
        aside={aside}
      >
        <ProjectForm action={saveProject} project={null} images={images} />
      </EditorLayout>
    </AdminShell>
  );
}
