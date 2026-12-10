"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import {
  ArrowDown,
  Cpu,
  Factory,
  Landmark,
  Milestone,
  Network,
  Ship,
  Users,
  type LucideIcon,
} from "lucide-react";
import ReadAlong from "@/components/motion/ReadAlong";
import { EmploymentArt, IndustriesArt, InnovationArt, ResourcesArt } from "./PerspectiveIllustrations";

/*
 * "Our Research Perspective" steps 1-3, built as you scroll.
 *  1. Influence flow (intro sentence): the four nodes and their lines light
 *     up one by one as the figure scrolls up, then "National progress".
 *  2. Forces hub (Bigger Picture paragraph): as the paragraph is read line by
 *     line (ReadAlong), each force it names lights up in the hub with its
 *     spoke; "interconnected" lights the ring, "wider economic environment"
 *     the centre. Lines run only from each force to the centre; no
 *     force-to-force links are drawn.
 *  3. Pointer to the five focus areas (shown in the next section).
 * On desktop the hub stays pinned while the Bigger Picture text scrolls
 * past it in steps.
 * A progress line on the left (wide screens) links the three steps.
 *
 * Everything is fully lit on first render, without JavaScript and with
 * "reduce motion"; dimming starts only once the effect runs (.is-anim).
 * Styles: .pv-* in src/app/policy-research/economic/economic-story.css.
 */

const INTRO =
  "Economic policies influence how resources are managed, industries grow, employment opportunities develop and innovation contributes to national progress. Understanding these connections is important for informed economic decision-making and sustainable development.";
const BIG_1 =
  "Economic development is shaped by interconnected policy decisions. Public finance, industrial development, trade, labour markets, technological change and relationships between levels of government all contribute to the wider economic environment.";
const BIG_2 =
  "APRF's economic policy research domain is organised around these areas to provide a structured perspective on the policies and institutions influencing economic development.";

const INFLUENCES: { label: string; Art: () => React.JSX.Element }[] = [
  { label: "How resources are managed", Art: ResourcesArt },
  { label: "How industries grow", Art: IndustriesArt },
  { label: "How employment opportunities develop", Art: EmploymentArt },
  { label: "How innovation contributes", Art: InnovationArt },
];

/* The six forces sit evenly on the ring, every 60 degrees from the top;
   x/y are percent of the hub box, so icons land exactly on the ring. */
const RING = { rx: 34, ry: 36 };
const FORCE_LIST: { label: string; phrase: string; icon: LucideIcon }[] = [
  { label: "Public finance", phrase: "Public finance", icon: Landmark },
  { label: "Industrial development", phrase: "industrial development", icon: Factory },
  { label: "Trade", phrase: "trade", icon: Ship },
  { label: "Labour markets", phrase: "labour markets", icon: Users },
  { label: "Technological change", phrase: "technological change", icon: Cpu },
  { label: "Relationships between levels of government", phrase: "relationships between levels of government", icon: Network },
];
const round1 = (n: number) => Math.round(n * 10) / 10;
const FORCES = FORCE_LIST.map((f, i) => {
  const a = ((i * 60 - 90) * Math.PI) / 180;
  return { ...f, x: round1(50 + RING.rx * Math.cos(a)), y: round1(50 + RING.ry * Math.sin(a)) };
});

/* Number of words in `text` up to and including the end of `phrase`. */
const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");
function wordsThrough(text: string, phrase: string) {
  const keys = text.split(/\s+/).filter(Boolean).map(norm);
  const p = phrase.split(/\s+/).map(norm);
  for (let i = 0; i + p.length <= keys.length; i++) {
    if (p.every((w, j) => keys[i + j] === w)) return i + p.length;
  }
  return 0;
}
const FORCE_AT = FORCES.map((f) => wordsThrough(BIG_1, f.phrase));
const RING_AT = wordsThrough(BIG_1, "interconnected");
const CENTRE_AT = wordsThrough(BIG_1, "wider economic environment");

