import { getPageText } from "@/lib/db/page-text";
import { RECORDS_TEXT_PREFIX, recordsText, backLinkText } from "@/content/pages/records";
import { Suspense } from "react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowUpRight, CalendarDays, Clock, Download, ExternalLink, MapPin, MonitorPlay } from "lucide-react";
import { formatEventWhen, formatLabels, statusLabel } from "@/lib/content/events";
import { getEventBySlug, getPublishedEventSlugs } from "@/lib/db/events";

/*
 * An event's own page: /events/<web address>. Only published events have
 * one. Same pattern as a publication's page (src/app/publications/[slug]):
 * prerendered for the events known at build time, read inside <Suspense>
 * so events published later are served at once and then stored.
 * The registration link shows only while the event is upcoming; photos and
 * resources show once added.
 * Styles: src/styles/components/record-detail.css.
 */

/** Never a real web address (events cannot use "_"), so the build always has one sample. */
const PLACEHOLDER = "_";

export async function generateStaticParams() {
  const slugs = await getPublishedEventSlugs();
  return (slugs.length ? slugs : [PLACEHOLDER]).map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = slug === PLACEHOLDER ? null : await getEventBySlug(slug);
  const text = await getPageText(RECORDS_TEXT_PREFIX, recordsText);
  if (!event) return { title: text.event.notFound };
  return {
    title: event.title,
    description: event.summary?.slice(0, 200) ?? text.event.defaultDescription,
  };
}

function fileSize(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
  return `${Math.max(1, Math.round(bytes / 1024))} KB`;
}

export default function EventPage({ params }: Props) {
  return (
    <Suspense fallback={<div className="record-detail-loading" aria-busy="true" />}>
      <EventDetails params={params} />
    </Suspense>
  );
}

async function EventDetails({ params }: Props) {
  const { slug } = await params;
  const event = slug === PLACEHOLDER ? null : await getEventBySlug(slug);
  if (!event) notFound();

  const past = event.status === "past";
  const when = formatEventWhen(event, event.status);
  const { common: c, event: r } = await getPageText(RECORDS_TEXT_PREFIX, recordsText);
  const list = past ? { href: "/events/past", label: r.pastList } : { href: "/events/upcoming", label: r.upcomingList };
  const paragraphs = event.description?.split(/\n{2,}/).filter(Boolean) ?? [];

  return (
    <article className={`record-detail is-${event.status}`}>
      <header className="record-detail-hero">
        <nav className="container record-detail-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">{c.home}</Link>
            </li>
            <li>
              <Link href="/events">{r.parent}</Link>
            </li>
            <li>
              <Link href={list.href}>{list.label}</Link>
            </li>
            <li>
              <span aria-current="page">{event.title}</span>
            </li>
          </ol>
        </nav>

        <div className="container record-detail-head">
          <p className="record-detail-tags">
            <span className={`record-status is-${event.status === "past" ? "done" : event.status}`}>{statusLabel(event.status, event.startTimeSet)}</span>
            <span>
              <MonitorPlay size={15} aria-hidden="true" />
              {formatLabels[event.format]}
            </span>
          </p>

          <h1>{event.title}</h1>

          {event.summary && <p className="record-detail-summary">{event.summary}</p>}

          <ul className="record-detail-facts">
            <li>
              <CalendarDays size={17} aria-hidden="true" />
              <time dateTime={event.startsAt}>{when.date}</time>
            </li>
            {when.time && (
              <li>
                <Clock size={17} aria-hidden="true" />
                {when.time}
              </li>
            )}
            {event.format !== "ONLINE" && (
              <li>
                <MapPin size={17} aria-hidden="true" />
                {event.venue ?? "Venue to be announced"}
              </li>
            )}
          </ul>

          {!past && event.registrationUrl && (
            <a className="record-detail-register" href={event.registrationUrl} target="_blank" rel="noopener noreferrer">
              {r.register}
              <ArrowUpRight size={17} aria-hidden="true" />
              <span className="sr-only"> {c.opensNewTab}</span>
            </a>
          )}
        </div>
      </header>

      <div className="container record-detail-body">
        {(event.cover || paragraphs.length > 0) && (
          <div className={`record-detail-main${event.cover ? " has-cover" : ""}`}>
            {event.cover && (
              <div className="record-detail-cover">
                <Image
                  src={event.cover.path}
                  alt={event.cover.alt}
                  width={event.cover.width ?? 1200}
                  height={event.cover.height ?? 750}
                  sizes="(max-width: 860px) 100vw, 520px"
                  priority
                />
              </div>
            )}
            {paragraphs.length > 0 && (
              <div className="record-detail-text">
                <h2>{r.about}</h2>
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
          </div>
        )}

        {event.photos.length > 0 && (
          <section className="record-detail-section" aria-labelledby="event-photos">
            <h2 id="event-photos">{c.photos}</h2>
            <ul className="record-gallery">
              {event.photos.map((photo) => (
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

        {event.resources.length > 0 && (
          <section className="record-detail-section" aria-labelledby="record-resources">
            <h2 id="record-resources">{r.resources}</h2>
            <ul className="record-resources">
              {event.resources.map((r) => (
                <li key={r.href + r.label}>
                  {r.isFile ? (
                    <a href={r.href} download>
                      <Download size={18} aria-hidden="true" />
                      <span>{r.label}</span>
                      <small>{c.pdf}{r.size ? `, ${fileSize(r.size)}` : ""}</small>
                    </a>
                  ) : (
                    <a href={r.href} target="_blank" rel="noopener noreferrer">
                      <ExternalLink size={18} aria-hidden="true" />
                      <span>{r.label}</span>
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
