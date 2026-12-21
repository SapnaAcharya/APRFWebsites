/*
 * Three window scenes for "Understanding Environmental Sustainability"
 * (EnvironmentalValley): Climate Action, Green Economy, and Pollution Control
 * and Waste Management. Each stands on the same riverbank, so the panels
 * read as one valley with the river (drawn in HTML below them) running
 * through all three.
 * Decorative only (aria-hidden); the official area title sits above each.
 * Parts with an ev-* class move gently once the panel is lit (styles in
 * src/app/policy-research/environmental/environmental-story.css).
 */
import { AREA_ICONS, type AreaIconKey } from "../areaRegistry";
const C = {
  sky: "#edf5ef",
  bank: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
  water: "#5bb6e6",
  cloud: "#cdd9d2",
  stone: "#a9bdb1",
  panel: "#24506a",
};

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 240 150" className="ev-scene" aria-hidden="true" focusable="false">
      <rect width="240" height="150" fill={C.sky} />
      <path d="M0 118 Q 60 100 120 114 T 240 108 V132 H0 Z" fill="#dcefe2" />
      {children}
      {/* riverbank: the river strip under all three panels continues below it */}
      <rect y="132" width="240" height="18" fill={C.bank} />
    </svg>
  );
}

function Pine({ x, h = 1 }: { x: number; h?: number }) {
  return (
    <g>
      <rect x={x - 2} y={132 - 12 * h} width="4" height={12 * h} fill={C.dark} />
      <path d={`M${x} ${132 - 52 * h} L${x + 14 * h} ${132 - 12 * h} H${x - 14 * h} Z`} fill={C.green} />
    </g>
  );
}

/* 01 Climate Action: rain clouds, the sun breaking through, forest and a protected riverbank */
export function ClimateScene() {
  const rays = [0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
    const r = (a * Math.PI) / 180;
    const p = (d: number) => `${Math.round(196 + d * Math.cos(r))} ${Math.round(36 + d * Math.sin(r))}`;
    return `M${p(18)} L${p(25)}`;
  });
  return (
    <Scene>
      <g className="ev-rays">
        {rays.map((d) => (
          <path key={d} d={d} stroke={C.sun} strokeWidth="3" strokeLinecap="round" />
        ))}
      </g>
      <circle cx="196" cy="36" r="14" fill={C.sun} />
      <g className="ev-cloud">
        <circle cx="62" cy="38" r="14" fill={C.cloud} />
        <circle cx="82" cy="30" r="18" fill={C.cloud} />
        <circle cx="102" cy="40" r="13" fill={C.cloud} />
        <rect x="50" y="38" width="64" height="14" rx="7" fill={C.cloud} />
      </g>
      <g className="ev-rain">
        {[60, 74, 88, 102].map((x) => (
          <path key={x} d={`M${x} 58 L${x - 3} 68`} stroke={C.water} strokeWidth="2.5" strokeLinecap="round" />
        ))}
      </g>
      <Pine x={30} h={1.05} />
      <Pine x={56} h={0.85} />
      <Pine x={82} h={1.15} />
      <rect x="128" y="112" width="4" height="20" fill={C.dark} />
      <circle cx="130" cy="104" r="14" fill={C.mint} />
      {/* stone embankment protecting the bank */}
      {[160, 180, 200, 220].map((x, i) => (
        <rect key={x} x={x} y={i % 2 ? 118 : 122} width="18" height={i % 2 ? 14 : 10} rx="2" fill={C.stone} stroke={C.dark} strokeWidth="1.5" />
      ))}
    </Scene>
  );
}

