"use client";

import { useEffect, useRef } from "react";
import { CircleHelp, Lightbulb } from "lucide-react";
import { socialResearchStages } from "./socialResearchStages";
import SocialStageScene from "./SocialStageScenes";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { ResearchJourneyVisual } from "@/lib/content/research-visual-settings";
import Image from "next/image";

/*
 * Our Research Approach as one connected path, from "Social challenges" to
 * "Informed policy perspectives" (the section heading's own words).
 * Same behaviour as the Economic page's ResearchJourney, kept separate so
 * the two pages can change independently:
 * - Each stage sits on a centre line: its card on one side, its scene on the
 *   other, alternating; on phones and tablets the line runs down the left.
 * - The line fills as the visitor scrolls; each stage slides in and its dot
 *   lights up the first time it comes into view.
 * Everything is fully visible on first render, without JavaScript and with
 * "reduce motion"; hiding-before-reveal starts only once the effect runs
 * (.is-anim). Data: socialResearchStages.ts. Styles: .sj-* in social-story.css.
 */
export default function SocialResearchJourney({ text, visuals }: { text: PolicyResearchText["social"]["approach"]; visuals: ResearchJourneyVisual }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || visuals.motion === "still" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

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
    root.querySelectorAll(".sj-stage, .sj-end").forEach((el) => io.observe(el));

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
  }, [visuals.motion]);

  return (
    <div ref={rootRef} className="sj" data-journey-motion={visuals.motion} data-journey-palette={visuals.palette}>
      {visuals.showLine && <span className="sj-line" aria-hidden="true">
        <span ref={fillRef} className="sj-fill" />
      </span>}

      <p className="sj-end">
        <span className="sj-end-icon" aria-hidden="true">
          <CircleHelp size={22} />
        </span>
        {text.start}
      </p>

      <ol className="sj-stages">
        {visuals.order.filter((n) => !visuals.hidden.includes(n)).map((stageIndex, orderIndex) => {
          const data = socialResearchStages[stageIndex];
          const Icon = data.icon;
          const stage = { ...data, ...text.stages[stageIndex] };
          const number = String(orderIndex + 1).padStart(2, "0");
          const id = `social-stage-${number}`;
          return (
            <li key={stageIndex} id={id} className={`sj-stage${orderIndex % 2 ? " is-flip" : ""}`}>
              <span className="sj-dot" aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>

              <article className="sj-card" aria-labelledby={`${id}-title`}>
                <span className="sj-num">{text.stageLabel} {number}</span>
                <h3 id={`${id}-title`}>{stage.title}</h3>
                <p className="sj-lead">{stage.description}</p>
                <p>{stage.details}</p>
                <h4>{text.listTitle}</h4>
                <ul>
                  {stage.focus.map((item, k) => (
                    <li key={k}>{item}</li>
                  ))}
                </ul>
              </article>

              {visuals.showScenes && <div className="sj-art">{visuals.images[String(stageIndex)]?.image ? <Image src={visuals.images[String(stageIndex)].image!} alt="" aria-hidden="true" width={320} height={190} /> : <SocialStageScene index={stageIndex} />}</div>}
            </li>
          );
        })}
      </ol>

      <p className="sj-end is-finish">
        <span className="sj-end-icon" aria-hidden="true">
          <Lightbulb size={22} />
        </span>
        {text.finish}
      </p>
    </div>
  );
}
