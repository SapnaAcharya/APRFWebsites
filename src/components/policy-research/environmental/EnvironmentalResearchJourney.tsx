"use client";

import { useEffect, useRef } from "react";
import { CircleHelp, Lightbulb } from "lucide-react";
import { environmentalResearchStages } from "./environmentalResearchStages";
import EnvironmentalStageScene from "./EnvironmentalStageScenes";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { ResearchJourneyVisual } from "@/lib/content/research-visual-settings";
import Image from "next/image";

/*
 * Our Research Journey as one connected path, from "Environmental
 * challenges" to "Informed policy perspectives" (the section heading's own
 * words). Same behaviour as the Economic and Social research journeys, kept
 * separate so each page can change independently:
 * - Each stage sits on a centre line: its card on one side, its scene on the
 *   other, alternating; on phones and tablets the line runs down the left.
 * - The line fills as the visitor scrolls; each stage slides in and its dot
 *   lights up the first time it comes into view.
 * Everything is fully visible on first render, without JavaScript and with
 * "reduce motion"; hiding-before-reveal starts only once the effect runs
 * (.is-anim). Data: environmentalResearchStages.ts.
 * Styles: .ej-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalResearchJourney({ text, visuals }: { text: PolicyResearchText["environmental"]["approach"]; visuals: ResearchJourneyVisual }) {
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
    root.querySelectorAll(".ej-stage, .ej-end").forEach((el) => io.observe(el));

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
    <div ref={rootRef} className="ej" data-journey-motion={visuals.motion} data-journey-palette={visuals.palette}>
      {visuals.showLine && <span className="ej-line" aria-hidden="true">
        <span ref={fillRef} className="ej-fill" />
      </span>}

      <p className="ej-end">
        <span className="ej-end-icon" aria-hidden="true">
          <CircleHelp size={22} />
        </span>
        {text.start}
      </p>

      <ol className="ej-stages">
        {visuals.order.filter((n) => !visuals.hidden.includes(n)).map((stageIndex, orderIndex) => {
          const data = environmentalResearchStages[stageIndex];
          const Icon = data.icon;
          const stage = { ...data, ...text.stages[stageIndex] };
          const number = String(orderIndex + 1).padStart(2, "0");
          const id = `environmental-stage-${number}`;
          return (
            <li key={stageIndex} id={id} className={`ej-stage${orderIndex % 2 ? " is-flip" : ""}`}>
              <span className="ej-dot" aria-hidden="true">
                <Icon size={22} strokeWidth={1.8} />
              </span>

              <article className="ej-card" aria-labelledby={`${id}-title`}>
                <span className="ej-num">
                  {text.stageLabel} {number}
                  <small>{stage.subtitle}</small>
                </span>
                <h3 id={`${id}-title`}>{stage.title}</h3>
                <p>{stage.description}</p>
                <h4>{text.listTitle}</h4>
                <ul>
                  {stage.activities.map((activity, k) => (
                    <li key={k}>{activity}</li>
                  ))}
                </ul>
              </article>

              {visuals.showScenes && <div className="ej-art">{visuals.images[String(stageIndex)]?.image ? <Image src={visuals.images[String(stageIndex)].image!} alt="" aria-hidden="true" width={320} height={190} /> : <EnvironmentalStageScene index={stageIndex} />}</div>}
            </li>
          );
        })}
      </ol>

      <p className="ej-end is-finish">
        <span className="ej-end-icon" aria-hidden="true">
          <Lightbulb size={22} />
        </span>
        {text.finish}
      </p>
    </div>
  );
}
