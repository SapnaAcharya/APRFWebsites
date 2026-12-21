/*
 * One small flat scene per economic focus area, shown under its official
 * description (EconomicFocusAreas). Decorative only (aria-hidden): no text,
 * numbers or data; the description and diagram beside it carry the meaning.
 * Same palette as PerspectiveIllustrations. Parts with an sc-* class move
 * on hover (styles in economic-story.css).
 */
import { AREA_ICONS, type AreaIconKey } from "../areaRegistry";
const C = {
  bg: "#edf5ef",
  pale: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
  water: "#6cbcd9",
};

/* Ground strip that follows the frame's rounded bottom corners */
const ground = (y: number, x0 = 0, x1 = 320, fill = C.pale) => (
  <path
    d={`M${x0} ${y} H${x1} V${x1 === 320 ? 132 : 150} ${x1 === 320 ? "Q320 150 302 150" : ""} H${x0 === 0 ? 18 : x0} ${x0 === 0 ? "Q0 150 0 132" : `V${y}`}Z`}
    fill={fill}
  />
);

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 150" className="ef-scene" aria-hidden="true" focusable="false">
      <rect width="320" height="150" rx="18" fill={C.bg} />
      {children}
    </svg>
  );
}

/* 01 Fiscal & Monetary Policy: a government building and a central bank,
   with coins between them */
function FiscalMonetaryScene() {
  return (
    <Frame>
      {ground(122)}
      <path className="sc-line" d="M132 46 Q146 30 160 40 T188 36" fill="none" stroke={C.mint} strokeWidth="4" strokeLinecap="round" />
      {/* Government building */}
      <path d="M28 58 L75 34 L122 58Z" fill={C.dark} />
      <rect x="32" y="58" width="86" height="6" fill={C.dark} />
      <g fill={C.green}>
        {[38, 54, 70, 86, 102].map((x) => (
          <rect key={x} x={x} y="66" width="9" height="46" rx="1.5" />
        ))}
      </g>
      <rect x="28" y="112" width="94" height="10" rx="2" fill={C.dark} />
      {/* Coin stacks */}
      <g className="sc-coins" fill={C.sun} stroke={C.dark} strokeOpacity="0.25" strokeWidth="1">
        {[116, 108, 100].map((y) => <rect key={y} x="140" y={y} width="22" height="7" rx="3.5" />)}
      </g>
      <g className="sc-coins" fill={C.sun} stroke={C.dark} strokeOpacity="0.25" strokeWidth="1">
        {[116, 108, 100, 92, 84].map((y) => <rect key={y} x="166" y={y} width="22" height="7" rx="3.5" />)}
      </g>
      {/* Central bank */}
      <rect x="198" y="52" width="96" height="10" rx="3" fill={C.dark} />
      <rect x="204" y="62" width="84" height="60" fill={C.green} />
      <circle className="sc-emblem" cx="246" cy="84" r="13" fill={C.sun} />
      <circle cx="246" cy="84" r="7" fill="none" stroke={C.dark} strokeWidth="2.5" />
      <rect x="238" y="102" width="16" height="20" rx="3" fill={C.dark} />
    </Frame>
  );
}

/* 02 Industrial, Investment & Trade Policy: a factory, a dock crane and a
   container ship */
function IndustryTradeScene() {
  return (
    <Frame>
      {ground(112, 0, 178)}
      {ground(116, 178, 320, "#cfe8f1")}
      <path d="M182 132 q8 -5 16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0 t16 0" fill="none" stroke={C.white} strokeWidth="2" strokeLinecap="round" opacity="0.8" />
      {/* Factory */}
      <g className="sc-smoke" fill={C.pale}>
        <circle cx="106" cy="36" r="6" />
        <circle cx="116" cy="28" r="8" />
        <circle cx="128" cy="32" r="6" />
      </g>
      <rect x="100" y="42" width="12" height="70" rx="2" fill={C.dark} />
      <path d="M18 112 V78 L42 64 V78 L66 64 V78 L92 64 V112Z" fill={C.green} />
      <rect x="92" y="84" width="40" height="28" fill={C.dark} />
      <g fill={C.mint}>
        <rect x="26" y="88" width="11" height="9" rx="2" />
        <rect x="46" y="88" width="11" height="9" rx="2" />
        <rect x="66" y="88" width="11" height="9" rx="2" />
        <rect x="100" y="92" width="9" height="8" rx="2" />
        <rect x="115" y="92" width="9" height="8" rx="2" />
      </g>
      {/* Crane */}
      <path d="M156 112 V34 H210" fill="none" stroke={C.dark} strokeWidth="4" strokeLinejoin="round" />
      <path d="M156 50 L174 34" stroke={C.dark} strokeWidth="2.5" />
      <g className="sc-hook">
        <path d="M200 34 V54" stroke={C.dark} strokeWidth="2" />
        <rect x="191" y="54" width="18" height="10" rx="1.5" fill={C.sun} />
      </g>
      {/* Container ship */}
      <g className="sc-ship">
        <g>
          <rect x="222" y="74" width="18" height="14" rx="1.5" fill={C.mint} />
          <rect x="242" y="74" width="18" height="14" rx="1.5" fill={C.green} />
          <rect x="212" y="88" width="18" height="14" rx="1.5" fill={C.green} />
          <rect x="232" y="88" width="18" height="14" rx="1.5" fill={C.sun} />
          <rect x="252" y="88" width="18" height="14" rx="1.5" fill={C.mint} />
          <rect x="272" y="88" width="18" height="14" rx="1.5" fill={C.green} />
        </g>
        <path d="M200 102 H302 L290 122 H212Z" fill={C.dark} />
      </g>
    </Frame>
  );
}

