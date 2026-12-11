"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowDown, Sprout } from "lucide-react";
import { ChallengesArt, ResourcesArt, SustainArt } from "./EnvironmentalRoleArt";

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

/* Wording from the section's first paragraph */
const ROLES = [
  { label: "Addressing environmental challenges", Art: ChallengesArt },
  { label: "Managing natural resources", Art: ResourcesArt },
  { label: "Supporting sustainable development", Art: SustainArt },
];

/* 0 when the element's top is at 85% of the window, 1 at 35% */
const progress = (el: HTMLElement | null) => {
  if (!el) return 1;
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)));
};

export default function EnvironmentalRoles() {
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState(false);
  const [lit, setLit] = useState(4); // 0-3 roles lit, 4 = goal lit too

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
  }, []);

  const on = (b: boolean) => (b ? "is-lit" : undefined);

  return (
    <div ref={ref} className={`es-flow${anim ? " is-anim" : ""}`}>
      <ul className="es-nodes">
        {ROLES.map(({ label, Art }, i) => (
          <li key={label} className={on(lit > i)}>
            <Art />
            {label}
          </li>
        ))}
      </ul>
      <svg className="es-merge" viewBox="0 0 300 60" preserveAspectRatio="none" aria-hidden="true">
        {[50, 150, 250].map((x, i) => (
          <path
            key={x}
            className={on(lit > i)}
            d={`M${x} 0 C ${x} 34, 150 26, 150 60`}
            vectorEffect="non-scaling-stroke"
          />
        ))}
      </svg>
      <span className="es-merge-arrow" aria-hidden="true">
        <ArrowDown size={22} />
      </span>
      <p className={`es-goal${lit > 3 ? " is-lit" : ""}`}>
        <Sprout size={20} aria-hidden="true" />
        <span>
          <small>shaping</small>A sustainable future
        </span>
      </p>
    </div>
  );
}
