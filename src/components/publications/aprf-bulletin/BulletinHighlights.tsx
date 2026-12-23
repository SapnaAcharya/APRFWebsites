"use client";

import { CalendarDays } from "lucide-react";
import { withGreen } from "@/lib/content/accent";
import { usePublications } from "@/components/publications/PublicationsContext";
import { formatPublicationDate } from "@/data/publications";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * Highlights: the key points of the newest bulletin that has some (Admin →
 * Publications → the bulletin's "Highlights" field, one point per line).
 * Until a published bulletin has highlights, the section keeps its
 * empty-state box, worded in Admin → Page wording → Publications → APRF
 * Bulletin.
 */
export default function BulletinHighlights({ text }: { text: PublicationsText["aprfBulletin"]["highlights"] }) {
  // newest first; the first one with highlights
  const issue = usePublications("aprf-bulletin").find((item) => item.highlights?.length);

  return (
    <section className="section aprf-bulletin-highlights">
      <div className="container">
        <div className="aprf-bulletin-section-heading">
          <div>
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{withGreen(text.heading)}</h2>

            <p className="section-description">{text.description}</p>
          </div>
        </div>

        {issue?.highlights ? (
          <div className="aprf-bulletin-highlights-list">
            <h3>{[issue.edition, issue.title].filter(Boolean).join(": ")}</h3>

            <ul>
              {issue.highlights.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>

            {issue.date && (
              <div className="aprf-bulletin-highlight-meta">
                <CalendarDays size={16} />
                <time dateTime={issue.date}>{formatPublicationDate(issue.date)}</time>
              </div>
            )}
          </div>
        ) : (
          <div className="aprf-bulletin-highlights-empty">
            <div className="abh-board" aria-hidden="true">
              {["economic", "social", "environmental"].map((tone) => (
                <span key={tone} className={`abh-card tone-${tone}`}>
                  <i />
                  <b />
                  <b />
                </span>
              ))}
            </div>

            <div>
              <h3>{text.emptyTitle}</h3>

              <p>{text.emptyText}</p>
            </div>

            <div className="aprf-bulletin-highlight-meta">
              <CalendarDays size={16} />
              <span>{text.metaLabel}</span>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
