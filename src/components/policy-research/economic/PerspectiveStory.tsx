"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { ArrowDown, Milestone } from "lucide-react";
import { FORCE_ICON } from "./forceIcons";
import ReadAlong from "@/components/motion/ReadAlong";
import { EmploymentArt, IndustriesArt, InnovationArt, ResourcesArt } from "./PerspectiveIllustrations";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import type { InfluenceIdOf, InfluenceItem } from "@/lib/influence-graphic";
import type { ForceId, ForceItem } from "@/lib/forces-graphic";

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

/* Step 1 items: the drawing of each, by its stable id. The titles, order,
   shown items, descriptions and replacement pictures come from `items`
   (src/lib/influence-graphic.ts); drawings and motion stay here. */
const ART: Record<InfluenceIdOf<"economic">, () => React.JSX.Element> = {
  resources: ResourcesArt,
  industries: IndustriesArt,
  employment: EmploymentArt,
  innovation: InnovationArt,
};

/* Step 2 nodes: titles, order, shown nodes, descriptions and icons come from
   `forces` (src/lib/forces-graphic.ts); positions, lines and motion stay here.
   The nodes sit evenly on the ring from the top (every 60 degrees with six,
   exactly where they always were); x/y are percent of the hub box, so icons
   land exactly on the ring. */
const RING = { rx: 34, ry: 36 };
const round1 = (n: number) => Math.round(n * 10) / 10;
/* The words in the Bigger Picture paragraph that light each node: its title,
   or failing that the original phrase for that node. */
const DEFAULT_PHRASE: Record<ForceId, string> = {
  finance: "Public finance",
  industry: "industrial development",
  trade: "trade",
  labour: "labour markets",
  technology: "technological change",
  government: "relationships between levels of government",
};
function placeForces(forces: ForceItem[]) {
  const step = 360 / forces.length;
  return forces.map((f, i) => {
    const a = ((i * step - 90) * Math.PI) / 180;
    return { ...f, x: round1(50 + RING.rx * Math.cos(a)), y: round1(50 + RING.ry * Math.sin(a)) };
  });
}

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
/*
 * The hub lights each force when the paragraph has been read up to its
 * phrase. If an admin rewords the paragraph and a phrase is gone, that part
 * simply lights at once (wordsThrough returns 0).
 */
