import { aboutText } from "@/content/pages/about";
import { renderAccent } from "@/lib/content/accent";

/*
 * "APRF at a glance" for the About banner: the organisation drawn as one
 * isometric building, read from the ground up:
 *
 *   Vision            flag and beacon on the roof (reached via the mission)
 *   7 Key objectives  top floor, seven lit windows
 *   5 Values          middle floor, five lit windows
 *   3 Core pillars    the portico's three stone columns it stands on
 *
 * Each level is a link to its section further down, lifts on hover/focus,
 * and the building assembles from the ground up on load (CSS only; none
 * with reduced motion).
 *
 * Story mode (the scrollytelling banner): pass `shown` (levels 0–3 that
 * are built so far) and `focus` (the level being talked about). Levels
 * above `shown` wait above the building and drop in as the visitor
 * scrolls; the focused level lights up. Styles: .fs-* in about-story.css.
 */

const CX = 190; // centre line of the building
const LABEL_X = 372; // where the side labels start
type Pt = [number, number];

/** Faces of an isometric box: footprint centre (cx, y), half-width w, height h. */
function box(cx: number, y: number, w: number, h: number) {
  const d = w / 2;
  const L: Pt = [cx - w, y], F: Pt = [cx, y + d], R: Pt = [cx + w, y];
  const up = ([x, yy]: Pt): Pt => [x, yy - h];
  const s = (pts: Pt[]) => pts.map((p) => p.join(",")).join(" ");
  return {
    left: s([L, F, up(F), up(L)]),
    right: s([F, R, up(R), up(F)]),
    top: s([up(L), [cx, y - d - h], up(R), up(F)]),
    L, F, R, h,
  };
}

/** Window on a face (from a to b along the bottom edge), t0..t1 across, v0..v1 up. */
function windowOn(a: Pt, b: Pt, h: number, t0: number, t1: number, v0: number, v1: number) {
  const at = (t: number, v: number) => `${a[0] + (b[0] - a[0]) * t},${a[1] + (b[1] - a[1]) * t - h * v}`;
  return `${at(t0, v0)} ${at(t1, v0)} ${at(t1, v1)} ${at(t0, v1)}`;
}

/** n evenly spaced windows across a face. */
function windows(a: Pt, b: Pt, h: number, n: number) {
  const gap = 1 / n;
  return Array.from({ length: n }, (_, k) => windowOn(a, b, h, k * gap + gap * 0.22, (k + 1) * gap - gap * 0.22, 0.28, 0.76));
}

/** Small isometric column (prism) standing at (x, y). */
function Column({ x, y }: { x: number; y: number }) {
  const c = box(x, y, 10, 62);
  return (
    <g className="fs-col">
      <polygon points={c.left} className="fs-col-l" />
      <polygon points={c.right} className="fs-col-r" />
      <polygon points={c.top} className="fs-col-t" />
    </g>
  );
}

function Label({ y, count, name, from }: { y: number; count?: number; name: string; from: number }) {
  return (
    <>
      <path d={`M${from + 8} ${y} H${LABEL_X - 10}`} className="fs-leader" />
      {count !== undefined && <text x={LABEL_X} y={y + 10} className="fs-count">{count}</text>}
      <text x={count !== undefined ? LABEL_X + 34 : LABEL_X} y={y + 6} className="fs-name">{name}</text>
    </>
  );
}

