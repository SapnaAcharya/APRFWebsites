"use client";

import Link from "next/link";
import Image from "next/image";
import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useReducedMotion, useTransform } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { PROVINCE_SHAPES } from "./nepalShapes";
import { DURATION, EASE } from "@/components/motion/tokens";
import { DEFAULT_MISSION_STEPS, DEFAULT_VISION_TAGS, homeText, type HomeText } from "@/content/pages/home";
import { renderAccent } from "@/lib/content/accent";
import type { HomeVisionMissionVisuals, HomeVmIcon } from "@/lib/content/home-vision-mission";

export type VisionMissionText = {
  label: string;
  heading: string;
  vision: string;
  mission: string;
  text: HomeText["visionMission"];
  missionSteps?: string[];
  visionTags?: string[];
  visuals: HomeVisionMissionVisuals;
};

const TextContext = createContext<VisionMissionText>({
  label: "",
  heading: "",
  vision: "",
  mission: "",
  text: homeText.visionMission,
  visuals: {
    motion: "scroll",
    palette: "green",
    background: "none",
    showRidges: false,
    showPeak: false,
    showTrail: false,
    showFlag: false,
    showVisionRings: false,
    showLabels: true,
    missionArtwork: [],
    visionArtwork: [],
  },
});

const MAX_ITEMS = 6;
const listOrDefault = (list: string[] | undefined, fallback: string[]) => {
  const items = (list ?? []).map((item) => item.trim()).filter(Boolean).slice(0, MAX_ITEMS);
  return items.length ? items : fallback;
};

type IconName = HomeVmIcon;

function Icon({ name }: { name: IconName }) {
  switch (name) {
    case "evidence":
      return <><path d="M10 52 H46 M16 52 V40 M25 52 V32 M34 52 V37" /><path d="M40 15 a11 11 0 1 1 0 22 a11 11 0 1 1 0 -22 M48 34 L56 42" /></>;
    case "innovation":
      return <path d="M32 9 C21 9 15 17 15 25 C15 32 19 36 23 40 V45 H41 V40 C45 36 49 32 49 25 C49 17 43 9 32 9 Z M25 50 H39 M27 55 H37" />;
    case "research":
      return <path d="M18 8 H38 L48 18 V56 H18 Z M38 8 V18 H48 M24 28 H42 M24 36 H42 M24 44 H36" />;
    case "growth":
      return <path d="M16 54 H48 M32 54 V28 M32 40 C22 40 15 34 15 24 C25 24 32 30 32 40 Z M32 32 C32 21 39 13 51 13 C51 25 43 32 32 32 Z" />;
    case "globe":
      return <path d="M32 10 a22 22 0 1 1 0 44 a22 22 0 1 1 0 -44 M10 32 H54 M14 21 H50 M14 43 H50 M32 10 C22 20 22 44 32 54 C42 44 42 20 32 10" />;
    case "summit":
      return <path d="M8 54 L28 22 L36 34 L42 27 L56 54 Z M28 22 V7 L41 11 L28 15" />;
    case "nepal":
      return <><svg x="3" y="14" width="44" height="26" viewBox="0 0 1000 580">{Object.values(PROVINCE_SHAPES).map((shape, i) => <path key={i} d={shape.d} vectorEffect="non-scaling-stroke" />)}</svg><path d="M40 48 H58 M52 42 L58 48 L52 54" /></>;
  }
}

function IconCircle({ name, image }: { name: IconName; image?: string | null }) {
  return (
    <span className="vm-icon">
      {image ? <Image src={image} alt="" width={52} height={52} /> : <svg viewBox="0 0 64 64" aria-hidden="true"><Icon name={name} /></svg>}
    </span>
  );
}

type Term = { icon: IconName; label: string; image?: string | null } | "+" | "→";
const MISSION_ICONS: IconName[] = ["evidence", "innovation", "growth", "nepal"];
const VISION_ICONS: IconName[] = ["summit", "innovation", "growth", "globe"];

