import type { ReactNode } from "react";

/*
 * One small round illustration per key objective, so each objective can
 * be recognised from a picture before reading its title:
 *
 *   policy-research             a policy document with a chart, under a magnifier
 *   market-research             a market stall with a rising trend line
 *   consulting-services         an adviser and a client at a table with a plan
 *   capacity-development        a trainer at a board with learners
 *   policy-discourse            a round table with speech bubbles
 *   research-publications       a stack of reports and a policy brief
 *   collaboration-partnerships  a university, a government hall and an
 *                               industry building joined in a network
 *
 * Flat shapes in the site palette (classes .os-*), drawn inside a 120×120
 * circle so they read at small sizes (56-96px). Decorative: the title is
 * always shown next to the picture. "bare" drops the round background, for
 * use on a coloured band (the objective cards).
 *
 * Each scene has one small part that moves when its objective is hovered
 * or picked (classes .os-a-*, played a couple of times, never looping):
 * the magnifier sweeps, the trend line draws, bubbles pop, the chalk chart
 * draws, the brief lifts, the network links flow.
 * Styles: .os-* in src/app/about/about-story.css.
 */

const Person = ({ x, y, tone = "brand", s = 1 }: { x: number; y: number; tone?: "brand" | "dark" | "mint"; s?: number }) => (
  <g>
    <rect x={x - 9 * s} y={y + 8 * s} width={18 * s} height={22 * s} rx={8 * s} className={`os-${tone}`} />
    <circle cx={x} cy={y} r={7.5 * s} className="os-skin" />
  </g>
);

