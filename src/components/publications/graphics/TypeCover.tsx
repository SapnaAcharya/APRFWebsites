import type { CoverShape } from "./publicationTypes";

/*
 * A small line drawing of what each publication type looks like as an
 * object (a slim brief, a bound journal, a newsletter...). Decorative only:
 * it carries no titles, dates or other content.
 * Colours come from the family: --fam-ink and --fam-soft (see graphics.css).
 */

const page = "tc-page";
const ink = "tc-ink";
const soft = "tc-soft";
const line = "tc-line";

function Lines({ x, y, w, n, gap = 7 }: { x: number; y: number; w: number; n: number; gap?: number }) {
  return (
    <>
      {Array.from({ length: n }, (_, i) => (
        <line
          key={i}
          className={line}
          x1={x}
          x2={x + (i === n - 1 ? w * 0.6 : w)}
          y1={y + i * gap}
          y2={y + i * gap}
        />
      ))}
    </>
  );
}

function Shape({ shape }: { shape: CoverShape }) {
  switch (shape) {
    case "brief":
      /* a slim folded two-panel sheet */
      return (
        <>
          <path className={page} d="M22 14 H50 V94 H22 Z" />
          <path className={soft} d="M50 18 L64 14 V90 L50 94 Z" />
          <rect className={ink} x="27" y="22" width="18" height="5" rx="1" />
          <Lines x={27} y={36} w={18} n={6} />
        </>
      );
    case "article":
      /* a single page with a headline and two text columns */
      return (
        <>
          <rect className={page} x="16" y="10" width="48" height="84" rx="2" />
          <rect className={ink} x="22" y="17" width="30" height="5" rx="1" />
          <rect className={soft} x="22" y="27" width="36" height="16" rx="1" />
          <Lines x={22} y={50} w={15} n={6} />
          <Lines x={43} y={50} w={15} n={6} />
        </>
      );
    case "journal":
      /* a bound volume with a spine and a title band */
      return (
        <>
          <rect className={soft} x="20" y="12" width="46" height="82" rx="2" />
          <rect className={ink} x="14" y="10" width="10" height="84" rx="2" />
          <rect className={page} x="24" y="10" width="42" height="84" rx="2" />
          <rect className={ink} x="30" y="26" width="30" height="12" rx="1" />
          <line className={line} x1="30" x2="60" y1="48" y2="48" />
          <line className={line} x1="30" x2="50" y1="55" y2="55" />
          <circle className={soft} cx="45" cy="76" r="7" />
        </>
      );
    case "report":
      /* a thick document with a chart on the cover */
      return (
        <>
          <rect className={soft} x="24" y="16" width="46" height="80" rx="2" />
          <rect className={soft} x="20" y="13" width="46" height="80" rx="2" />
          <rect className={page} x="16" y="10" width="46" height="80" rx="2" />
          <rect className={ink} x="22" y="17" width="26" height="5" rx="1" />
          <Lines x={22} y={30} w={30} n={2} />
          <rect className={soft} x="24" y="62" width="6" height="18" />
          <rect className={ink} x="33" y="54" width="6" height="26" />
          <rect className={soft} x="42" y="66" width="6" height="14" />
          <line className={line} x1="22" x2="54" y1="80" y2="80" />
        </>
      );
    case "review":
      /* several stacked papers under a magnifying glass */
      return (
        <>
          <rect className={soft} x="28" y="8" width="38" height="56" rx="2" transform="rotate(8 47 36)" />
          <rect className={soft} x="20" y="12" width="38" height="56" rx="2" transform="rotate(-6 39 40)" />
          <rect className={page} x="22" y="20" width="38" height="56" rx="2" />
          <Lines x={28} y={30} w={26} n={5} />
          <circle className={page} cx="56" cy="76" r="11" />
          <circle className={soft} cx="56" cy="76" r="7" />
          <line className={ink} x1="64" y1="84" x2="71" y2="91" strokeWidth="4" strokeLinecap="round" />
        </>
      );
    case "recommendation":
      /* a page with a checklist */
      return (
        <>
          <rect className={page} x="16" y="10" width="48" height="84" rx="2" />
          <rect className={ink} x="22" y="17" width="28" height="5" rx="1" />
          {[32, 48, 64, 80].map((y) => (
            <g key={y}>
              <rect className={soft} x="22" y={y - 4} width="8" height="8" rx="1.5" />
              <path className={ink + " tc-tick"} d={`M23.5 ${y} l2 2 l3.5 -4`} />
              <line className={line} x1="34" x2="58" y1={y} y2={y} />
            </g>
          ))}
        </>
      );
    case "opinion":
      /* a page with a large quote mark */
      return (
        <>
          <rect className={page} x="16" y="10" width="48" height="84" rx="2" />
          <path
            className={ink}
            d="M24 40 q0 -12 10 -14 v5 q-5 2 -5 7 h5 v10 h-10 Z M40 40 q0 -12 10 -14 v5 q-5 2 -5 7 h5 v10 h-10 Z"
          />
          <Lines x={24} y={62} w={32} n={4} />
        </>
      );
    case "perspective":
      /* a page with a lens: looking at an issue from different angles */
      return (
        <>
          <rect className={page} x="16" y="10" width="48" height="84" rx="2" />
          <circle className={soft} cx="40" cy="38" r="15" />
          <path className={ink} d="M25 38 q15 -14 30 0 q-15 14 -30 0 Z" />
          <circle className={page} cx="40" cy="38" r="5" />
          <Lines x={24} y={66} w={32} n={4} />
        </>
      );
    case "bulletin":
      /* a newsletter: masthead and columns */
      return (
        <>
          <rect className={page} x="14" y="10" width="52" height="84" rx="2" />
          <rect className={ink} x="14" y="10" width="52" height="14" rx="2" />
          <line className="tc-line tc-line-light" x1="20" x2="44" y1="17" y2="17" />
          <rect className={soft} x="20" y="30" width="40" height="18" rx="1" />
          <Lines x={20} y={56} w={17} n={5} />
          <Lines x={43} y={56} w={17} n={5} />
        </>
      );
    case "study":
      /* a study report with a blog card in front */
      return (
        <>
          <rect className={page} x="12" y="8" width="42" height="70" rx="2" />
          <rect className={ink} x="18" y="15" width="24" height="5" rx="1" />
          <Lines x={18} y={28} w={30} n={4} />
          <rect className={page} x="36" y="50" width="34" height="44" rx="3" />
          <rect className={soft} x="40" y="54" width="26" height="14" rx="2" />
          <Lines x={40} y={76} w={26} n={3} gap={6} />
        </>
      );
  }
}

export default function TypeCover({
  shape,
  className = "",
}: {
  shape: CoverShape;
  className?: string;
}) {
  return (
    <svg
      className={`type-cover ${className}`}
      viewBox="0 0 80 104"
      aria-hidden="true"
      focusable="false"
    >
      <Shape shape={shape} />
    </svg>
  );
}