function equationTerms(labels: string[], artwork: HomeVisionMissionVisuals["missionArtwork"], icons: IconName[]): Term[] {
  const terms: Term[] = [];
  labels.forEach((label, i) => {
    if (i === 1) terms.push("+");
    if (i === 2) terms.push("→");
    const selected = artwork[i % Math.max(artwork.length, 1)];
    terms.push({ icon: selected?.icon ?? icons[i % icons.length], image: selected?.image, label });
  });
  return terms;
}

function Equation({ terms, still }: { terms: Term[]; still: boolean }) {
  const reduce = useReducedMotion();
  return (
    <motion.ul
      className="vm-equation"
      initial={reduce || still ? false : "hidden"}
      whileInView={reduce || still ? undefined : "show"}
      viewport={{ once: true, amount: 0.25 }}
      variants={{ show: { transition: { staggerChildren: 0.07 } } }}
    >
      {terms.map((term, i) => (
        <motion.li
          key={i}
          className={typeof term === "string" ? "vm-op" : "vm-term"}
          aria-hidden={typeof term === "string" || undefined}
          variants={{ hidden: { opacity: 0, y: 12 }, show: { opacity: 1, y: 0, transition: { duration: DURATION.fast, ease: EASE } } }}
        >
          {typeof term === "string" ? term : <><IconCircle name={term.icon} image={term.image} /><span>{term.label}</span></>}
        </motion.li>
      ))}
    </motion.ul>
  );
}

/*
 * The mission leads to the vision, as one landscape (like About → MissionRoad):
 * a road in perspective runs from the mission gate in the foreground to the
 * Himalaya on the horizon, where the vision rises like the sun. A walker (seen
 * from behind) follows the road as the page scrolls, passing the mission's
 * steps as milestones; the sun climbs as it gets closer and, on arrival, the
 * Vision card lights up (onArrive). Still / reduced motion: the finished scene.
 * Styles: .vj-* in src/styles/pages/home/11-vision-mission.css.
 */
const HORIZON = 120;
const BOTTOM = 400;
const CX = 300;
const halfW = (y: number) => 10 + ((y - HORIZON) / (BOTTOM - HORIZON)) * 135;
const scaleAt = (y: number) => 0.4 + ((y - HORIZON) / (BOTTOM - HORIZON)) * 0.8;
const RANGE: [number, number][] = [
  [0, 98], [45, 74], [85, 88], [135, 40], [175, 72], [215, 58], [255, 84], [300, 92],
  [345, 80], [385, 56], [420, 72], [465, 34], [510, 70], [550, 52], [600, 82],
];
const SNOW = [3, 5, 9, 11, 13];
const lerp = (a: [number, number], b: [number, number], t: number): [number, number] => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const f1 = (n: number) => +n.toFixed(1);
const TERRACES = Array.from({ length: 8 }, (_, k) => f1(HORIZON + 8 + (BOTTOM - HORIZON) * ((k + 1) / 8) ** 1.6));
const TREES: [number, number, number][] = [[140, -1, 24], [134, 1, 150], [170, -1, 60], [210, 1, 55], [330, -1, 85], [300, 1, 120]];
const STOPS = [{ y: 345, side: 1 }, { y: 250, side: -1 }, { y: 175, side: 1 }];

function Pine({ x, y, k }: { x: number; y: number; k: number }) {
  return (
    <g className="vj-pine">
      <ellipse cx={f1(x)} cy={y} rx={f1(16 * k)} ry={f1(4 * k)} className="vj-pine-shadow" />
      <path d={`M${f1(x)} ${y} V${f1(y - 12 * k)}`} className="vj-pine-trunk" style={{ strokeWidth: f1(3 * k) }} />
      <path d={`M${f1(x)} ${f1(y - 62 * k)} L${f1(x + 15 * k)} ${f1(y - 28 * k)} L${f1(x - 15 * k)} ${f1(y - 28 * k)} Z`} />
      <path d={`M${f1(x)} ${f1(y - 46 * k)} L${f1(x + 19 * k)} ${f1(y - 10 * k)} L${f1(x - 19 * k)} ${f1(y - 10 * k)} Z`} />
    </g>
  );
}

