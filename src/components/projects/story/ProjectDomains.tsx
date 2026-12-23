import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Mail } from "lucide-react";
import { projectPages, type ProjectPageKey } from "./projectPages";
import { applyText } from "@/lib/content/page-text";
import type { ContentMap } from "@/lib/content/text";
import { formatPublicationDate } from "@/data/publications";
import type { PublicProject } from "@/lib/db/projects";

/*
 * The projects of the Ongoing or Completed page (Admin › Projects), grouped
 * by research domain. Cards use the project's cover, or the domain's
 * photograph when it has none. Until a project is published, one empty
 * slot per research domain is shown instead.
 * Content: projectPages.ts. Styles: .ods-* in src/app/projects/projects-story.css.
 */
/* the titles are page wording (domains.domainTitles, in this order) */
const DOMAIN_LINKS = [
  { key: "economic", href: "/policy-research/economic", image: "/images/research/economic-policy.webp" },
  { key: "social", href: "/policy-research/social", image: "/images/research/social-policy.webp" },
  { key: "environmental", href: "/policy-research/environmental", image: "/images/research/environmental-policy.webp" },
];

/* `saved`: wording edits from Admin → Page wording → Projects (SiteContent "page.projects.*").
   `domainPhotos`: the photos chosen for the homepage research cards (Admin → Homepage), by domain; they are the fallback picture of a project without a cover. */
export default function ProjectDomains({
  page,
  saved,
  projects,
  domainPhotos = {},
}: {
  page: ProjectPageKey;
  saved: ContentMap;
  projects: PublicProject[];
  domainPhotos?: Partial<Record<string, string>>;
}) {
  const { domains, workflow } = applyText(projectPages[page], saved, `page.projects.${page}`);
  const titleId = `${page}-domains-title`;
  const DOMAINS = DOMAIN_LINKS.map((d, i) => ({ ...d, image: domainPhotos[d.key] ?? d.image, title: domains.domainTitles[i] ?? d.key }));

  /* one group per research domain (in the site's order), then projects without one */
  const groups = [
    ...DOMAINS.map((d) => ({ ...d, items: projects.filter((p) => p.domain?.toLowerCase() === d.key) })),
    { key: "other", title: domains.otherTitle, href: "", image: "", items: projects.filter((p) => !p.domain) },
  ].filter((g) => g.items.length > 0);

  return (
    <section className="ods" id="project-list" aria-labelledby={titleId}>
      <div className="container">
        <header className="o-heading">
          <span className="section-label">{domains.label}</span>
          <h2 id={titleId} className="section-heading">
            {domains.heading} <span className="green-text">{domains.headingAccent}</span>
          </h2>
          <p>{domains.text}</p>
        </header>

        {projects.length ? (
          groups.map((group) => (
            <section key={group.key} className="ods-group" aria-labelledby={`${page}-group-${group.key}`}>
              <h3 id={`${page}-group-${group.key}`} className={`ods-group-title is-${group.key}`}>
                {group.title}
                {group.href && (
                  <Link href={group.href} className="ods-group-link">
                    {domains.areaLink} <ArrowUpRight size={14} aria-hidden="true" />
                  </Link>
                )}
              </h3>
              <div className="ods-grid">
                {group.items.map((project) => {
                  const fallback = DOMAINS.find((d) => d.key === project.domain?.toLowerCase())?.image;
                  const stage = project.stage ? workflow.stages[project.stage - 1] : null;
                  const dates = [project.startDate, project.endDate].filter(Boolean).map((d) => formatPublicationDate(d!)).join(" – ");
                  return (
                    <article key={project.id} className={`ods-card is-${project.domain?.toLowerCase() ?? "none"}`}>
                      {(project.cover || fallback) && (
                        <div className="ods-photo">
                          <Image
                            src={project.cover?.path ?? fallback!}
                            alt={project.cover?.alt ?? ""}
                            fill
                            sizes="(max-width: 900px) 100vw, 380px"
                          />
                        </div>
                      )}
                      <div className="ods-body">
                        {project.topic && <span className="ods-topic">{project.topic}</span>}
                        <h4>
                          <Link href={project.href}>{project.title}</Link>
                        </h4>
                        {project.summary && <p>{project.summary}</p>}
                        {dates && <small className="ods-meta">{dates}</small>}
                        {stage && (
                          <small className="ods-meta">
                            {domains.stage} {project.stage} {domains.of} {workflow.stages.length}: {stage.title}
                          </small>
                        )}
                        <Link href={project.href} className="ods-link">
                          {domains.viewProject} <ArrowUpRight size={16} aria-hidden="true" />
                          <span className="sr-only">: {project.title}</span>
                        </Link>
                      </div>
                    </article>
                  );
                })}
              </div>
            </section>
          ))
        ) : (
          <div className="ods-grid">
            {DOMAINS.map((d) => (
              <article key={d.key} className={`ods-card is-${d.key}`}>
                <div className="ods-photo"><Image src={d.image} alt="" fill sizes="(max-width: 900px) 100vw, 380px" /></div>
                <div className="ods-body">
                  <h3>{d.title}</h3>
                  <div className="ods-slot"><strong>{domains.slotTitle}</strong><small>{domains.slotText}</small></div>
                  <Link href={d.href} className="ods-link">{domains.exploreArea} <ArrowUpRight size={16} aria-hidden="true" /></Link>
                </div>
              </article>
            ))}
          </div>
        )}

        <p className="ods-note">
          <Mail size={17} aria-hidden="true" />
          <span>
            {domains.note}{" "}
            <Link href="/contact">{domains.contactLink}</Link>.
          </span>
        </p>
      </div>
    </section>
  );
}
