"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import SectionHeading from "@/components/ui/SectionHeading";
import { EASE } from "@/components/motion/tokens";
import { StepTag } from "./story";
import { withEm } from "@/lib/content/accent";
import type { MissionPrinciple } from "@/lib/content/mission";
import { textGetter, type ContentMap } from "@/lib/content/text";
import type { AboutText } from "@/content/pages/about";
import type { AboutStoryVisualSettings } from "@/lib/content/about-story-visuals";

/*
 * Mission → Vision as a road through a Nepali landscape, in perspective:
 * terraced fields and pines beside the road, green hills, and the
 * snow-capped Himalaya on the horizon where the vision rises like the sun.
 * the mission's three commitments are milestones along the road, and the
 * vision is the destination glowing on the horizon.
 *
 * The mission and vision are APRF's official statements, stored once
 * (home.mission, home.vision) and edited under Admin → Homepage. The
 * heading and labels are edited in Admin → About content.
 * Styles: .mr-* in src/app/about/about-story.css.
 */

/* Road geometry (viewBox 0 0 600 520): edges meet towards the horizon */
const HORIZON = 150;
const BOTTOM = 520;
const CX = 300;
const halfWidth = (y: number) => 12 + ((y - HORIZON) / (BOTTOM - HORIZON)) * 150;
const scaleAt = (y: number) => 0.45 + ((y - HORIZON) / (BOTTOM - HORIZON)) * 0.75;

/* Far Himalayan range: [x, y] outline points; peaks with an index in SNOW get snow caps */
const RANGE: [number, number][] = [
  [0, 124], [45, 96], [80, 110], [130, 58], [170, 92], [205, 76], [250, 106], [300, 118],
  [345, 104], [380, 78], [410, 94], [455, 50], [500, 90], [540, 70], [600, 104],
];
const SNOW = [3, 5, 9, 11, 13];
const lerp = (a: [number, number], b: [number, number], t: number) =>
  `${(a[0] + (b[0] - a[0]) * t).toFixed(1)},${(a[1] + (b[1] - a[1]) * t).toFixed(1)}`;

/* Terraced fields: field lines get further apart towards the viewer */
const TERRACES = Array.from({ length: 9 }, (_, k) => HORIZON + 10 + (BOTTOM - HORIZON) * ((k + 1) / 9) ** 1.6);

/* Pine trees beside the road: [y on the ground, side, extra gap from the road] */
const TREES: [number, number, number][] = [
  [172, -1, 26], [166, 1, 170], [200, -1, 70], [250, 1, 60], [440, -1, 95],
];

function Pine({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g className="mr-pine">
      <ellipse cx={x} cy={y} rx={16 * k} ry={4 * k} className="mr-pine-shadow" />
      <path d={`M${x} ${y} V${y - 12 * k}`} className="mr-pine-trunk" style={{ strokeWidth: 3 * k }} />
      <path d={`M${x} ${y - 62 * k} L${x + 15 * k} ${y - 28 * k} L${x - 15 * k} ${y - 28 * k} Z`} />
      <path d={`M${x} ${y - 46 * k} L${x + 19 * k} ${y - 10 * k} L${x - 19 * k} ${y - 10 * k} Z`} />
    </g>
  );
}

/* The three phrases of the mission sentence that the milestones stand for
   (milestone number → exact phrase in the mission). The sentence is never
   retyped, only split around these phrases, so the wording stays verbatim.
   A phrase missing from an edited mission is simply not highlighted. */
const KEYS: [number, string][] = [
  [1, "evidence-based"],
  [2, "innovative policy research"],
  [3, "sustainable development"],
];
const KEY_PATTERN = new RegExp(`(${KEYS.map(([, k]) => k).join("|")})`, "i");
const splitMission = (mission: string) =>
  mission.split(KEY_PATTERN).map((text) => {
    const key = KEYS.find(([, k]) => k.toLowerCase() === text.toLowerCase());
    return { text, n: key ? key[0] : 0 };
  });

/* The caption on the picture at each step of the walk */
const captionFor = (step: number, principles: MissionPrinciple[], labels: AboutText["mission"]) =>
  step === 0
    ? labels.startCaption
    : step <= 3
      ? (principles[step - 1]?.title ?? "")
      : labels.endCaption;

