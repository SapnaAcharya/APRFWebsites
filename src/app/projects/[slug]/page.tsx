import { getPageText } from "@/lib/db/page-text";
import { RECORDS_TEXT_PREFIX, recordsText, backLinkText } from "@/content/pages/records";
import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Download, ExternalLink, Layers } from "lucide-react";
import { projectPages } from "@/components/projects/story/projectPages";
import { applyText } from "@/lib/content/page-text";
import { formatPublicationDate } from "@/data/publications";
import { getSiteContent } from "@/lib/db/queries";
import { getProjectBySlug, getPublishedProjectSlugs } from "@/lib/db/projects";

/*
 * A project's own page: /projects/<web address>. Only published projects
 * have one. Same pattern as an event's page: prerendered for the projects
 * known at build time, read inside <Suspense> so projects published later
 * are served at once and then stored (see "ISR with Cache Components" in
 * node_modules/next/dist/docs).
 * Ongoing projects show the "How we work" stage they have reached; stage
 * names are the Ongoing Projects page's wording (Admin › Page wording).
 * Styles: src/styles/components/record-detail.css.
 */

/** Never a real web address (projects cannot use "_"), so the build always has one sample. */
const PLACEHOLDER = "_";

export async function generateStaticParams() {
  const slugs = await getPublishedProjectSlugs();
  return (slugs.length ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = slug === PLACEHOLDER ? null : await getProjectBySlug(slug);
  if (!project) return { title: (await getPageText(RECORDS_TEXT_PREFIX, recordsText)).project.notFound };
  return {
    title: project.title,
    description: (project.summary ?? project.description).slice(0, 200),
  };
}

function fileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function ProjectPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="record-detail-loading" aria-busy="true" />}>
      <ProjectDetails params={params} />
    </Suspense>
  );
}

async function ProjectDetails({ params }: Props) {
  const { slug } = await params;
  const project = slug === PLACEHOLDER ? null : await getProjectBySlug(slug);
  if (!project) notFound();

  const { common: c, project: r } = await getPageText(RECORDS_TEXT_PREFIX, recordsText);
  const ongoing = project.status === "ONGOING";
  const list = ongoing
    ? { href: "/projects/ongoing", label: r.ongoingList }
    : { href: "/projects/completed", label: r.completedList };
  const stages = ongoing
    ? applyText(projectPages.ongoing, await getSiteContent("page.projects.ongoing."), "page.projects.ongoing").workflow.stages
    : [];
  const paragraphs = project.description.split(/\n{2,}/).filter(Boolean);
  const objectives = project.objectives?.split(/\n{2,}/).filter(Boolean) ?? [];
  const dates =
    project.startDate || project.endDate
      ? [project.startDate && formatPublicationDate(project.startDate), project.endDate && formatPublicationDate(project.endDate)]
          .filter(Boolean)
          .join(" – ")
      : null;

  return (
    <article className="record-detail">
      <header className="record-detail-hero">
        <nav className="container record-detail-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">{c.home}</Link>
            </li>
            <li>
              <Link href="/projects">{r.parent}</Link>
            </li>
            <li>
              <Link href={list.href}>{list.label}</Link>
            </li>
            <li>
              <span aria-current="page">{project.title}</span>
            </li>
          </ol>
        </nav>

        <div className="container record-detail-head">
          <p className="record-detail-tags">
            <span className={`record-status ${ongoing ? "" : "is-done"}`}>{ongoing ? r.ongoingTag : r.completedTag}</span>
            {project.domain && <span>{project.domain} {r.domainSuffix}</span>}
            {project.topic && <span>{project.topic}</span>}
          </p>

          <h1>{project.title}</h1>

          {project.summary && <p className="record-detail-summary">{project.summary}</p>}

          {(dates || (project.stage && stages[project.stage - 1])) && (
            <ul className="record-detail-facts">
              {dates && (
                <li>
                  <CalendarDays size={17} aria-hidden="true" />
                  {dates}
                </li>
              )}
              {project.stage && stages[project.stage - 1] && (
                <li>
                  <Layers size={17} aria-hidden="true" />
                  {r.stage} {project.stage} {r.of} {stages.length}: {stages[project.stage - 1].title}
                </li>
              )}
            </ul>
          )}
        </div>
      </header>

      <div className="container record-detail-body">
        <div className={`record-detail-main${project.cover ? " has-cover" : ""}`}>
          {project.cover && (
            <div className="record-detail-cover">
              <Image
                src={project.cover.path}
                alt={project.cover.alt}
                width={project.cover.width ?? 1200}
                height={project.cover.height ?? 750}
                sizes="(max-width: 860px) 100vw, 520px"
                priority
              />
            </div>
          )}
          <div className="record-detail-text">
            <h2>{r.about}</h2>
            {paragraphs.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
        </div>

        {objectives.length > 0 && (
          <section className="record-detail-section record-detail-text" aria-labelledby="project-objectives">
            <h2 id="project-objectives">{r.objectives}</h2>
            {objectives.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </section>
        )}

        {project.stage && stages.length > 0 && (
          <section className="record-detail-section" aria-labelledby="project-stage">
            <h2 id="project-stage">{r.stands}</h2>
            <ol className="record-stages">
              {stages.map((s, i) => {
                const n = i + 1;
                const state = n < project.stage! ? "is-done" : n === project.stage ? "is-current" : "";
                return (
                  <li key={s.title} className={state} aria-current={n === project.stage ? "step" : undefined}>
                    <span>
                      {r.stage} {n}
                      {n < project.stage! ? ` · ${r.stageDone}` : n === project.stage ? ` · ${r.stageCurrent}` : ""}
                    </span>
                    {s.title}
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {project.partners.length > 0 && (
          <section className="record-detail-section" aria-labelledby="project-partners">
            <h2 id="project-partners">{r.partners}</h2>
            <ul className="record-partners">
              {project.partners.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </section>
        )}

        {project.photos.length > 0 && (
          <section className="record-detail-section" aria-labelledby="project-photos">
            <h2 id="project-photos">{c.photos}</h2>
            <ul className="record-gallery">
              {project.photos.map((photo) => (
                <li key={photo.path}>
                  <a href={photo.path} target="_blank" rel="noopener noreferrer">
                    <Image
                      src={photo.path}
                      alt={photo.alt}
                      width={photo.width ?? 800}
                      height={photo.height ?? 600}
                      sizes="(max-width: 600px) 100vw, (max-width: 1000px) 50vw, 380px"
                    />
                    <span className="sr-only"> {c.openFullSize}</span>
                  </a>
                </li>
              ))}
            </ul>
          </section>
        )}

        {project.resources.length > 0 && (
          <section className="record-detail-section" aria-labelledby="project-resources">
            <h2 id="project-resources">{r.documents}</h2>
            <ul className="record-resources">
              {project.resources.map((res) => (
                <li key={res.href + res.label}>
                  {res.isFile ? (
                    <a href={res.href} download>
                      <Download size={18} aria-hidden="true" />
                      <span>{res.label}</span>
                      <small>{c.pdf}{res.size ? `, ${fileSize(res.size)}` : ""}</small>
                    </a>
                  ) : (
                    <a href={res.href} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={18} aria-hidden="true" />
                      <span>{res.label}</span>
                      <small>
                        {c.link}<span className="sr-only"> {c.opensNewTab}</span>
                      </small>
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </section>
        )}

        <Link href={list.href} className="record-detail-back">
          <ArrowLeft size={16} aria-hidden="true" />
          {backLinkText(r.backLink, list.label)}
        </Link>
      </div>
    </article>
  );
}
