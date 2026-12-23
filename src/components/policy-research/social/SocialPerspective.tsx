"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, Sprout } from "lucide-react";
import ReadAlong from "@/components/motion/ReadAlong";
import {
  AccessArt,
  OpportunityArt,
  ParticipateArt,
} from "./SocialIllustrations";
import { GenericStreetScene, HealthScene, SchoolScene, WaterScene } from "./SocialAreaScenes";
import { areaIcon, columnsFor, type PolicyArea } from "../areaRegistry";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { InfluenceIdOf, InfluenceItem } from "@/lib/influence-graphic";

/*
 * "Understanding Social Development" as graphics, in three steps that build
 * as the visitor scrolls (same pattern as the Economic page's research
 * perspective):
 *  1. Influence flow: the three things the intro sentence says social
 *     policies influence, merging into "Supporting inclusive development".
 *  2. One street: the research areas (Admin → Research areas) as windows
 *     (school, health post, water tap; a community hall for an area added
 *     in the admin) standing on one shared street, with people walking
 *     along it and dots linking the windows. Up to 4 windows share a row,
 *     more wrap 3 to a row.
 *  3. Link to the research areas section.
 * Wording comes only from the section's own paragraphs and APRF's official
 * area titles; the full paragraphs stay as captions.
 * Everything is fully lit on first render, without JavaScript and with
 * "reduce motion"; dimming starts only once the effect runs (.is-anim).
 * Styles: .sp-* in src/app/policy-research/social/social-story.css.
 */

/* Each influence item's drawing, by its stable id. Order, hiding, titles,
   descriptions and pictures come from Admin → Policy Research
   (src/lib/influence-graphic.ts); drawings and motion stay here. */
const INFLUENCE_ART: Record<InfluenceIdOf<"social">, () => React.JSX.Element> = {
  access: AccessArt,
  opportunity: OpportunityArt,
  participate: ParticipateArt,
};

/* The original areas' window scenes, by their place (PolicyArea.artIndex) */
const SCENES = [SchoolScene, HealthScene, WaterScene];

/* People walking along the shared street (decorative) */
const WALKERS = [
  { color: "#f2c14e", delay: "0s", time: "22s" },
  { color: "#119b50", delay: "-8s", time: "26s" },
  { color: "#8bd9a9", delay: "-15s", time: "19s" },
];

/* 0 when the element's top is at 85% of the window, 1 at 35% */
const progress = (el: HTMLElement | null) => {
  if (!el) return 1;
  const vh = window.innerHeight;
  return Math.min(
    1,
    Math.max(0, (vh * 0.85 - el.getBoundingClientRect().top) / (vh * 0.5)),
  );
};

export default function SocialPerspective({
  text,
  areas,
  items,
}: {
  text: PolicyResearchText["social"]["overview"];
  areas: PolicyArea[];
  /** step 1's shown items, in order */
  items: InfluenceItem<InfluenceIdOf<"social">>[];
}) {
  const n = areas.length;
  const cols = columnsFor(n);
  const count = items.length;
  const flowRef = useRef<HTMLDivElement>(null);
  const streetRef = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState(false);
  const [flowLit, setFlowLit] = useState(count + 1); // 0..count nodes lit, count + 1 = goal lit too
  const [streetLit, setStreetLit] = useState(n + 1); // 0-n windows lit, n + 1 = street lit too

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      // integer arithmetic: 3 items give 4.999, as before
      setFlowLit(Math.floor(progress(flowRef.current) * ((count * 1000 + 1999) / 1000)));
      setStreetLit(Math.floor(progress(streetRef.current) * (n + 1.999)));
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
  }, [n, count]);

  const lit = (on: boolean) => (on ? "is-lit" : undefined);

  return (
    <div className={`sp${anim ? " is-anim" : ""}`}>
      {/* 1. What social policies influence */}
      <figure className="sp-figure">
        <figcaption className="sp-step">
          <span aria-hidden="true">1</span> {text.step1}
        </figcaption>
        <div ref={flowRef} className="sp-card">
          <ul className="sp-nodes" style={count === 3 ? undefined : ({ "--sp-count": count } as CSSProperties)}>
            {items.map(({ id, title, description, image }, i) => {
              const Art = INFLUENCE_ART[id];
              return (
              <li key={id} className={lit(flowLit > i)}>
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- a Media library picture, served as uploaded
                  <img className="sp-illus sp-illus-image" src={image.src} alt="" loading="lazy" />
                ) : (
                  <Art />
                )}
                {title}
                {description ? <span className="sp-node-desc">{description}</span> : null}
              </li>
              );
            })}
          </ul>
          <svg
            className="sp-merge"
            viewBox="0 0 300 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {items.map((_, i) => (i + 0.5) * (300 / count)).map((x, i) => (
              <path
                key={i}
                className={lit(flowLit > i)}
                d={`M${x} 0 C ${x} 34, 150 26, 150 60`}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <span className="sp-merge-arrow" aria-hidden="true">
            <ArrowDown size={22} />
          </span>
          <p className={`sp-goal ${flowLit > count ? "is-lit" : ""}`}>
            <Sprout size={20} aria-hidden="true" />
            <span>
              <small>{text.goalLead}</small>{text.goal}
            </span>
          </p>
          <ReadAlong className="sp-caption" text={text.intro} />
        </div>
      </figure>

      {/* 2. The research areas as windows onto one street */}
      <figure className="sp-figure">
        <figcaption className="sp-step">
          <span aria-hidden="true">2</span> {text.step2}
        </figcaption>
        <div ref={streetRef} className="sp-card">
          <div className={`ss${streetLit > n ? " is-lit" : ""}`}>
            <ol className="ss-windows" style={{ "--cols": cols } as CSSProperties}>
              {areas.map(({ anchor, title: label, icon, artIndex }, i) => {
                const Icon = areaIcon(icon);
                const Scene = artIndex === null ? undefined : SCENES[artIndex];
                return (
                <li
                  key={anchor}
                  className={`ss-window${streetLit > i ? " is-lit" : ""}`}
                >
                  <a className="ss-go" href={`#${anchor}`}>
                    <p className="ss-title">
                      <span className="ss-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <span>
                        <small>{String(i + 1).padStart(2, "0")}</small>
                        {label}
                      </span>
                    </p>
                    {Scene ? <Scene /> : <GenericStreetScene icon={icon} />}
                  </a>
                  {i < n - 1 && (i + 1) % cols !== 0 && (
                    <span className="ss-link" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </li>
                );
              })}
            </ol>
            <div className="ss-street" aria-hidden="true">
              {WALKERS.map((w, i) => (
                <svg
                  key={i}
                  className="ss-walker"
                  viewBox="0 0 14 26"
                  style={{ "--d": w.delay, "--t": w.time } as CSSProperties}
                >
                  <circle cx="7" cy="5" r="4.5" fill="#123c2b" />
                  <rect
                    x="2"
                    y="10"
                    width="10"
                    height="11"
                    rx="4"
                    fill={w.color}
                  />
                  <path
                    d="M5 21 L4 25 M9 21 L10 25"
                    stroke="#123c2b"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                </svg>
              ))}
            </div>
          </div>
          <ReadAlong className="sp-caption" text={text.areasText} />
        </div>
      </figure>

      {/* 3. On to the research areas */}
      <a href="#social-research-areas" className="sp-step sp-step-link">
        <span aria-hidden="true">3</span> {text.step3}
      </a>
    </div>
  );
}
