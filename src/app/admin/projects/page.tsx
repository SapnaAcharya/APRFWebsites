import { Suspense } from "react";
import Link from "next/link";
import { requireAdmin } from "@/lib/auth/session";
import { getAdminProjects } from "@/lib/admin/projects";
import AdminShell from "../AdminShell";
import PageHeader from "../PageHeader";
import PageTextCard from "../PageTextCard";
import ImageSlotPicker from "../ImageSlotPicker";
import { getMediaLibrary, getSlotChoices } from "@/lib/admin/media";
import { RowActions, StatusPill, Thumb } from "../ListParts";
import { deleteProject } from "../project-actions";
import ProjectPageSettingsEditor from "./ProjectPageSettingsEditor";
import { getProjectPageSettings } from "@/lib/db/project-page-settings";

export const metadata = { title: "Projects" };

type SearchParams = Promise<Record<string, string | string[] | undefined>>;
type Tab = "all" | "ongoing" | "completed";

const TABS: { value: Tab; label: string }[] = [
  { value: "all", label: "All" },
  { value: "ongoing", label: "Ongoing" },
  { value: "completed", label: "Completed" },
];

const dateFormat = new Intl.DateTimeFormat("en-GB", { timeZone: "Asia/Kathmandu", month: "short", year: "numeric" });

export default function AdminProjectsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="admin-loading">Loading…</p>}>
      <Projects searchParams={searchParams} />
    </Suspense>
  );
}

async function Projects({ searchParams }: { searchParams: SearchParams }) {
  const admin = await requireAdmin();
  const params = await searchParams;
  const tab: Tab = params.status === "ongoing" || params.status === "completed" ? params.status : "all";
  const [projects, library, choices, pageSettings] = await Promise.all([getAdminProjects(), getMediaLibrary(), getSlotChoices(), getProjectPageSettings()]);
  const counts: Record<Tab, number> = {
    all: projects.length,
    ongoing: projects.filter((p) => p.status !== "COMPLETED").length,
    completed: projects.filter((p) => p.status === "COMPLETED").length,
  };
  const shown = projects.filter((p) => tab === "all" || (tab === "completed") === (p.status === "COMPLETED"));

  return (
    <AdminShell admin={admin} current="/admin/projects" preview={{ path: "/projects", title: "Projects preview" }}>
      <PageHeader
        title="Projects"
        lead="Manage projects shown on the website. Drafts stay private until published."
        action={{ href: "/admin/projects/new", label: "Add Project" }}
      />

      <div className="admin-panel-card admin-list-card">
        <div className="admin-list-toolbar">
          <nav className="admin-filters" aria-label="Filter projects">
            {TABS.map((t) => (
              <Link
                key={t.value}
                href={t.value === "all" ? "/admin/projects" : `/admin/projects?status=${t.value}`}
                className="admin-filter"
                aria-current={t.value === tab ? "page" : undefined}
              >
                {t.label} <span className="admin-count">{counts[t.value]}</span>
              </Link>
            ))}
          </nav>
        </div>

        {shown.length === 0 ? (
          <p className="admin-empty admin-list-empty">
            {projects.length === 0
              ? "No projects yet. Add the first project when its information is approved."
              : `No ${tab} projects yet.`}
          </p>
        ) : (
          <div className="admin-table-wrap">
            <table className="admin-table admin-list-table">
              <caption className="sr-only">Projects, newest change first</caption>
              <thead>
                <tr>
                  <th scope="col">Title</th>
                  <th scope="col">Domain</th>
                  <th scope="col">Status</th>
                  <th scope="col">Start date</th>
                  <th scope="col">On website</th>
                  <th scope="col"><span className="sr-only">Actions</span></th>
                </tr>
              </thead>
              <tbody>
                {shown.map((project) => {
                  const done = project.status === "COMPLETED";
                  return (
                    <tr key={project.id}>
                      <td>
                        <div className="admin-list-title">
                          <Thumb src={project.cover?.mimeType.startsWith("image/") ? project.cover.path : null} />
                          <span>
                            <Link href={`/admin/projects/${project.id}`}>{project.title}</Link>
                            {project.topic && <small>{project.topic}</small>}
                          </span>
                        </div>
                      </td>
                      <td>{project.domain ?? <span className="admin-muted-text">Not set</span>}</td>
                      <td><StatusPill tone={done ? "done" : "live"}>{done ? "Completed" : "Ongoing"}</StatusPill></td>
                      <td className="admin-nowrap">{project.startDate ? dateFormat.format(project.startDate) : <span className="admin-muted-text">Not set</span>}</td>
                      <td><StatusPill tone={project.isPublished ? "live" : "draft"}>{project.isPublished ? "Published" : "Draft"}</StatusPill></td>
                      <td>
                        <RowActions
                          name={project.title}
                          view={project.isPublished ? `/projects/${project.slug}` : null}
                          edit={`/admin/projects/${project.id}`}
                          remove={{ action: deleteProject, id: project.id, question: `Delete “${project.title}”? This cannot be undone.` }}
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <section className="admin-panel-card" id="project-banners" aria-labelledby="project-banners-title">
        <div className="admin-card-head">
          <div>
            <h2 id="project-banners-title">Page banners</h2>
            <p className="admin-card-sub admin-collection-sub">
              The photo behind the heading of the{" "}
              <Link href="/projects/ongoing" className="admin-link">Ongoing</Link> and{" "}
              <Link href="/projects/completed" className="admin-link">Completed</Link> Projects pages. Choose any image from the{" "}
              <Link href="/admin/media" className="admin-link">Media Manager</Link>, or keep the default photo.
            </p>
          </div>
        </div>
        {(["projects.ongoing.hero", "projects.completed.hero"] as const).map((slot) => (
          <ImageSlotPicker key={slot} slot={slot} chosenId={choices[slot]} library={library} />
        ))}
      </section>

      <PageTextCard group="projects" title="Projects page text" />
      <ProjectPageSettingsEditor settings={pageSettings} />
    </AdminShell>
  );
}
