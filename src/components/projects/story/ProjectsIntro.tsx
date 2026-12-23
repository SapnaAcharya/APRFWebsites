"use client";

import { useEffect, useRef, useState } from "react";
import { Target } from "lucide-react";
import ReadAlong from "@/components/motion/ReadAlong";
import { projectPages, type ProjectPageKey } from "./projectPages";
import { applyText } from "@/lib/content/page-text";
import type { ContentMap } from "@/lib/content/text";

/*
 * Projects page intro (Ongoing and Completed): same layout as
 * "Understanding Environmental Sustainability" on the policy research pages.
 * Three strands of the work, each drawn as a tile, merge into one goal and
 * light up in order as the visitor scrolls; the caption reads along.
 * Everything is fully lit on first render, without JavaScript and with
 * "reduce motion"; dimming starts only once the effect runs (.is-anim).
 * Content: projectPages.ts. Styles: .oi-* in src/app/projects/projects-story.css.
 */

/* 0 when the element's top is at 85% of the window, 1 at 35% */
const progress = (el: HTMLElement | null) => {
  if (!el) return 1;
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)));
};

/* `saved`: wording edits from Admin → Page wording → Projects (SiteContent "page.projects.*"). */
export default function ProjectsIntro({ page, saved }: { page: ProjectPageKey; saved: ContentMap }) {
  const { intro } = applyText(projectPages[page], saved, `page.projects.${page}`);
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState(false);
  const [lit, setLit] = useState(4); // 0-3 strands lit, 4 = goal lit too

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setLit(Math.floor(progress(ref.current) * 4.999));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnim(true);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const on = (b: boolean) => (b ? "is-lit" : undefined);

  return (
    <section className="oi section" id="project-overview">
      <div className="container">
        <div className="o-heading">
          <span className="section-label">{intro.label}</span>
          <h2 className="section-heading">
            {intro.heading[0]}
            <span className="green-text"> {intro.heading[1]}</span>
          </h2>
        </div>

        <figure className="oi-figure">
          <figcaption className="oi-step">{intro.step}</figcaption>
          <div className="oi-card">
            <div ref={ref} className={`oi-flow${anim ? " is-anim" : ""}`}>
              <ul className="oi-nodes">
                {intro.strands.map(({ icon: Icon, title, text }, i) => (
                  <li key={title} className={on(lit > i)}>
                    <span className="oi-tile" aria-hidden="true">
                      <Icon size={40} strokeWidth={1.5} />
                    </span>
                    <strong>{title}</strong>
                    <small>{text}</small>
                  </li>
                ))}
              </ul>
              <svg className="oi-merge" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
                {[50, 150, 250].map((x, i) => (
                  <path key={x} className={on(lit > i)} d={`M${x} 0 C ${x} 34, 150 26, 150 60`} vectorEffect="non-scaling-stroke" />
                ))}
              </svg>
              <p className={`oi-goal${lit > 3 ? " is-lit" : ""}`}>
                <Target size={20} aria-hidden="true" />
                <span>
                  <small>{intro.goal.small}</small>
                  {intro.goal.text}
                </span>
              </p>
            </div>
            <ReadAlong className="oi-caption" text={intro.caption} />
          </div>
        </figure>
      </div>
    </section>
  );
}
