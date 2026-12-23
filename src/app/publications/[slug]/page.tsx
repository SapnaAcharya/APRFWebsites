import { getPageText } from "@/lib/db/page-text";
import { RECORDS_TEXT_PREFIX, recordsText, backLinkText } from "@/content/pages/records";
import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Download, FileText, UserRound } from "lucide-react";
import TypeCover from "@/components/publications/graphics/TypeCover";
import { coverShapes } from "@/components/publications/graphics/coverShapes";
import { EconomicIcon, EnvironmentalIcon, SocialIcon } from "@/components/home/domainIcons";
import { categoryLabels, categoryPaths, formatPublicationDate, type PublicationDomain } from "@/data/publications";
import { getPublicationBySlug, getPublishedSlugs } from "@/lib/db/publications";

/*
 * A publication's own page: /publications/<web address>. Only published
 * records have one. Published pages are prerendered and refresh when the
 * record changes in the admin (PUBLICATIONS_TAG).
 *
 * The record is read inside <Suspense>: a publication published after the
 * build is served at once with the empty frame, then filled in and stored,
 * so later visits get the finished page (see "ISR with Cache Components"
 * in node_modules/next/dist/docs). An unknown address shows the not-found
 * page, marked noindex.
 * Styles: src/styles/pages/publications/detail.css.
 */

/** Never a real web address (records cannot use "_"), so the build always has one sample. */
const PLACEHOLDER = "_";

export async function generateStaticParams() {
  const slugs = await getPublishedSlugs();
  return (slugs.length ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = slug === PLACEHOLDER ? null : await getPublicationBySlug(slug);
  if (!item) return { title: (await getPageText(RECORDS_TEXT_PREFIX, recordsText)).publication.notFound };
  return {
    title: item.title,
    description: item.summary?.slice(0, 200) ?? `${categoryLabels[item.category]} by Apex Policy Research Foundation.`,
  };
}

const domainIcons: Record<PublicationDomain, typeof EconomicIcon> = {
  Economic: EconomicIcon,
  Social: SocialIcon,
  Environmental: EnvironmentalIcon,
};

function fileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function PublicationPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="pub-detail-loading" aria-busy="true" />}>
      <PublicationDetails params={params} />
    </Suspense>
  );
}

async function PublicationDetails({ params }: Props) {
  const { slug } = await params;
  const item = slug === PLACEHOLDER ? null : await getPublicationBySlug(slug);
  if (!item) notFound();

  const { common: c, publication: r } = await getPageText(RECORDS_TEXT_PREFIX, recordsText);
  const label = categoryLabels[item.category];
  const listPath = categoryPaths[item.category];
  const tone = item.domain ? `tone-${item.domain.toLowerCase()}` : "tone-none";
  const DomainIcon = item.domain ? domainIcons[item.domain] : null;

  return (
    <article className={`pub-detail ${tone}`}>
      <header className="pub-detail-hero">
        <nav className="container pub-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">{c.home}</Link>
            </li>
            <li>
              <Link href="/publications">{r.parent}</Link>
            </li>
            <li>
              <Link href={listPath}>{label}s</Link>
            </li>
            <li>
              <span aria-current="page">{item.title}</span>
            </li>
          </ol>
        </nav>

        <div className="container pub-detail-head">
          <p className="pub-detail-tags">
            <span>{label}</span>
            {item.domain && DomainIcon && (
              <span>
                <DomainIcon size={15} />
                {item.domain}
              </span>
            )}
            {item.topic && <span>{item.topic}</span>}
          </p>

          <h1>{item.title}</h1>

          {(item.edition || item.date || item.authors?.length) && (
            <ul className="pub-detail-chips">
              {item.edition && (
                <li>
                  <FileText size={15} aria-hidden="true" />
                  {item.edition}
                </li>
              )}
              {item.date && (
                <li>
                  <CalendarDays size={15} aria-hidden="true" />
                  <time dateTime={item.date}>{formatPublicationDate(item.date)}</time>
                </li>
              )}
              {item.authors?.length ? (
                <li>
                  <UserRound size={15} aria-hidden="true" />
                  {item.authors.join(", ")}
                </li>
              ) : null}
            </ul>
          )}

          {(item.file || item.externalUrl) && (
            <div className="pub-detail-actions">
              {item.file && (
                <a className="pub-detail-action" href={item.file.path} download>
                  <Download size={17} aria-hidden="true" />
                  {r.download} <small>({fileSize(item.file.size)})</small>
                </a>
              )}
              {item.externalUrl && (
                <a
                  className={`pub-detail-action${item.file ? " is-secondary" : ""}`}
                  href={item.externalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {r.readOnline}
                  <ArrowUpRight size={17} aria-hidden="true" />
                  <span className="sr-only"> {c.opensNewTab}</span>
                </a>
              )}
            </div>
          )}
        </div>
      </header>

      <div className="container pub-detail-body">
        <div className={`pub-detail-cover${item.cover ? " has-image" : ""}`}>
          {item.cover ? (
            <Image
              src={item.cover}
              alt={item.coverAlt || `Cover of ${item.title}`}
              width={480}
              height={640}
              sizes="(max-width: 760px) 80vw, 320px"
            />
          ) : (
            <TypeCover shape={coverShapes[item.category]} className="pub-detail-cover-art" />
          )}
        </div>

        <div className="pub-detail-text">
          {item.summary ? (
            <>
              <h2>{r.summary}</h2>
              {item.summary.split(/\n{2,}/).map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </>
          ) : null}

          <Link href={listPath} className="pub-detail-back">
            <ArrowLeft size={16} aria-hidden="true" />
            {backLinkText(r.backLink, label)}
          </Link>
        </div>
      </div>
    </article>
  );
}
