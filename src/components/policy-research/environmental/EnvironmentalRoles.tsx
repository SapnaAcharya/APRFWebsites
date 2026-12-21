"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, Sprout } from "lucide-react";
import { ChallengesArt, ResourcesArt, SustainArt } from "./EnvironmentalRoleArt";
import type { InfluenceIdOf, InfluenceItem } from "@/lib/influence-graphic";

/*
 * Step 1 of "Understanding Environmental Sustainability": the three roles
 * the section's first paragraph names for environmental policy, each drawn,
 * merging into the section heading's own goal, "a sustainable future".
 * Same pattern as the Social page's step 1 (SocialPerspective).
 * The drawings light up in order as the visitor scrolls, then the goal.
 * Everything is fully lit on first render, without JavaScript and with
 * "reduce motion"; dimming starts only once the effect runs (.is-anim).
 * Styles: .es-* in src/app/policy-research/environmental/environmental-story.css.
 */

/* Each role's drawing, by its stable id. Order, hiding, titles,
   descriptions and pictures come from Admin → Policy Research
   (src/lib/influence-graphic.ts); drawings and motion stay here. */
const ROLE_ART: Record<InfluenceIdOf<"environmental">, () => React.JSX.Element> = {
  challenges: ChallengesArt,
  resources: ResourcesArt,
  sustainability: SustainArt,
};

/* 0 when the element's top is at 85% of the window, 1 at 35% */
const progress = (el: HTMLElement | null) => {
  if (!el) return 1;
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)));
};

export default function EnvironmentalRoles({
  items,
  goalLead,
  goal,
}: {
  /** the shown roles, in order */
  items: InfluenceItem<InfluenceIdOf<"environmental">>[];
  goalLead: string;
  goal: string;
}) {
  const count = items.length;
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState(false);
  const [lit, setLit] = useState(count + 1); // 0..count roles lit, count + 1 = goal lit too

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // integer arithmetic: 3 roles give 4.999, as before
      setLit(Math.floor(progress(ref.current) * ((count * 1000 + 1999) / 1000)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Start dimmed-and-building only now that the effect runs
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
  }, [count]);

  const on = (b: boolean) => (b ? "is-lit" : undefined);

  return (
    <div ref={ref} className={`es-flow${anim ? " is-anim" : ""}`}>
      <ul className="es-nodes" style={count === 3 ? undefined : ({ "--es-count": count } as CSSProperties)}>
        {items.map(({ id, title, description, image }, i) => {
          const Art = ROLE_ART[id];
          return (
          <li key={id} className={on(lit > i)}>
            {image ? (
              // eslint-disable-next-line @next/next/no-img-element -- a Media library picture, served as uploaded
              <img className="es-illus es-illus-image" src={image.src} alt="" loading="lazy" />
            ) : (
              <Art />
            )}
            {title}
            {description ? <span className="es-node-desc">{description}</span> : null}
          </li>
          );
        })}
      </ul>
      <svg className="es-merge" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
        {items.map((_, i) => (i + 0.5) * (300 / count)).map((x, i) => (
          <path
            key={i}
            className={on(lit > i)}
            d={`M${x} 0 C ${x} 34, 150 26, 150 60`}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className="es-merge-arrow" aria-hidden="true">
        <ArrowDown size={22} />
      </span>
      <p className={`es-goal${lit > count ? " is-lit" : ""}`}>
        <Sprout size={20} aria-hidden="true" />
        <span>
          <small>{goalLead}</small>{goal}
        </span>
      </p>
    </div>
  );
}