/* 03 Labor, Employment & Migration Policy: a home in the hills, a flight
   abroad, and money flowing back */
function LaborMigrationScene() {
  return (
    <Frame>
      <path d="M0 104 L38 60 L64 86 L94 62 L138 112 H0Z" fill={C.mint} />
      <path d="M94 62 L104 73 L98 71 L93 75 L87 69Z" fill={C.white} />
      <path d="M38 60 L46 69 L41 67 L36 71 L32 66Z" fill={C.white} />
      {ground(116)}
      {/* Home */}
      <path d="M34 98 L56 82 L78 98Z" fill={C.dark} />
      <rect x="39" y="97" width="34" height="19" fill={C.green} />
      <rect x="52" y="103" width="8" height="13" rx="1" fill={C.dark} />
      {/* Abroad */}
      <rect x="222" y="68" width="22" height="48" fill={C.dark} />
      <rect x="248" y="52" width="20" height="64" fill={C.green} />
      <rect x="272" y="76" width="26" height="40" fill={C.dark} />
      <g fill={C.mint}>
        {[76, 88, 100].map((y) => <rect key={`a${y}`} x="228" y={y} width="10" height="5" rx="1" />)}
        {[60, 72, 84, 96].map((y) => <rect key={`b${y}`} x="253" y={y} width="10" height="5" rx="1" />)}
        {[84, 96].map((y) => <rect key={`c${y}`} x="279" y={y} width="12" height="5" rx="1" />)}
      </g>
      {/* Outbound flight */}
      <path className="sc-route" d="M80 80 Q158 0 232 58" fill="none" stroke={C.green} strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round" />
      <g transform="translate(156 32) rotate(8)">
        <g className="sc-plane" fill={C.dark}>
          <path d="M-16 -2.5 H13 Q19 0 13 2.5 H-16Z" />
          <path d="M-3 -2 L-9 -13 L-4 -13 L6 -2Z" />
          <path d="M-3 2 L-9 13 L-4 13 L6 2Z" />
          <path d="M-16 -2 L-20 -9 L-16 -9 L-11 -2Z" />
        </g>
      </g>
      {/* Remittances flowing home */}
      <path d="M214 134 H90" fill="none" stroke={C.sun} strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round" />
      <path d="M88 134 l9 -5.5 v11Z" fill={C.sun} />
      <g className="sc-remit">
        <circle cx="176" cy="134" r="7" fill={C.sun} stroke={C.dark} strokeWidth="1.5" />
        <circle cx="176" cy="134" r="3" fill="none" stroke={C.dark} strokeWidth="1.2" />
      </g>
    </Frame>
  );
}

/* 04 Digital Economy & Innovation Policy: a phone wallet and a laptop,
   linked through the cloud */