/** Story levels, bottom up: pillars 0, values 1, objectives 2, vision 3. */
export default function AprfBuilding({
  shown,
  focus = -1,
  caption = true,
  captionText = aboutText.hero.buildingCaption,
}: {
  shown?: number;
  focus?: number;
  caption?: boolean;
  /** the caption sentence; *starred* words are bold */
  captionText?: string;
} = {}) {
  const story = shown !== undefined;
  // levels not built yet are hidden from keyboard and screen readers
  const away = (level: number) => (story && level > shown ? { tabIndex: -1, "aria-hidden": true as const } : {});
  const layer = (level: number, name: string) =>
    `fs-layer is-${name}${story && level > shown ? " is-waiting" : ""}${level === focus ? " is-focus" : ""}`;
  // levels, bottom up
  const plinth = box(CX, 392, 128, 12);
  const floorG = 380; // portico floor
  const core = box(CX, floorG - 10, 62, 58); // recessed wall behind the columns
  const ceiling = box(CX, floorG - 62, 114, 10);
  const values = box(CX, floorG - 72, 102, 56);
  const ledge = box(CX, floorG - 128, 108, 6);
  const objectives = box(CX, floorG - 134, 88, 50);
  const roof = box(CX, floorG - 184, 96, 7);
  const roofTop = floorG - 184 - 7;

  // the three pillars stand along the front edges of the portico
  const pw = 104, pd = pw / 2;
  const cols: Pt[] = [
    [CX - pw / 2, floorG + pd / 2],
    [CX + pw / 2, floorG + pd / 2],
    [CX, floorG + pd], // front column last, so it overlaps the others
  ];

  return (
    <figure className={`fs${story ? " is-story" : ""}`} aria-labelledby={caption ? "fs-caption" : undefined} aria-label={caption ? undefined : "APRF at a glance"}>
      <svg viewBox="0 40 560 440" className="fs-svg" role="group" aria-label="APRF at a glance">
        <defs>
          <radialGradient id="fs-beacon">
            <stop offset="0" stopColor="#71d49b" stopOpacity=".55" />
            <stop offset="1" stopColor="#71d49b" stopOpacity="0" />
          </radialGradient>
        </defs>
        <ellipse cx={CX} cy={452} rx={170} ry={22} className="fs-shadow" />

        {/* 3 core pillars: plinth, back wall, three columns, ceiling */}
        <a href="#core-pillars" className={layer(0, "pillars")} {...away(0)} style={{ ["--i" as string]: 0 }} aria-label="Core pillars: go to section">
          <polygon points={plinth.left} className="fs-side-l" />
          <polygon points={plinth.right} className="fs-side-r" />
          <polygon points={plinth.top} className="fs-top is-floor" />
          <polygon points={core.left} className="fs-core-l" />
          <polygon points={core.right} className="fs-core-r" />
          {cols.map(([x, y]) => (
            <Column key={x} x={x} y={y} />
          ))}
          <polygon points={ceiling.left} className="fs-side-l" />
          <polygon points={ceiling.right} className="fs-side-r" />
          <Label y={floorG - 24} name="Core pillars" from={plinth.R[0]} />
        </a>

        {/* 5 values: middle floor */}
        <a href="#values" className={layer(1, "values")} {...away(1)} style={{ ["--i" as string]: 1 }} aria-label="Values: go to section">
          <polygon points={values.left} className="fs-side-l" />
          <polygon points={values.right} className="fs-side-r" />
          {windows(values.L, values.F, values.h, 3).map((w, k) => <polygon key={`l${k}`} points={w} className="fs-window" />)}
          {windows(values.F, values.R, values.h, 2).map((w, k) => <polygon key={`r${k}`} points={w} className="fs-window is-r" />)}
          <polygon points={ledge.left} className="fs-side-l" />
          <polygon points={ledge.right} className="fs-side-r" />
          <polygon points={ledge.top} className="fs-top" />
          <Label y={floorG - 100} name="Values" from={values.R[0]} />
        </a>

        {/* 7 objectives: top floor and roof */}
        <a href="#objectives" className={layer(2, "objectives")} {...away(2)} style={{ ["--i" as string]: 2 }} aria-label="Key objectives: go to section">
          <polygon points={objectives.left} className="fs-side-l" />
          <polygon points={objectives.right} className="fs-side-r" />
          {windows(objectives.L, objectives.F, objectives.h, 4).map((w, k) => <polygon key={`l${k}`} points={w} className="fs-window" />)}
          {windows(objectives.F, objectives.R, objectives.h, 3).map((w, k) => <polygon key={`r${k}`} points={w} className="fs-window is-r" />)}
          <polygon points={roof.left} className="fs-side-l" />
          <polygon points={roof.right} className="fs-side-r" />
          <polygon points={roof.top} className="fs-top is-roof" />
          <Label y={floorG - 160} name="Key objectives" from={objectives.R[0]} />
        </a>

        {/* vision: flag and beacon on the roof */}
        <a href="#mission" className={layer(3, "vision")} {...away(3)} style={{ ["--i" as string]: 3 }} aria-label="Mission and vision: go to section">
          <circle cx={CX} cy={roofTop - 58} r={44} fill="url(#fs-beacon)" className="fs-beacon" />
          <path d={`M${CX} ${roofTop} V${roofTop - 82}`} className="fs-pole" />
          <path d={`M${CX} ${roofTop - 82} L${CX + 30} ${roofTop - 72} L${CX} ${roofTop - 62} Z`} className="fs-flag" />
          <path d={`M${CX + 36} ${roofTop - 72} H${LABEL_X - 10}`} className="fs-leader" />
          <text x={LABEL_X} y={roofTop - 74} className="fs-name is-vision">Vision</text>
          <text x={LABEL_X} y={roofTop - 54} className="fs-sub">via our mission</text>
        </a>
      </svg>
      {caption && (
      <figcaption id="fs-caption" className="fs-caption">
        {renderAccent(captionText, (s, k) => <b key={k}>{s}</b>)}
      </figcaption>
      )}
    </figure>
  );
}
