"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  BookOpen,
  Droplets,
  HeartPulse,
  Sprout,
  type LucideIcon,
} from "lucide-react";
import ReadAlong from "@/components/motion/ReadAlong";
import {
  AccessArt,
  OpportunityArt,
  ParticipateArt,
} from "./SocialIllustrations";
import { HealthScene, SchoolScene, WaterScene } from "./SocialAreaScenes";
import { socialAreaAnchor } from "./socialAreas";

/*
 * "Understanding Social Development" as graphics, in three steps that build
 * as the visitor scrolls (same pattern as the Economic page's research
 * perspective):
 *  1. Influence flow: the three things the intro sentence says social
 *     policies influence, merging into "Supporting inclusive development".
 *  2. One street: the three official research areas as windows (school,
 *     health post, water tap) standing on one shared street, with people
 *     walking along it and dots linking the windows.
 *  3. Link to the research areas section.
 * Wording comes only from the section's own paragraphs and APRF's official
 * area titles; the full paragraphs stay as captions.
 * Everything is fully lit on first render, without JavaScript and with
 * "reduce motion"; dimming starts only once the effect runs (.is-anim).
 * Styles: .sp-* in src/app/policy-research/social/social-story.css.
 */

const INTRO =
  "Social policies influence how people access essential services, develop opportunities, and participate in society. Understanding these policies is important for addressing social challenges and supporting inclusive development.";
const AREAS_TEXT =
  "Through its social policy research domain, APRF focuses on three interconnected areas: education, healthcare, and water and sanitation.";

const INFLUENCES = [
  { label: "How people access essential services", Art: AccessArt },
  { label: "How people develop opportunities", Art: OpportunityArt },
  { label: "How people participate in society", Art: ParticipateArt },
];

/* Official area titles, in the official order, each with its window scene */
/* Each window links to that area in the research areas section */
const AREAS: {
  id: string;
  label: string;
  icon: LucideIcon;
  Scene: () => React.JSX.Element;
}[] = [
  {
    id: "education",
    label: "Education Policy",
    icon: BookOpen,
    Scene: SchoolScene,
  },
  {
    id: "healthcare",
    label: "Healthcare Policy",
    icon: HeartPulse,
    Scene: HealthScene,
  },
  {
    id: "water-sanitation",
    label: "Water and Sanitation Policy",
    icon: Droplets,
    Scene: WaterScene,
  },
];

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

export default function SocialPerspective() {
  const flowRef = useRef<HTMLDivElement>(null);
  const streetRef = useRef<HTMLDivElement>(null);
  const [anim, setAnim] = useState(false);
  const [flowLit, setFlowLit] = useState(4); // 0-3 nodes lit, 4 = goal lit too
  const [streetLit, setStreetLit] = useState(4); // 0-3 windows lit, 4 = street lit too

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      setFlowLit(Math.floor(progress(flowRef.current) * 4.999));
      setStreetLit(Math.floor(progress(streetRef.current) * 4.999));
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

  const lit = (on: boolean) => (on ? "is-lit" : undefined);

  return (
    <div className={`sp${anim ? " is-anim" : ""}`}>
      {/* 1. What social policies influence */}
      <figure className="sp-figure">
        <figcaption className="sp-step">
          <span aria-hidden="true">1</span> Social policies influence
        </figcaption>
        <div ref={flowRef} className="sp-card">
          <ul className="sp-nodes">
            {INFLUENCES.map(({ label, Art }, i) => (
              <li key={label} className={lit(flowLit > i)}>
                <Art />
                {label}
              </li>
            ))}
          </ul>
          <svg
            className="sp-merge"
            viewBox="0 0 300 60"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            {[50, 150, 250].map((x, i) => (
              <path
                key={x}
                className={lit(flowLit > i)}
                d={`M${x} 0 C ${x} 34, 150 26, 150 60`}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
          <span className="sp-merge-arrow" aria-hidden="true">
            <ArrowDown size={22} />
          </span>
          <p className={`sp-goal ${flowLit > 3 ? "is-lit" : ""}`}>
            <Sprout size={20} aria-hidden="true" />
            <span>
              <small>supporting</small>Inclusive development
            </span>
          </p>
          <ReadAlong className="sp-caption" text={INTRO} />
        </div>
      </figure>

      {/* 2. The three research areas as windows onto one street */}
      <figure className="sp-figure">
        <figcaption className="sp-step">
          <span aria-hidden="true">2</span> Three interconnected areas
        </figcaption>
        <div ref={streetRef} className="sp-card">
          <div className={`ss${streetLit > 3 ? " is-lit" : ""}`}>
            <ol className="ss-windows">
              {AREAS.map(({ id, label, icon: Icon, Scene }, i) => (
                <li
                  key={label}
                  className={`ss-window${streetLit > i ? " is-lit" : ""}`}
                >
                  <a className="ss-go" href={`#${socialAreaAnchor(id)}`}>
                    <p className="ss-title">
                      <span className="ss-icon" aria-hidden="true">
                        <Icon size={18} strokeWidth={2} />
                      </span>
                      <span>
                        <small>0{i + 1}</small>
                        {label}
                      </span>
                    </p>
                    <Scene />
                  </a>
                  {i < AREAS.length - 1 && (
                    <span className="ss-link" aria-hidden="true">
                      <i />
                      <i />
                      <i />
                    </span>
                  )}
                </li>
              ))}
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
          <ReadAlong className="sp-caption" text={AREAS_TEXT} />
        </div>
      </figure>

      {/* 3. On to the research areas */}
      <a href="#social-research-areas" className="sp-step sp-step-link">
        <span aria-hidden="true">3</span> Explore Research Areas
      </a>
    </div>
  );
}