function DigitalEconomyScene() {
  return (
    <Frame>
      {/* Links */}
      <g className="sc-link" fill="none" stroke={C.green} strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round">
        <path d="M88 70 Q110 56 134 58" />
        <path d="M190 60 Q210 60 222 70" />
        <path d="M88 110 H206" />
      </g>
      <circle className="sc-node" cx="130" cy="110" r="5" fill={C.green} />
      <circle className="sc-node" cx="164" cy="110" r="5" fill={C.green} />
      {/* Cloud */}
      <path d="M134 68 a12 12 0 0 1 4 -23 a17 17 0 0 1 32 -6 a14 14 0 0 1 20 13 a9 9 0 0 1 -2 16Z" fill={C.white} stroke={C.pale} strokeWidth="2" />
      {/* Phone wallet */}
      <rect x="40" y="36" width="48" height="88" rx="9" fill={C.dark} />
      <rect x="45" y="46" width="38" height="66" rx="3" fill={C.green} />
      <rect className="sc-card" x="50" y="54" width="28" height="18" rx="3" fill={C.sun} />
      <rect x="50" y="80" width="28" height="4" rx="2" fill={C.mint} />
      <rect x="50" y="88" width="19" height="4" rx="2" fill={C.mint} />
      <rect x="58" y="116" width="12" height="3" rx="1.5" fill={C.mint} />
      {/* Laptop */}
      <rect x="212" y="62" width="82" height="52" rx="5" fill={C.dark} />
      <rect x="217" y="67" width="72" height="42" rx="3" fill={C.green} />
      <g fill={C.mint}>
        <rect x="226" y="94" width="8" height="10" rx="1.5" />
        <rect x="238" y="88" width="8" height="16" rx="1.5" />
        <rect x="250" y="82" width="8" height="22" rx="1.5" />
        <rect x="262" y="76" width="8" height="28" rx="1.5" />
      </g>
      <path d="M202 114 H304 L298 122 H208Z" fill={C.green} />
    </Frame>
  );
}

/* 05 Fiscal Federalism: one federal building, provincial buildings below,
   local houses below those, linked by transfers (schematic, not a count) */
function FiscalFederalismScene() {
  const house = (x: number) => (
    <g key={x}>
      <path d={`M${x - 14} 128 L${x} 117 L${x + 14} 128Z`} fill={C.dark} />
      <rect x={x - 11} y="127" width="22" height="14" fill={C.mint} />
    </g>
  );
  const province = (x: number) => (
    <g key={x}>
      <rect x={x - 26} y="80" width="52" height="6" rx="2" fill={C.dark} />
      <rect x={x - 22} y="86" width="44" height="24" fill={C.green} />
      <rect x={x - 5} y="96" width="10" height="14" rx="1.5" fill={C.dark} />
    </g>
  );
  return (
    <Frame>
      <g className="sc-flow" fill="none" stroke={C.green} strokeWidth="2.2" strokeDasharray="7 7" strokeLinecap="round">
        <path d="M148 70 L96 82" />
        <path d="M172 70 L224 82" />
        <path d="M84 110 L54 118" />
        <path d="M108 110 L132 118" />
        <path d="M212 110 L188 118" />
        <path d="M236 110 L266 118" />
      </g>
      {/* Federal */}
      <path d="M126 40 L160 20 L194 40Z" fill={C.dark} />
      <rect x="130" y="40" width="60" height="26" fill={C.green} />
      <g fill={C.mint}>
        {[138, 151, 164, 177].map((x) => <rect key={x} x={x} y="44" width="6" height="20" rx="1" />)}
      </g>
      <rect x="126" y="66" width="68" height="5" rx="2" fill={C.dark} />
      {province(96)}
      {province(224)}
      {[50, 134, 186, 270].map(house)}
    </Frame>
  );
}

/* An area added in the admin: its icon in a medallion over a small town
   (same frame and palette as the scenes above) */
function GenericScene({ icon }: { icon: AreaIconKey }) {
  const Icon = AREA_ICONS[icon];
  return (
    <Frame>
      {ground(122)}
      <path className="sc-line" d="M40 52 Q70 34 100 46" fill="none" stroke={C.mint} strokeWidth="4" strokeLinecap="round" />
      <path className="sc-line" d="M220 46 Q250 34 280 52" fill="none" stroke={C.mint} strokeWidth="4" strokeLinecap="round" />
      {[34, 70, 230, 266].map((x, i) => (
        <g key={x}>
          <rect x={x} y={i % 2 ? 88 : 80} width="26" height={i % 2 ? 34 : 42} rx="2" fill={i % 2 ? C.green : C.dark} />
          <rect x={x + 7} y={i % 2 ? 96 : 88} width="12" height="8" rx="1" fill={C.mint} />
        </g>
      ))}
      <circle cx="160" cy="76" r="42" fill={C.white} />
      <circle cx="160" cy="76" r="42" fill="none" stroke={C.mint} strokeWidth="4" />
      <Icon x={136} y={52} width={48} height={48} color={C.green} strokeWidth={1.7} />
    </Frame>
  );
}

const SCENES = [FiscalMonetaryScene, IndustryTradeScene, LaborMigrationScene, DigitalEconomyScene, FiscalFederalismScene];

/** The original area's own scene (index), or a generic one with its icon. */
export default function FocusAreaScene({ index, icon }: { index: number | null; icon: AreaIconKey }) {
  const Scene = index === null ? undefined : SCENES[index];
  return Scene ? <Scene /> : <GenericScene icon={icon} />;
}