/* 02 Green Economy: a wind turbine, a solar array and a local market */
export function GreenEconomyScene() {
  return (
    <Scene>
      <path d="M54 132 L57 52 H59 L62 132 Z" fill={C.white} stroke={C.dark} strokeWidth="1.5" />
      <g className="ev-blades" style={{ transformOrigin: "58px 50px" }}>
        {[-90, 30, 150].map((a) => {
          const r = (a * Math.PI) / 180;
          return (
            <path
              key={a}
              d={`M58 50 L${Math.round(58 + 28 * Math.cos(r))} ${Math.round(50 + 28 * Math.sin(r))}`}
              stroke={C.dark}
              strokeWidth="4"
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle cx="58" cy="50" r="4.5" fill={C.green} />
      {[90, 128].map((x) => (
        <g key={x}>
          <path d={`M${x + 8} 118 V130 M${x + 26} 112 V130`} stroke={C.dark} strokeWidth="2.5" />
          <path d={`M${x} 118 L${x + 12} 98 H${x + 40} L${x + 28} 118 Z`} fill={C.panel} stroke={C.dark} strokeWidth="1.5" />
          <path d={`M${x + 6} 108 H${x + 34} M${x + 14} 118 L${x + 26} 98`} stroke={C.mint} strokeWidth="1.2" />
          <path className="ev-glint" d={`M${x + 16} 102 L${x + 22} 102 L${x + 18} 108 L${x + 12} 108 Z`} fill={C.white} opacity="0.7" />
        </g>
      ))}
      {/* market stall */}
      <rect x="182" y="96" width="44" height="10" fill={C.green} />
      <path d="M182 106 H226 V110 H182 Z M193 96 V110 M204 96 V110 M215 96 V110" fill={C.white} stroke={C.green} strokeWidth="1" />
      <path d="M186 110 V132 M222 110 V132" stroke={C.dark} strokeWidth="2.5" />
      <rect x="184" y="118" width="40" height="8" rx="2" fill={C.dark} />
      <circle cx="194" cy="115" r="4" fill={C.sun} />
      <circle cx="204" cy="115" r="4" fill={C.green} />
      <circle cx="214" cy="115" r="4" fill={C.sun} />
    </Scene>
  );
}

/* 03 Pollution Control and Waste Management: a recycling centre, sorted bins, clean air */
export function CleanScene() {
  return (
    <Scene>
      <g className="ev-birds">
        <path d="M150 34 q5 -5 10 0 q5 -5 10 0 M176 46 q4 -4 8 0 q4 -4 8 0" fill="none" stroke={C.dark} strokeWidth="2" strokeLinecap="round" />
      </g>
      <rect x="20" y="78" width="86" height="54" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="14" y="70" width="98" height="12" rx="3" fill={C.dark} />
      <circle cx="63" cy="104" r="15" fill={C.green} />
      <g className="ev-cycle" style={{ transformOrigin: "63px 104px" }}>
        <path d="M56 98 A9 9 0 0 1 71 99" fill="none" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M71 99 L72 93 M71 99 L66 98" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M70 110 A9 9 0 0 1 55 109" fill="none" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" />
        <path d="M55 109 L54 115 M55 109 L60 110" stroke={C.white} strokeWidth="2.6" strokeLinecap="round" />
      </g>
      <rect x="30" y="118" width="16" height="14" fill={C.green} />
      <rect x="80" y="118" width="16" height="14" fill={C.green} />
      {[
        { x: 124, c: C.green },
        { x: 150, c: C.sun },
        { x: 176, c: C.water },
      ].map(({ x, c }, i) => (
        <g key={x} className={`ev-bin${i === 1 ? " ev-late" : ""}`}>
          <rect x={x} y="106" width="20" height="26" rx="3" fill={c} />
          <rect x={x - 2} y="101" width="24" height="6" rx="2" fill={C.dark} />
          <path d={`M${x + 6} 113 V126 M${x + 14} 113 V126`} stroke={C.white} strokeWidth="1.8" strokeLinecap="round" opacity="0.8" />
        </g>
      ))}
      <rect x="214" y="112" width="4" height="20" fill={C.dark} />
      <circle cx="216" cy="104" r="13" fill={C.green} />
    </Scene>
  );
}

/* An area added in the admin: hills with its icon on a signboard by the river */
export function GenericValleyScene({ icon }: { icon: AreaIconKey }) {
  const Icon = AREA_ICONS[icon];
  return (
    <Scene>
      <path d="M0 118 L50 70 L96 108 L150 60 L240 116 V132 H0 Z" fill={C.mint} opacity="0.6" />
      <circle cx="196" cy="34" r="12" fill={C.sun} />
      <rect x="92" y="62" width="56" height="44" rx="6" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="117" y="106" width="6" height="26" fill={C.dark} />
      <Icon x={106} y={70} width={28} height={28} color={C.green} strokeWidth={2} />
      {[30, 196].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="108" width="4" height="24" fill={C.dark} />
          <circle cx={x} cy="102" r="11" fill={C.green} />
        </g>
      ))}
    </Scene>
  );
}