/* "Evidence-Based Research" → ["Evidence-Based", "Research"]; one word → [word, ""] */
const splitLast = (title: string): [string, string] => {
  const at = title.lastIndexOf(" ");
  return at < 0 ? [title, ""] : [title.slice(0, at), title.slice(at + 1)];
};

/* Milestones, nearest first; labels alternate sides of the road */
const STOPS = [
  { y: 440, side: 1 },
  { y: 300, side: -1 },
  { y: 200, side: 1 },
];

export default function MissionRoad({
  text,
  principles,
  labels,
  visuals,
}: {
  text: ContentMap;
  principles: MissionPrinciple[];
  labels: AboutText["mission"];
  visuals: AboutStoryVisualSettings["mission"];
}) {
  const t = textGetter(text);
  const missionParts = splitMission(t("home.mission"));
  const reduce = !!useReducedMotion() || visuals.motion === "still";
  const show = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 14 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, amount: 0.4 },
    transition: { duration: 0.6, delay, ease: EASE },
  });

  /* scroll: a traveller walks up the road; each milestone it passes lights
     up together with its phrase in the mission sentence, then it arrives
     at the vision on the horizon. Reduced motion: everything lit. */
  /* desktop: the section is pinned while the page scrolls through it, so the
     whole walk from mission to vision plays on one screen (.mr-pin, CSS).
     narrow screens: normal flow; the walk ends as the road leaves the screen. */
  const ref = useRef<HTMLElement>(null);
  const visualRef = useRef<HTMLDivElement>(null);
  /* pinned (desktop): the walk spans the pinned scroll; otherwise it plays
     while the road picture passes through the screen */
  const [pinned, setPinned] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px) and (min-height: 700px)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  const sectionScroll = useScroll({ target: ref, offset: ["start 0.08", "end end"] }).scrollYProgress;
  const visualScroll = useScroll({ target: visualRef, offset: ["start 0.9", "end 0.6"] }).scrollYProgress;
  const scrollYProgress = useTransform(() => (pinned ? sectionScroll.get() : visualScroll.get()));
  /* arrive a little before the end, so the arrival can be seen at rest */
  const travelY = useTransform(scrollYProgress, [0.05, 0.85], [BOTTOM - 10, HORIZON + 6]);
  const linkFill = useTransform(scrollYProgress, [0.05, 0.85], [0, 1]);
  const [reached, setReached] = useState(0);

  /* the scene moves with the walk, without re-rendering: --p (0..1) drives
     the sunrise, the dawn fading, the zoom and the road dashes (CSS), and the
     walker is moved and scaled directly; it swings its legs while scrolling */
  const walkerRef = useRef<SVGGElement>(null);
  const trailRef = useRef<SVGLineElement>(null);
  const walkStop = useRef<number | undefined>(undefined);
  const place = (y: number) => {
    walkerRef.current?.setAttribute("transform", `translate(${CX} ${y.toFixed(1)}) scale(${(scaleAt(y) * 2).toFixed(3)})`);
    trailRef.current?.setAttribute("y2", (y + 2).toFixed(1));
    const p = (BOTTOM - 10 - y) / (BOTTOM - 10 - HORIZON - 6);
    ref.current?.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
  };
  useMotionValueEvent(travelY, "change", (y) => {
    const n = STOPS.filter((s) => y <= s.y + 2).length + (y <= HORIZON + 10 ? 1 : 0);
    setReached((v) => (v === n ? v : n));
    place(y);
    const el = ref.current;
    if (el) {
      el.classList.add("is-walking");
      window.clearTimeout(walkStop.current);
      walkStop.current = window.setTimeout(() => el.classList.remove("is-walking"), 180);
    }
  });
  useEffect(() => {
    place(reduce ? HORIZON + 6 : travelY.get());
    return () => window.clearTimeout(walkStop.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);
  const passed = reduce ? 4 : reached;

  /* hover: a phrase, its milestone, or the vision */
  const [hot, setHot] = useState<number | "vision" | null>(null);
  const lit = (n: number) => (n <= passed ? " is-reached" : "") + (hot === n ? " is-hot" : "");

  const roadPath = `M${CX - halfWidth(BOTTOM)} ${BOTTOM} L${CX - halfWidth(HORIZON)} ${HORIZON} L${CX + halfWidth(HORIZON)} ${HORIZON} L${CX + halfWidth(BOTTOM)} ${BOTTOM} Z`;

  return (
    <section
      ref={ref}
      className={`ui-section is-neutral mr${passed >= 4 ? " is-arrived" : ""}${hot === "vision" ? " is-vision-hot" : ""}`}
      id="mission"
      data-mr-motion={visuals.motion}
      data-mr-palette={visuals.palette}
    >
      <div className="mr-pin">
      <div className="ui-container mr-grid">
        <div className="mr-text">
          <StepTag ids={["mission", "vision"]} align="left" />
          <SectionHeading
            title={withEm(t("about.missionRoad.heading"))}
            intro={t("about.missionRoad.introduction")}
          />

          <motion.article className="mr-card is-mission" {...show(0.1)}>
            <span className="mr-card-kicker">{t("about.missionRoad.missionLabel")}</span>
            <p>
              {missionParts.map((part, i) =>
                part.n ? (
                  <span
                    key={i}
                    className={`mr-key${lit(part.n)}`}
                    onMouseEnter={() => setHot(part.n)}
                    onMouseLeave={() => setHot(null)}
                  >
                    {part.text}
                  </span>
                ) : (
                  part.text
                ),
              )}
            </p>
          </motion.article>

          {/* the mission leads to the vision: this line fills as the traveller walks */}
          <div className="mr-link" aria-hidden="true">
            <span className="mr-link-track">
              <motion.span className="mr-link-fill" style={{ scaleY: reduce ? 1 : linkFill }} />
            </span>
            <span className="mr-link-text">{labels.link}</span>
          </div>

          <motion.article
            className="mr-card is-vision"
            id="vision"
            onMouseEnter={() => setHot("vision")}
            onMouseLeave={() => setHot(null)}
            {...show(0.25)}
          >
            <span className="mr-card-kicker">{t("about.missionRoad.visionLabel")}</span>
            <p>{t("home.vision")}</p>
          </motion.article>
        </div>

        <div ref={visualRef} className="mr-visual" aria-hidden="true" onMouseLeave={() => setHot(null)}>
          <svg viewBox="0 0 600 520" className="mr-svg">
            <defs>
              <linearGradient id="mr-road" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="var(--mr-road-color, #123c2b)" />
                <stop offset="1" stopColor="var(--mr-road-color, #123c2b)" stopOpacity=".25" />
              </linearGradient>
              <linearGradient id="mr-sky" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="var(--mr-sky-top, #e8f3ec)" />
                <stop offset="1" stopColor="var(--mr-sky-bottom, #fdf4e3)" />
              </linearGradient>
              <linearGradient id="mr-ground" x1="0" y1="1" x2="0" y2="0">
                <stop offset="0" stopColor="var(--mr-ground-top, #d9eadf)" />
                <stop offset="1" stopColor="var(--mr-ground-bottom, #f7f6f2)" />
              </linearGradient>
              <radialGradient id="mr-sun">
                <stop offset="0" stopColor="var(--mr-sun-color, #71d49b)" stopOpacity=".9" />
                <stop offset="1" stopColor="var(--mr-sun-color, #71d49b)" stopOpacity="0" />
              </radialGradient>
            </defs>


            {/* dawn sky, and the vision rising like the sun behind the mountains */}
            <rect x="0" y="0" width="600" height={HORIZON} fill="url(#mr-sky)" />
            {visuals.showSunrise && <rect x="0" y="0" width="600" height={HORIZON} className="mr-dawn" />}
            {visuals.showSunrise && <g className="mr-sunrise">
              <circle cx={CX} cy={HORIZON - 30} r="90" fill="url(#mr-sun)" className="mr-glow" />
              <g className="mr-rays">
                {Array.from({ length: 12 }, (_, i) => {
                  const a = (i * Math.PI) / 6;
                  /* rounded, so server and browser render identical numbers */
                  const at = (d: number, f: (v: number) => number) => +(d * f(a)).toFixed(2);
                  return (
                    <line
                      key={i}
                      x1={CX + at(36, Math.cos)} y1={HORIZON - 30 + at(36, Math.sin)}
                      x2={CX + at(48, Math.cos)} y2={HORIZON - 30 + at(48, Math.sin)}
                    />
                  );
                })}
              </g>
              <circle cx={CX} cy={HORIZON - 30} r="28" className="mr-sun-disc" />
            </g>}

            {/* the Himalaya: far range with snow caps */}
            {visuals.showMountains && <path d={`M${RANGE.map((q) => q.join(" ")).join(" L")} L600 ${HORIZON} L0 ${HORIZON} Z`} className="mr-range" />}
            {visuals.showMountains && SNOW.map((i) => {
              const pk = RANGE[i];
              const a = lerp(pk, RANGE[i - 1], 0.32);
              const b = lerp(pk, RANGE[i + 1], 0.32);
              const m1 = lerp(pk, RANGE[i - 1], 0.16).split(",").map(Number);
              const m2 = lerp(pk, RANGE[i + 1], 0.2).split(",").map(Number);
              return (
                <path
                  key={i}
                  d={`M${pk.join(" ")} L${a.replace(",", " ")} L${m1[0] + 3} ${m1[1] + 5} L${pk[0]} ${pk[1] + 11} L${m2[0] - 2} ${m2[1] + 4} L${b.replace(",", " ")} Z`}
                  className="mr-snow"
                />
              );
            })}

            {/* green hills */}
            {visuals.showMountains && <><path d={`M0 ${HORIZON - 14} C70 ${HORIZON - 34} 140 ${HORIZON - 30} 210 ${HORIZON - 12} S320 ${HORIZON - 6} 380 ${HORIZON - 16} S520 ${HORIZON - 38} 600 ${HORIZON - 18} V${HORIZON} H0 Z`} className="mr-hill" />
            <path d={`M0 ${HORIZON - 2} C50 ${HORIZON - 14} 110 ${HORIZON - 12} 170 ${HORIZON - 2} Z M430 ${HORIZON} C480 ${HORIZON - 16} 550 ${HORIZON - 18} 600 ${HORIZON - 8} V${HORIZON} Z`} className="mr-hill is-near" /></>}

            {/* ground with terraced fields either side of the road */}
            <rect x="0" y={HORIZON} width="600" height={BOTTOM - HORIZON} fill="url(#mr-ground)" />
            {visuals.showTerraces && TERRACES.map((y, k) => {
              const edge = halfWidth(y) + 8;
              const bow = 4 + k * 1.5;
              return (
                <g key={k} className="mr-terrace" style={{ strokeWidth: 0.8 + k * 0.25 }}>
                  <path d={`M0 ${y + bow} Q${(CX - edge) / 2} ${y - bow} ${CX - edge} ${y}`} />
                  <path d={`M600 ${y + bow} Q${(600 + CX + edge) / 2} ${y - bow} ${CX + edge} ${y}`} />
                </g>
              );
            })}
            {visuals.showTrees && TREES.map(([y, side, gap]) => {
              const k = scaleAt(y);
              return <Pine key={y} x={CX + side * (halfWidth(y) + gap * k)} y={y} k={k} />;
            })}
            {visuals.showFlag && <g className="mr-flag">
              <path d={`M${CX} ${HORIZON - 2} V${HORIZON - 58}`} />
              <path d={`M${CX} ${HORIZON - 58} L${CX + 30} ${HORIZON - 49} L${CX} ${HORIZON - 40} Z`} className="mr-flag-cloth" />
            </g>}
            {/* drifting clouds and a few birds keep the sky alive */}
            <g className="mr-cloud is-1"><ellipse cx="0" cy="40" rx="30" ry="9" /><ellipse cx="14" cy="33" rx="17" ry="10" /><ellipse cx="-12" cy="35" rx="12" ry="8" /></g>
            <g className="mr-cloud is-2"><ellipse cx="0" cy="72" rx="24" ry="7" /><ellipse cx="9" cy="66" rx="13" ry="8" /></g>
            <g className="mr-cloud is-3"><ellipse cx="0" cy="22" rx="20" ry="6" /><ellipse cx="-7" cy="17" rx="11" ry="7" /></g>
            <g className="mr-birds">
              <path d="M0 60 q5 -5 10 0 q5 -5 10 0" />
              <path d="M24 50 q4 -4 8 0 q4 -4 8 0" />
              <path d="M14 70 q3.5 -3.5 7 0 q3.5 -3.5 7 0" />
            </g>
            <text x={CX} y={HORIZON - 98} textAnchor="middle" className="mr-dest">{t("about.missionRoad.visionLabel").toUpperCase()}</text>

            {/* the road */}
            <path d={roadPath} fill="url(#mr-road)" />
            <path d={`M${CX} ${BOTTOM} L${CX} ${HORIZON + 4}`} className="mr-centre" />
            {/* the road already walked, growing behind the walker */}
            <line ref={trailRef} x1={CX} y1={BOTTOM} x2={CX} y2={reduce ? HORIZON + 6 : BOTTOM - 8} className="mr-trail" />

            {/* milestones: the mission's three commitments */}
            {visuals.showMilestones && STOPS.map((s, i) => {
              const p = principles[i] ?? { number: String(i + 1).padStart(2, "0"), title: "" };
              const k = scaleAt(s.y);
              const postX = CX + s.side * (halfWidth(s.y) + 18 * k);
              const labelX = postX + s.side * 24 * k;
              return (
                <motion.g
                  key={i}
                  className={`mr-stop${lit(i + 1)}`}
                  onMouseEnter={() => setHot(i + 1)}
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.25, ease: EASE }}
                >
                  <circle cx={CX} cy={s.y} r={9 * k} className="mr-stop-dot" />
                  <path d={`M${postX} ${s.y + 4} V${s.y - 40 * k}`} className="mr-post" />
                  <circle cx={postX} cy={s.y - 40 * k} r={16 * k} className="mr-sign-ring" />
                  <circle cx={postX} cy={s.y - 40 * k} r={16 * k} className="mr-sign" />
                  <text x={postX} y={s.y - 40 * k} dy="0.35em" textAnchor="middle" className="mr-sign-num" style={{ fontSize: 15 * k }}>
                    {p.number}
                  </text>
                  <text
                    x={labelX}
                    y={s.y - 40 * k}
                    textAnchor={s.side > 0 ? "start" : "end"}
                    className="mr-stop-label"
                    style={{ fontSize: Math.min(16, Math.max(13, 17 * k)) }}
                  >
                    {/* two lines, e.g. "Evidence-Based" / "Research" (one line for a single word) */}
                    <tspan x={labelX} dy="-0.25em">{splitLast(p.title)[0]}</tspan>
                    <tspan x={labelX} dy="1.2em">{splitLast(p.title)[1]}</tspan>
                  </text>
                </motion.g>
              );
            })}

            {/* the walker (seen from behind), going up the road as the page scrolls */}
            {!reduce && visuals.showWalker && (
              <g ref={walkerRef} className="mr-walker" transform={`translate(${CX} ${BOTTOM - 10}) scale(${scaleAt(BOTTOM - 10) * 2})`}>
                <ellipse cx="0" cy="0" rx="9" ry="2.6" className="mr-walker-shadow" />
                <path d="M-2.6 -13 L-2.6 0" className="mr-walker-leg is-l" />
                <path d="M2.6 -13 L2.6 0" className="mr-walker-leg is-r" />
                <path d="M-6 -24 L-7.5 -14" className="mr-walker-arm is-l" />
                <path d="M6 -24 L7.5 -14" className="mr-walker-arm is-r" />
                <rect x="-6" y="-27" width="12" height="15" rx="5" className="mr-walker-body" />
                <rect x="-4.5" y="-25" width="9" height="9" rx="2.5" className="mr-walker-pack" />
                <circle cx="0" cy="-31.5" r="4.6" className="mr-walker-head" />
              </g>
            )}
            {/* the start gate: the mission, where the road begins; drawn last so the walker steps out through it */}
            {visuals.showStartGate && <g className="mr-gate">
              <path d={`M${CX - 128} 520 V466 M${CX + 128} 520 V466`} className="mr-gate-post" />
              <rect x={CX - 92} y="474" width="184" height="26" rx="13" className="mr-gate-banner" />
              <text x={CX} y="487" dy="0.35em" textAnchor="middle" className="mr-gate-text">{t("about.missionRoad.missionLabel").toUpperCase()}</text>
              <path d={`M${CX - 128} 487 H${CX - 92} M${CX + 92} 487 H${CX + 128}`} className="mr-gate-post" />
            </g>}
          </svg>
          {/* what is happening in the picture, step by step */}
          <div className="mr-caption">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={passed}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25 }}
              >
                <i className={`mr-caption-dot${passed >= 4 ? " is-done" : ""}`} />
                {captionFor(passed, principles, labels)}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>
      </div>
    </section>
  );
}
