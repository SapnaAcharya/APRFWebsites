import { Suspense } from "react";
import { notFound } from "next/navigation";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminProject, getProjectAttachments, getProjectImageChoices, PROJECT_STAGE_NAMES } from "@/lib/admin/projects";
import { getMediaLibrary } from "@/lib/admin/media";
import PhotosEditor from "../../PhotosEditor";
import ResourcesEditor from "../../ResourcesEditor";
import AdminShell from "../../AdminShell";
import ConfirmSubmit from "../../ConfirmSubmit";
import EditorLayout, { EditorCard, SideCard, SideFacts } from "../../EditorLayout";
import { StatusPill } from "../../ListParts";
import ProjectForm from "../ProjectForm";
import { deleteProject, saveProject } from "../../project-actions";

export const metadata = { title: "Edit project" };
type Params = Promise<{ id: string }>;
type SearchParams = Promise<Record<string, string | string[] | undefined>>;

const day = new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", day: "numeric", month: "short", year: "numeric" });
const dateTime = new Intl.DateTimeFormat("en-GB", {
  timeZone: "Asia/Kathmandu",
  day: "numeric",
  month: "short",
  year: "numeric",
  hour: "2-digit",
  minute: "2-digit",
});

export default function EditProjectPage({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <EditProject params={params} searchParams={searchParams} />
    </Suspense>
  );
}

async function EditProject({ params, searchParams }: { params: Params; searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const id = Number((await params).id);
  if (!Number.isInteger(id) || id < 1) notFound();
  const created = (await searchParams).created === "1";
  const [project, images, library, attachments] = await Promise.all([
    getAdminProject(id),
    getProjectImageChoices(),
    getMediaLibrary(),
    getProjectAttachments(id),
  ]);
  if (!project) notFound();

  const completed = project.status === "COMPLETED";
  const stage = !completed && project.stage ? `Stage ${project.stage}: ${PROJECT_STAGE_NAMES[project.stage - 1] ?? ""}` : "";

  const aside = (
    <>
      <SideCard id="project-status-title" title="Status">
        <p className="admin-side-pills">
          <StatusPill tone={project.isPublished ? "live" : "draft"}>{project.isPublished ? "Published" : "Draft"}</StatusPill>
          <StatusPill tone={completed ? "done" : "hidden"}>{completed ? "Completed" : "Ongoing"}</StatusPill>
        </p>
        {project.isPublished ? (
          <p className="admin-help">
            On the website:{" "}
            <a href={`/projects/${project.slug}`} target="_blank" rel="noopener noreferrer">
              /projects/{project.slug}
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        ) : (
          <p className="admin-help">
            A draft, not visible to visitors. Tick “Publish on the website” in the form and save to show it.
          </p>
        )}
      </SideCard>

      <SideCard id="project-facts-title" title="At a glance">
        <SideFacts
          items={[
            ["Domain", project.domain],
            ["Research area", project.topic],
            ["Stage", stage],
            ["Start date", project.startDate ? day.format(project.startDate) : ""],
            ["End date", project.endDate ? day.format(project.endDate) : ""],
            ["Photos", attachments.photoIds.length ? String(attachments.photoIds.length) : ""],
            ["Documents", attachments.resources.length ? String(attachments.resources.length) : ""],
            ["Last changed", dateTime.format(project.updatedAt)],
          ]}
        />
      </SideCard>

      <SideCard id="project-delete-title" title="Delete" tone="danger">
        <form action={deleteProject}>
          <input type="hidden" name="id" value={project.id} />
          <p className="admin-help">
            Removes this project from the website and the admin. Its images and files stay in the Media Manager.
          </p>
          <ConfirmSubmit question={`Delete “${project.title}”? This cannot be undone.`} className="admin-button is-danger">
            Delete project
          </ConfirmSubmit>
        </form>
      </SideCard>
    </>
  );

  return (
    <AdminShell admin={admin} current="/admin/projects">
      <EditorLayout
        back={{ href: "/admin/projects", label: "All projects" }}
        title={project.title}
        lead="Edit the details, then save. Photos and documents save on their own, further down."
        view={project.isPublished ? { href: `/projects/${project.slug}`, label: "View on website" } : null}
        aside={aside}
      >
        {created && (
          <p className="admin-saved admin-editor-flash" role="status">
            Saved.
          </p>
        )}
        <ProjectForm action={saveProject} project={project} images={images} />

        <EditorCard id="project-photos-title" title="Photos">
          <PhotosEditor
            owner="project"
            ownerId={project.id}
            images={library.filter((m) => m.mimeType.startsWith("image/"))}
            chosen={attachments.photoIds}
            what="project"
          />
        </EditorCard>

        <EditorCard id="project-resources-title" title="Reports and documents">
          <ResourcesEditor
            owner="project"
            ownerId={project.id}
            resources={attachments.resources}
            pdfs={library.filter((m) => m.mimeType === "application/pdf")}
            help="Reports, briefs and other documents of the project."
            placeholder="e.g. Final report"
          />
        </EditorCard>
      </EditorLayout>
    </AdminShell>
  );
}