export default function PerspectiveStory() {
  const storyRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLSpanElement>(null);
  const [anim, setAnim] = useState(false);
  const [flowLit, setFlowLit] = useState(5); // 0-4 nodes lit, 5 = goal lit too
  const [readWords, setReadWords] = useState(Infinity);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const flow = flowRef.current?.getBoundingClientRect();
      if (flow) {
        // 0 when the figure top is at 85% of the window, 1 at 35%
        const p = Math.min(1, Math.max(0, (vh * 0.85 - flow.top) / (vh * 0.5)));
        setFlowLit(Math.floor(p * 5.999));
      }
      const story = storyRef.current?.getBoundingClientRect();
      if (story && spineRef.current) {
        const p = Math.min(1, Math.max(0, (vh * 0.5 - story.top) / story.height));
        spineRef.current.style.transform = `scaleY(${p})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    // Start dimmed-and-building only now that the effect runs
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAnim(true);
    setReadWords(0);
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  const lit = (on: boolean) => (on ? " is-lit" : "");

  return (
    <div ref={storyRef} className={`pv-story${anim ? " is-anim" : ""}`}>
      <span className="pv-spine" aria-hidden="true">
        <span ref={spineRef} className="pv-spine-fill" />
      </span>

      {/* 1. What economic policies influence */}
      <figure id="pv-influence" className="pv-flow-figure">
        <figcaption className="pv-step">
          <span aria-hidden="true">1</span> Economic policies influence
        </figcaption>
        <div ref={flowRef} className="pv-influence">
        <ul className="pv-nodes">
          {INFLUENCES.map(({ label, Art }, i) => (
            <li key={label} className={lit(flowLit > i).trim() || undefined}>
              <Art />
              {label}
            </li>
          ))}
        </ul>
        <svg className="pv-merge" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true">
          {[50, 150, 250, 350].map((x, i) => (
            <path
              key={x}
              className={lit(flowLit > i).trim() || undefined}
              d={`M${x} 0 C ${x} 36, 200 28, 200 64`}
              vectorEffect="non-scaling-stroke"
            />
          ))}
        </svg>
        <span className="pv-merge-arrow" aria-hidden="true">
          <ArrowDown size={22} />
        </span>
        <p className={`pv-goal${lit(flowLit > 4)}`}>
          <Milestone size={20} aria-hidden="true" />
          <span><small>contributing to</small>National progress</span>
        </p>
        <ReadAlong className="pv-caption" text={INTRO} />
        </div>
      </figure>

      {/* 2. The bigger picture */}
      <div className="pv-big">
        <figure id="pv-forces" className="pv-hub-figure">
          <figcaption className="pv-step">
            <span aria-hidden="true">2</span> Interconnected policy decisions
          </figcaption>
          <div className="pv-hub">
            <svg className="pv-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <ellipse
                cx="50" cy="50" rx={RING.rx} ry={RING.ry}
                className={`pv-ring${lit(readWords >= RING_AT)}`}
                vectorEffect="non-scaling-stroke"
              />
              {FORCES.map(({ label, x, y }, i) => (
                <line
                  key={label}
                  className={lit(readWords >= FORCE_AT[i]).trim() || undefined}
                  x1={x} y1={y} x2="50" y2="50"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <p className={`pv-center${lit(readWords >= CENTRE_AT)}`}>
              <small>all contribute to</small>
              The wider economic environment
            </p>
            <ul className="pv-forces">
              {FORCES.map(({ label, icon: Icon, x, y }, i) => (
                <li
                  key={label}
                  className={lit(readWords >= FORCE_AT[i]).trim() || undefined}
                  style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
                >
                  <span className="pv-force-icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                  <span className="pv-force-label">{label}</span>
                </li>
              ))}
            </ul>
          </div>
        </figure>

        {/* Desktop: each block takes a screen-height step while the hub stays pinned */}
        <div className="pv-text">
          <div className="pv-text-step">
            <span className="economic-overview-eyebrow">THE BIGGER PICTURE</span>
            <h3>Connecting economic policy with Nepal&apos;s development priorities.</h3>
          </div>
          <div className="pv-text-step">
            <ReadAlong
              text={BIG_1}
              onProgress={setReadWords}
            />
          </div>
          <div className="pv-text-step">
            <ReadAlong text={BIG_2} />
          </div>
        </div>
      </div>

      {/* 3. Pointer to the next section, where the five areas are shown */}
      <a href="#economic-research-areas" className="pv-step pv-step-link">
        <span aria-hidden="true">3</span> Organised into five focus areas
      </a>
    </div>
  );
}
