"use client";

import { useEffect, useRef } from "react";
import { ArrowDown, CircleHelp, Lightbulb } from "lucide-react";
import { researchStages } from "./researchStages";
import ResearchStageScene from "./ResearchStageScenes";

/*
 * Research in Action as one connected path, from "Economic questions" to
 * "Policy insights" (the section heading's own words).
 * - Each stage sits on a centre line: its card on one side, its scene on the
 *   other, alternating; on phones the line runs down the left.
 * - Each stage's expected contribution is a chip on the line, leading on to
 *   the next stage.
 * - The line fills as the visitor scrolls; each stage slides in and its dot
 *   lights up the first time it comes into view.
 * Everything is fully visible on first render, without JavaScript and with
 * "reduce motion"; hiding-before-reveal starts only once the effect runs
 * (.is-anim). Data: researchStages.ts. Styles: .rj-* in economic-story.css.
 */
export default function ResearchJourney() {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const r = root.getBoundingClientRect();
      const p = Math.min(1, Math.max(0, (window.innerHeight * 0.6 - r.top) / r.height));
      if (fillRef.current) fillRef.current.style.transform = `scaleY(${p})`;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    root.classList.add("is-anim");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in");
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: "0px 0px -20% 0px", threshold: 0.15 },
    );
    root.querySelectorAll(".rj-stage, .rj-end").forEach((el) => io.observe(el));

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      io.disconnect();
      root.classList.remove("is-anim");
    };
  }, []);

  return (
    <div ref={rootRef} className="rj">
      <span className="rj-line" aria-hidden="true">
        <span ref={fillRef} className="rj-fill" />
      </span>

      <p className="rj-end">
        <span className="rj-end-icon" aria-hidden="true"><CircleHelp size={22} /></span>
        Economic questions
      </p>

      <ol className="rj-stages">
        {researchStages.map((stage, i) => {
          const Icon = stage.icon;
          return (
            <li
              key={stage.number}
              id={`economic-stage-${stage.number}`}
              className={`rj-stage ${i % 2 ? "is-flip" : ""}`}
            >
              <span className="rj-dot" aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>

              <article className="rj-card" aria-labelledby={`economic-stage-${stage.number}-title`}>
                <span className="rj-num">
                  Research stage {stage.number}
                  <small>{stage.subtitle}</small>
                </span>
                <h3 id={`economic-stage-${stage.number}-title`}>{stage.title}</h3>
                <p>{stage.description}</p>
                <h4>Key considerations</h4>
                <ul>
                  {stage.activities.map((activity) => (
                    <li key={activity}>{activity}</li>
                  ))}
                </ul>
              </article>

              <div className="rj-art">
                <ResearchStageScene index={i} />
              </div>

              <p className="rj-handoff">
                <ArrowDown size={16} aria-hidden="true" />
                <span>
                  <small>Expected contribution</small>
                  {stage.outcome}
                </span>
              </p>
            </li>
          );
        })}
      </ol>

      <p className="rj-end is-finish">
        <span className="rj-end-icon" aria-hidden="true"><Lightbulb size={22} /></span>
        Policy insights
      </p>
    </div>
  );
}