function JourneyRoad({ still, onArrive }: { still: boolean; onArrive: () => void }) {
  const { missionSteps, text } = useContext(TextContext);
  const steps = listOrDefault(missionSteps, DEFAULT_MISSION_STEPS);
  const wrapRef = useRef<HTMLDivElement>(null);
  const walkerRef = useRef<SVGGElement>(null);
  const trailRef = useRef<SVGLineElement>(null);
  const walkStop = useRef<number | undefined>(undefined);
  const arrivedRef = useRef(false);
  const [reached, setReached] = useState(0);

  /* the walk plays by itself, once, when the scene comes into view */
  const walk = useMotionValue(0);
  const inView = useInView(wrapRef, { once: true, amount: 0.5 });
  const travelY = useTransform(walk, [0, 1], [BOTTOM - 10, HORIZON + 6]);
  useEffect(() => {
    if (still || !inView) return;
    const controls = animate(walk, 1, { duration: 7, delay: 0.4, ease: "easeInOut" });
    return () => controls.stop();
  }, [inView, still, walk]);

  const arrive = () => {
    if (arrivedRef.current) return;
    arrivedRef.current = true;
    onArrive();
  };
  const place = (y: number) => {
    walkerRef.current?.setAttribute("transform", `translate(${CX} ${y.toFixed(1)}) scale(${(scaleAt(y) * 2).toFixed(3)})`);
    trailRef.current?.setAttribute("y2", (y + 2).toFixed(1));
    const p = (BOTTOM - 10 - y) / (BOTTOM - 10 - HORIZON - 6);
    wrapRef.current?.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3));
  };
  useMotionValueEvent(travelY, "change", (y) => {
    if (still) return;
    const n = STOPS.filter((s) => y <= s.y + 2).length;
    setReached((v) => (v === n ? v : n));
    if (y <= HORIZON + 10) arrive();
    place(y);
    const el = wrapRef.current;
    if (el) {
      el.classList.add("is-walking");
      window.clearTimeout(walkStop.current);
      walkStop.current = window.setTimeout(() => el.classList.remove("is-walking"), 180);
    }
  });
  useEffect(() => {
    place(still ? HORIZON + 6 : travelY.get());
    return () => window.clearTimeout(walkStop.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [still]);

  const roadPath = `M${CX - halfW(BOTTOM)} ${BOTTOM} L${CX - halfW(HORIZON)} ${HORIZON} L${CX + halfW(HORIZON)} ${HORIZON} L${CX + halfW(BOTTOM)} ${BOTTOM} Z`;

  return (
    <div ref={wrapRef} className="vj" style={{ "--p": still ? 1 : 0 } as React.CSSProperties}>
      <svg className="vj-svg" viewBox="0 0 600 400" aria-hidden="true">
        <defs>
          <linearGradient id="vj-sky-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#bfe0ee" />
            <stop offset=".6" stopColor="#fdeccb" />
            <stop offset="1" stopColor="#ffd9a8" />
          </linearGradient>
          <linearGradient id="vj-ground-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#cfe6b8" />
            <stop offset="1" stopColor="#8fbf7a" />
          </linearGradient>
          <linearGradient id="vj-range-g" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#8aa4b8" />
            <stop offset="1" stopColor="#c3d3dc" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="600" height={HORIZON} className="vj-sky" />
        {/* the vision: the sun climbs behind the mountains as the walker approaches */}
        <g className="vj-sunrise">
          <circle cx={CX} cy={HORIZON - 34} r="78" className="vj-glow" />
          <g className="vj-rays">
            {Array.from({ length: 12 }, (_, i) => {
              const a = (i * Math.PI) / 6;
              const at = (d: number, f: (v: number) => number) => +(d * f(a)).toFixed(2);
              return <line key={i} x1={CX + at(34, Math.cos)} y1={HORIZON - 34 + at(34, Math.sin)} x2={CX + at(46, Math.cos)} y2={HORIZON - 34 + at(46, Math.sin)} />;
            })}
          </g>
          <circle cx={CX} cy={HORIZON - 34} r="26" className="vj-sun" />
        </g>
        {/* Himalaya with snow caps, green hills */}
        <path d={`M${RANGE.map((q) => q.join(" ")).join(" L")} L600 ${HORIZON} L0 ${HORIZON} Z`} className="vj-range" />
        {SNOW.map((i) => {
          const pk = RANGE[i];
          const a = lerp(pk, RANGE[i - 1], 0.32);
          const b = lerp(pk, RANGE[i + 1], 0.32);
          const m1 = lerp(pk, RANGE[i - 1], 0.16);
          const m2 = lerp(pk, RANGE[i + 1], 0.2);
          return <path key={i} className="vj-snow" d={`M${pk[0]} ${pk[1]} L${f1(a[0])} ${f1(a[1])} L${f1(m1[0] + 3)} ${f1(m1[1] + 5)} L${pk[0]} ${pk[1] + 11} L${f1(m2[0] - 2)} ${f1(m2[1] + 4)} L${f1(b[0])} ${f1(b[1])} Z`} />;
        })}
        <path d={`M0 ${HORIZON - 12} C70 ${HORIZON - 30} 140 ${HORIZON - 26} 210 ${HORIZON - 10} S320 ${HORIZON - 4} 380 ${HORIZON - 14} S520 ${HORIZON - 34} 600 ${HORIZON - 16} V${HORIZON} H0 Z`} className="vj-hill" />
        {/* ground with terraced fields either side of the road */}
        <rect x="0" y={HORIZON} width="600" height={BOTTOM - HORIZON} className="vj-ground" />
        {TERRACES.map((y, k) => {
          const edge = halfW(y) + 8;
          const bow = 4 + k * 1.5;
          return (
            <g key={k} className="vj-terrace" style={{ strokeWidth: f1(0.8 + k * 0.25) }}>
              <path d={`M0 ${f1(y + bow)} Q${f1((CX - edge) / 2)} ${f1(y - bow)} ${f1(CX - edge)} ${y}`} />
              <path d={`M600 ${f1(y + bow)} Q${f1((600 + CX + edge) / 2)} ${f1(y - bow)} ${f1(CX + edge)} ${y}`} />
            </g>
          );
        })}
        {TREES.map(([y, side, gap]) => <Pine key={`${y}-${side}`} x={CX + side * (halfW(y) + gap * scaleAt(y))} y={y} k={scaleAt(y)} />)}
        {/* drifting clouds and birds */}
        <g className="vj-cloud is-1"><ellipse cx="0" cy="30" rx="30" ry="9" /><ellipse cx="14" cy="23" rx="17" ry="10" /><ellipse cx="-12" cy="25" rx="12" ry="8" /></g>
        <g className="vj-cloud is-2"><ellipse cx="0" cy="58" rx="24" ry="7" /><ellipse cx="9" cy="52" rx="13" ry="8" /></g>
        <g className="vj-birds"><path d="M0 46 q5 -5 10 0 q5 -5 10 0" /><path d="M24 36 q4 -4 8 0 q4 -4 8 0" /></g>
        <text x={CX} y="26" textAnchor="middle" className="vj-dest">{text.visionKicker.toUpperCase()}</text>
        {/* the road, and the part already walked */}
        <path d={roadPath} className="vj-road" />
        <path d={`M${CX} ${BOTTOM} L${CX} ${HORIZON + 4}`} className="vj-centre" />
        <line ref={trailRef} x1={CX} y1={BOTTOM} x2={CX} y2={still ? HORIZON + 6 : BOTTOM - 8} className="vj-trail" />
        {/* milestones: the mission's steps */}
        {STOPS.map((s, i) => {
          const k = scaleAt(s.y);
          const postX = CX + s.side * (halfW(s.y) + 16 * k);
          const labelX = postX + s.side * 22 * k;
          return (
            <g key={i} className={`vj-stop${i < (still ? STOPS.length : reached) ? " is-reached" : ""}`}>
              <circle cx={CX} cy={s.y} r={f1(8 * k)} className="vj-stop-dot" />
              <path d={`M${f1(postX)} ${s.y + 4} V${f1(s.y - 36 * k)}`} className="vj-post" />
              <circle cx={f1(postX)} cy={f1(s.y - 36 * k)} r={f1(14 * k)} className="vj-sign" />
              <text x={f1(postX)} y={f1(s.y - 36 * k)} dy="0.35em" textAnchor="middle" className="vj-sign-num" style={{ fontSize: f1(13 * k) }}>{i + 1}</text>
              <text x={f1(labelX)} y={f1(s.y - 36 * k)} dy="0.35em" textAnchor={s.side > 0 ? "start" : "end"} className="vj-stop-label" style={{ fontSize: f1(Math.min(15, Math.max(11.5, 15 * k))) }}>{steps[i] ?? ""}</text>
            </g>
          );
        })}
        {/* the walker, seen from behind */}
        {!still && (
          <g ref={walkerRef} className="vj-walker" transform={`translate(${CX} ${BOTTOM - 10}) scale(${f1(scaleAt(BOTTOM - 10) * 2)})`}>
            <ellipse cx="0" cy="0" rx="9" ry="2.6" className="vj-walker-shadow" />
            <path d="M-2.6 -13 L-2.6 0" className="vj-leg is-l" />
            <path d="M2.6 -13 L2.6 0" className="vj-leg is-r" />
            <rect x="-6" y="-27" width="12" height="15" rx="5" className="vj-walker-body" />
            <rect x="-4.5" y="-25" width="9" height="9" rx="2.5" className="vj-walker-pack" />
            <circle cx="0" cy="-31.5" r="4.6" className="vj-walker-head" />
          </g>
        )}
        {/* the start gate: the mission, where the road begins */}
        <g className="vj-gate">
          <path d={`M${CX - 120} 400 V356 M${CX + 120} 400 V356`} />
          <rect x={CX - 84} y="364" width="168" height="24" rx="12" />
          <text x={CX} y="376" dy="0.35em" textAnchor="middle">{text.missionKicker.toUpperCase()}</text>
          <path d={`M${CX - 120} 376 H${CX - 84} M${CX + 84} 376 H${CX + 120}`} />
        </g>
      </svg>
    </div>
  );
}

function SectionHead() {
  const { label, heading } = useContext(TextContext);
  return (
    <header className="home-head vm-overview-head">
      <span className="section-label">{label}</span>
      <h2 className="section-heading">{renderAccent(heading, (value, key) => <span key={key} className="green-text">{value}</span>)}</h2>
    </header>
  );
}

function StatementCard({ kind }: { kind: "mission" | "vision" }) {
  const { mission, vision, text, missionSteps, visionTags, visuals } = useContext(TextContext);
  const isMission = kind === "mission";
  const labels = listOrDefault(isMission ? missionSteps : visionTags, isMission ? DEFAULT_MISSION_STEPS : DEFAULT_VISION_TAGS);
  const artwork = isMission ? visuals.missionArtwork : visuals.visionArtwork;
  const terms = equationTerms(labels, artwork, isMission ? MISSION_ICONS : VISION_ICONS);
  const reduce = useReducedMotion();
  const still = reduce || visuals.motion === "still";

  return (
    <motion.article
      className={`vm-card vm-card-${kind}`}
      initial={still ? false : { opacity: 0, y: 18 }}
      whileInView={still ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, ease: EASE }}
    >
      <div className="vm-card-topline"><span>{isMission ? "01" : "02"}</span><span>{isMission ? "Our purpose" : "Our destination"}</span></div>
      <h3>{isMission ? text.missionKicker : text.visionKicker}</h3>
      <Equation terms={terms} still={still} />
      <p className="vm-official">{isMission ? mission : vision}</p>
      <Link href={isMission ? "/about/mission" : "/about/vision"} className="text-link">
        {isMission ? text.missionLink : text.visionLink} <ArrowRight size={16} />
      </Link>
    </motion.article>
  );
}

export default function VisionMission(text: VisionMissionText): ReactNode {
  const reduce = useReducedMotion();
  const still = !!reduce || text.visuals.motion === "still";
  const [arrived, setArrived] = useState(false);
  return (
    <TextContext.Provider value={text}>
      <section
        className={`vm-section${arrived || still ? " is-arrived" : ""}`}
        id="vision-mission"
        data-vm-palette={text.visuals.palette}
        data-vm-motion={text.visuals.motion}
      >
        <div className="container vm-layout">
          <SectionHead />
          <JourneyRoad still={still} onArrive={() => setArrived(true)} />
          <div className="vm-cards" id="vision-mission-cards">
            <StatementCard kind="mission" />
            <StatementCard kind="vision" />
          </div>
        </div>
      </section>
    </TextContext.Provider>
  );
}