export default function PerspectiveStory({
  text,
  items,
  forces,
}: {
  text: PolicyResearchText["economic"]["overview"];
  items: InfluenceItem<InfluenceIdOf<"economic">>[];
  forces: ForceItem[];
}) {
  const count = items.length;
  const BIG_1 = text.bigText1;
  const FORCES = placeForces(forces);
  const FORCE_AT = FORCES.map((f) => wordsThrough(BIG_1, f.title) || wordsThrough(BIG_1, DEFAULT_PHRASE[f.id]));
  const RING_AT = wordsThrough(BIG_1, "interconnected");
  const CENTRE_AT = wordsThrough(BIG_1, "wider economic environment");

  const storyRef = useRef<HTMLDivElement>(null);
  const flowRef = useRef<HTMLDivElement>(null);
  const spineRef = useRef<HTMLSpanElement>(null);
  const [anim, setAnim] = useState(false);
  const [flowLit, setFlowLit] = useState(Infinity); // 0..count nodes lit, count + 1 = goal lit too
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
        // count + 1.999 steps (5.999 with four items), written to stay exact
        setFlowLit(Math.floor(p * ((count * 1000 + 1999) / 1000)));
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
  }, [count]);

  const lit = (on: boolean) => (on ? " is-lit" : "");

  return (
    <div ref={storyRef} className={`pv-story${anim ? " is-anim" : ""}`}>
      <span className="pv-spine" aria-hidden="true">
        <span ref={spineRef} className="pv-spine-fill" />
      </span>

      {/* 1. What economic policies influence */}
      <figure id="pv-influence" className="pv-flow-figure">
        <figcaption className="pv-step">
          <span aria-hidden="true">1</span> {text.step1}
        </figcaption>
        <div ref={flowRef} className="pv-influence">
        <ul
          className="pv-nodes"
          // only when an item is hidden: the columns follow the number shown
          style={count === 4 ? undefined : ({ "--pv-count": count } as CSSProperties)}
        >
          {items.map(({ id, title, description, image }, i) => {
            const Art = ART[id];
            return (
              <li key={id} className={lit(flowLit > i).trim() || undefined}>
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element -- a picture chosen in the admin, in the drawing's tile
                  <img className="pv-illus pv-illus-image" src={image.src} alt="" loading="lazy" />
                ) : (
                  <Art />
                )}
                {title}
                {description && <small className="pv-node-desc">{description}</small>}
              </li>
            );
          })}
        </ul>
        <svg className="pv-merge" viewBox="0 0 400 64" preserveAspectRatio="none" aria-hidden="true">
          {/* one line from the middle of each column to the centre */}
          {items.map((_, i) => ((i + 0.5) * 400) / count).map((x, i) => (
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
        <p className={`pv-goal${lit(flowLit > count)}`}>
          <Milestone size={20} aria-hidden="true" />
          <span><small>{text.goalLead}</small>{text.goal}</span>
        </p>
        <ReadAlong className="pv-caption" text={text.intro} />
        </div>
      </figure>

      {/* 2. The bigger picture */}
      <div className="pv-big">
        <figure id="pv-forces" className="pv-hub-figure">
          <figcaption className="pv-step">
            <span aria-hidden="true">{text.step2Number}</span> {text.step2}
          </figcaption>
          <div className="pv-hub">
            <svg className="pv-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
              <ellipse
                cx="50" cy="50" rx={RING.rx} ry={RING.ry}
                className={`pv-ring${lit(readWords >= RING_AT)}`}
                vectorEffect="non-scaling-stroke"
              />
              {FORCES.map(({ id, x, y }, i) => (
                <line
                  key={id}
                  className={lit(readWords >= FORCE_AT[i]).trim() || undefined}
                  x1={x} y1={y} x2="50" y2="50"
                  vectorEffect="non-scaling-stroke"
                />
              ))}
            </svg>
            <p className={`pv-center${lit(readWords >= CENTRE_AT)}`}>
              <small>{text.centreLead}</small>
              {text.centre}
            </p>
            <ul className="pv-forces">
              {FORCES.map(({ id, title, icon, description, x, y }, i) => {
                const Icon = FORCE_ICON[icon];
                return (
                  <li
                    key={id}
                    className={lit(readWords >= FORCE_AT[i]).trim() || undefined}
                    style={{ "--x": `${x}%`, "--y": `${y}%` } as CSSProperties}
                    title={description}
                  >
                    <span className="pv-force-icon" aria-hidden="true">
                      <Icon size={22} strokeWidth={1.7} />
                    </span>
                    <span className="pv-force-label">{title}</span>
                    {/* on the ring: a tooltip and for screen readers; on phones: shown */}
                    {description && <span className="pv-force-desc">{description}</span>}
                  </li>
                );
              })}
            </ul>
          </div>
        </figure>

        {/* Desktop: each block takes a screen-height step while the hub stays pinned */}
        <div className="pv-text">
          <div className="pv-text-step">
            <span className="economic-overview-eyebrow">{text.eyebrow}</span>
            <h3>{text.bigHeading}</h3>
          </div>
          <div className="pv-text-step">
            <ReadAlong
              text={BIG_1}
              onProgress={setReadWords}
            />
          </div>
          <div className="pv-text-step">
            <ReadAlong text={text.bigText2} />
          </div>
        </div>
      </div>

      {/* 3. Pointer to the next section, where the five areas are shown */}
      <a href="#economic-research-areas" className="pv-step pv-step-link">
        <span aria-hidden="true">3</span> {text.step3}
      </a>
    </div>
  );
}
