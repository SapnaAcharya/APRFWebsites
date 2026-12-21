"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, BookOpen, ChevronLeft, ChevronRight, Download, Plus } from "lucide-react";

type Latest = {
  title: string;
  type: string;
  date: string | null;
  summary: string | null;
  cover: string | null;
  href: string | null;
  file: string | null;
  fileType: string | null;
};

/** The newest publications on the website, one at a time. */
export default function LatestPublication({ items }: { items: Latest[] }) {
  const [index, setIndex] = useState(0);
  const latest = items[index];
  const many = items.length > 1;
  const go = (to: number) => setIndex((to + items.length) % items.length);

  return (
    <section className="admin-panel-card" aria-labelledby="latest-title">
      <div className="admin-card-head">
        <h2 id="latest-title"><BookOpen size={20} aria-hidden="true" /> Latest Publications</h2>
        <Link href="/admin/publications" className="admin-link">View all <ArrowRight size={14} aria-hidden="true" /></Link>
      </div>
      {latest ? (
        <>
          <article className="admin-latest" aria-live="polite">
            <div className="admin-latest-cover">
              {latest.cover ? (
                // eslint-disable-next-line @next/next/no-img-element -- admin preview of an uploaded cover
                <img src={latest.cover} alt="" />
              ) : (
                <span aria-hidden="true"><BookOpen size={28} /><small>{latest.type}</small></span>
              )}
            </div>
            <div>
              <h3>{latest.href ? <a href={latest.href} target="_blank" rel="noopener noreferrer">{latest.title}<span className="sr-only"> (opens in a new tab)</span></a> : latest.title}</h3>
              <p className="admin-latest-meta">{[latest.type, latest.date].filter(Boolean).join(" · ")}</p>
              {latest.summary && <p className="admin-latest-summary">{latest.summary}</p>}
              {latest.file && (
                <a href={latest.file} className="admin-button is-secondary admin-button-link" target="_blank" rel="noopener noreferrer">
                  <Download size={16} aria-hidden="true" /> Download {latest.fileType}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              )}
            </div>
          </article>
          {many && (
            <div className="admin-carousel-nav">
              <button type="button" onClick={() => go(index - 1)} aria-label="Previous publication"><ChevronLeft size={16} aria-hidden="true" /></button>
              <span className="admin-carousel-dots">
                {items.map((item, i) => (
                  <button
                    key={item.title}
                    type="button"
                    className={i === index ? "is-current" : undefined}
                    aria-label={`Show publication ${i + 1} of ${items.length}`}
                    aria-current={i === index || undefined}
                    onClick={() => setIndex(i)}
                  />
                ))}
              </span>
              <button type="button" onClick={() => go(index + 1)} aria-label="Next publication"><ChevronRight size={16} aria-hidden="true" /></button>
            </div>
          )}
        </>
      ) : (
        <div className="admin-empty-state">
          <p>No publications on the website yet.</p>
          <Link href="/admin/publications/new" className="admin-button admin-button-link"><Plus size={16} aria-hidden="true" /> Add publication</Link>
        </div>
      )}
    </section>
  );
}
