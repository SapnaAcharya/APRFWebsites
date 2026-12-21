"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { BadgeCheck, FileCheck } from "lucide-react";
import { projectPages, type ProjectPageKey } from "./projectPages";
import { applyText } from "@/lib/content/page-text";
import type { ContentMap } from "@/lib/content/text";

/*
 * The project workflow (Ongoing and Completed): the five stages every
 * project moves through, what happens at each, and under it what visitors
 * can follow (Ongoing) or what the stage produced (Completed). Ends with
 * "Then listed as completed" or "Completed and documented".
 * - Desktop: the stages run across on one line; when the section comes into
 *   view the line fills from left to right and each stage lights up in turn.
 * - Phones and tablets: the same path runs down the left.
 * Everything is fully shown on first render, without JavaScript and with
 * "reduce motion" (.is-anim is added only once the effect runs).
 * Content: projectPages.ts (illustrative, awaiting APRF approval).
 * Styles: .owf-* in src/app/projects/projects-story.css.
 */
/* `saved`: wording edits from Admin → Page wording → Projects (SiteContent "page.projects.*"). */
export default function ProjectWorkflow({ page, saved }: { page: ProjectPageKey; saved: ContentMap }) {
  const workflow = applyText(projectPages[page], saved, `page.projects.${page}`).workflow;
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    el.classList.add("is-anim");
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          el.classList.add("is-in");
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      el.classList.remove("is-anim", "is-in");
    };
  }, []);

  const n = workflow.stages.length;

  return (
    <section className="owf" aria-labelledby={`${page}-workflow-title`}>
      <div className="container">
        <header className="o-heading owf-heading">
          <span className="section-label">{workflow.label}</span>
          <h2 id={`${page}-workflow-title`} className="section-heading">
            {workflow.heading[0]} <span className="green-text">{workflow.heading[1]}</span>
          </h2>
          <p>{workflow.text}</p>
        </header>

        <div ref={ref} className="owf-path" style={{ ["--n" as string]: n }}>
          <span className="owf-line" aria-hidden="true"><span className="owf-fill" /></span>

          <ol className="owf-stages">
            {workflow.stages.map(({ title, text, produces, icon: Icon }, i) => (
              <li key={title} className="owf-stage" style={{ ["--i" as string]: i }}>
                <span className="owf-dot" aria-hidden="true">
                  <Icon size={24} strokeWidth={1.7} />
                </span>
                <article className="owf-card">
                  <span className="owf-num">Stage {String(i + 1).padStart(2, "0")}</span>
                  <h3>{title}</h3>
                  <p>{text}</p>
                  <div className="owf-produces">
                    <small>{workflow.footLabel}</small>
                    <span>
                      <FileCheck size={15} aria-hidden="true" />
                      {produces}
                    </span>
                  </div>
                </article>
              </li>
            ))}
          </ol>

          <div className="owf-finish" style={{ ["--i" as string]: n }}>
            <span className="owf-finish-badge">
              <BadgeCheck size={22} aria-hidden="true" />
              {workflow.finish.title}
            </span>
            <p>
              {workflow.finish.text}
              {workflow.finish.link && (
                <>
                  {" "}
                  <Link href={workflow.finish.link.href}>{workflow.finish.link.label}</Link>.
                </>
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