const SCENES: Record<string, ReactNode> = {
  "policy-research": (
    <>
      <rect x="28" y="22" width="48" height="64" rx="4" className="os-white os-edge" />
      <path d="M36 33 H66 M36 41 H58" className="os-ink" />
      <rect x="36" y="64" width="8" height="14" rx="1" className="os-mint" />
      <rect x="47" y="55" width="8" height="23" rx="1" className="os-brand" />
      <rect x="58" y="47" width="8" height="31" rx="1" className="os-dark" />
      <g className="os-a-sweep">
        <circle cx="78" cy="68" r="15" className="os-lens" />
        <path d="M89 79 L99 89" className="os-handle" />
      </g>
    </>
  ),
  "market-research": (
    <>
      <g className="os-a-draw">
        <path d="M24 44 L42 34 L56 40 L80 22" className="os-trend" pathLength={1} />
        <path d="M71 21 L81 21 L80 31" className="os-trend" pathLength={1} />
      </g>
      <rect x="26" y="50" width="68" height="10" rx="2" className="os-dark" />
      {[34, 51, 68, 85].map((cx, k) => (
        <path key={cx} d={`M${cx - 8.5} 60 A8.5 8.5 0 0 0 ${cx + 8.5} 60 Z`} className={k % 2 ? "os-white" : "os-brand"} />
      ))}
      <rect x="30" y="60" width="4" height="28" className="os-dark" />
      <rect x="86" y="60" width="4" height="28" className="os-dark" />
      <rect x="28" y="78" width="64" height="12" rx="2" className="os-dark" />
      <circle cx="42" cy="74" r="5" className="os-mint" />
      <circle cx="54" cy="74" r="5" className="os-brand" />
      <circle cx="66" cy="74" r="5" className="os-mint" />
      <circle cx="78" cy="74" r="5" className="os-brand" />
    </>
  ),
  "consulting-services": (
    <>
      <g className="os-a-pop">
        <rect x="48" y="22" width="28" height="18" rx="7" className="os-white os-edge" />
        <path d="M56 40 L54 47 L62 40" className="os-white os-edge" />
        {[56, 62, 68].map((cx) => <circle key={cx} cx={cx} cy="31" r="2.2" className="os-brand" />)}
      </g>
      <Person x={28} y={50} tone="brand" />
      <Person x={92} y={48} tone="dark" />
      <rect x="46" y="62" width="28" height="9" rx="1.5" className="os-white os-edge" />
      <path d="M50 66 H66" className="os-ink" />
      <rect x="34" y="70" width="52" height="6" rx="2" className="os-dark" />
      <path d="M42 76 V92 M78 76 V92" className="os-leg" />
    </>
  ),
  "capacity-development": (
    <>
      <rect x="20" y="22" width="60" height="36" rx="3" className="os-dark" />
      <path d="M28 32 H58 M28 40 H50" className="os-chalk" />
      <g className="os-a-draw">
        <path d="M58 50 L64 44 L70 48 L76 38" className="os-chalk" pathLength={1} />
      </g>
      <Person x={94} y={42} tone="brand" />
      <Person x={36} y={78} tone="dark" s={0.9} />
      <Person x={56} y={80} tone="brand" s={0.9} />
      <Person x={76} y={78} tone="mint" s={0.9} />
    </>
  ),
  "policy-discourse": (
    <>
      <g className="os-a-pop">
        <rect x="18" y="18" width="34" height="20" rx="9" className="os-white os-edge" />
        <path d="M28 38 L26 45 L35 38" className="os-white os-edge" />
        {[28, 35, 42].map((cx) => <circle key={cx} cx={cx} cy="28" r="2.2" className="os-brand" />)}
      </g>
      <g className="os-a-pop is-late">
        <rect x="66" y="14" width="34" height="20" rx="9" className="os-mint" />
        <path d="M86 34 L90 41 L80 34" className="os-mint" />
        {[76, 83, 90].map((cx) => <circle key={cx} cx={cx} cy="24" r="2.2" className="os-dark" />)}
      </g>
      <Person x={46} y={52} tone="dark" s={0.9} />
      <Person x={74} y={52} tone="brand" s={0.9} />
      <Person x={24} y={66} tone="mint" s={0.9} />
      <Person x={96} y={66} tone="dark" s={0.9} />
      <ellipse cx="60" cy="80" rx="32" ry="11" className="os-dark" />
      <ellipse cx="60" cy="77" rx="32" ry="11" className="os-brand" />
    </>
  ),
  "research-publications": (
    <>
      <rect x="26" y="76" width="54" height="11" rx="2" className="os-dark" />
      <rect x="31" y="65" width="52" height="11" rx="2" className="os-brand" />
      <rect x="24" y="54" width="52" height="11" rx="2" className="os-mint" />
      <path d="M30 82 H74 M37 71 H78 M30 60 H70" className="os-page" />
      <g className="os-a-lift">
        <rect x="74" y="26" width="26" height="34" rx="2.5" className="os-white os-edge" />
        <path d="M79 34 H95 M79 40 H91" className="os-ink" />
        <rect x="79" y="48" width="4" height="7" className="os-mint" />
        <rect x="85" y="44" width="4" height="11" className="os-brand" />
        <rect x="91" y="46" width="4" height="9" className="os-dark" />
      </g>
    </>
  ),
  "collaboration-partnerships": (
    <>
      <path d="M60 40 L32 80 M60 40 L88 80 M32 80 H88" className="os-link os-a-flow" />
      {/* university */}
      <path d="M46 34 L60 22 L74 34 Z" className="os-dark" />
      <rect x="48" y="34" width="24" height="16" className="os-white os-edge" />
      <path d="M53 37 V48 M60 37 V48 M67 37 V48" className="os-ink" />
      {/* government hall */}
      <path d="M22 76 A10 10 0 0 1 42 76 Z" className="os-dark" />
      <rect x="20" y="76" width="24" height="14" className="os-white os-edge" />
      <path d="M25 79 V88 M32 79 V88 M39 79 V88" className="os-ink" />
      {/* industry */}
      <rect x="95" y="64" width="5" height="14" className="os-dark" />
      <path d="M76 90 V78 L83 72 V78 L90 72 V78 L97 72 V78 L100 78 V90 Z" className="os-brand" />
      <circle cx="60" cy="66" r="5" className="os-mint" />
    </>
  ),
};

export default function ObjectiveScene({ id, className = "", bare = false }: { id: string; className?: string; bare?: boolean }) {
  return (
    <svg viewBox={bare ? "8 8 104 96" : "0 0 120 120"} className={`os ${className}`} aria-hidden="true">
      {!bare && <circle cx="60" cy="60" r="60" className="os-bg" />}
      <ellipse cx="60" cy="96" rx="40" ry="6" className="os-shadow" />
      {SCENES[id]}
    </svg>
  );
}
