"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { CleanScene, ClimateScene, GenericValleyScene, GreenEconomyScene } from "./EnvironmentalValleyScenes";
import { areaIcon, columnsFor, type PolicyArea } from "../areaRegistry";

/*
 * "Understanding Environmental Sustainability" as one valley: the research
 * areas (Admin → Research areas) as windows standing on one riverbank, with
 * a river flowing through all of them and dots linking them. Up to 4
 * windows share a row, more wrap 3 to a row; an area added in the admin
 * gets a generic window with its icon.
 * - The windows light up in the official order as the visitor scrolls,
 *   then the river comes alive.
 * - Each window links to its own area in the research areas section below.
 * Everything is fully lit on first render, without JavaScript and with
 * "reduce motion"; dimming starts only once the effect runs (.is-anim).
 * Styles: .ev-* in src/app/policy-research/environmental/environmental-story.css.
 */

/* The original areas' window scenes, by their place (PolicyArea.artIndex) */
const SCENES = [ClimateScene, GreenEconomyScene, CleanScene];

/* Leaves drifting down the river (decorative) */
const DRIFT = [
  { delay: "0s", time: "18s" },
  { delay: "-7s", time: "22s" },
  { delay: "-13s", time: "16s" },
];

/* 0 when the element's top is at 85% of the window, 1 at 35% */
const progress = (el: HTMLElement | null) => {
  if (!el) return 1;
  const vh = window.innerHeight;
  return Math.min(1, Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)));
};

export default function EnvironmentalValley({ areas }: { areas: PolicyArea[] }) {
  const n = areas.length;
  const cols = columnsFor(n);
  const ref = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState(false);
  const [lit, setLit] = useState(n + 1); // 0-n windows lit, n + 1 = river lit too

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setLit(Math.floor(progress(ref.current) * (n + 1.999)));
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
  }, [n]);

  return (
    <div ref={ref} className={`ev${anim ? " is-anim" : ""}${lit > n ? " is-lit" : ""}`}>
      <ol className="ev-windows" style={{ "--cols": cols } as CSSProperties}>
        {areas.map(({ anchor, title, icon, artIndex }, i) => {
          const Icon = areaIcon(icon);
          const Scene = artIndex === null ? undefined : SCENES[artIndex];
          return (
          <li key={anchor} className={`ev-window${lit > i ? " is-lit" : ""}`}>
            <a className="ev-go" href={`#${anchor}`}>
              <p className="ev-title">
                <span className="ev-icon" aria-hidden="true">
                  <Icon size={18} strokeWidth={2} />
                </span>
                <span>
                  <small>{String(i + 1).padStart(2, "0")}</small>
                  {title}
                </span>
              </p>
              {Scene ? <Scene /> : <GenericValleyScene icon={icon} />}
            </a>
            {i < n - 1 && (i + 1) % cols !== 0 && (
              <span className="ev-link" aria-hidden="true">
                <i />
                <i />
                <i />
              </span>
            )}
          </li>
          );
        })}
      </ol>
      <div className="ev-river" aria-hidden="true">
        {DRIFT.map((d, i) => (
          <svg
            key={i}
            className="ev-drift"
            viewBox="0 0 20 12"
            style={{ "--d": d.delay, "--t": d.time } as CSSProperties}
          >
            <path d="M2 6 C 6 0 14 0 18 6 C 14 12 6 12 2 6 Z" fill="#119b50" />
            <path d="M3 6 H16" stroke="#8bd9a9" strokeWidth="1.2" />
          </svg>
        ))}
      </div>
    </div>
  );
}
