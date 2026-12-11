/*
 * One small scene per research stage for Our Research Journey
 * (EnvironmentalResearchJourney): spotting environmental challenges in a
 * landscape, gathering environmental evidence, examining national and
 * international policy, an idea taking root, and a dialogue around a growing
 * sapling. Decorative only (aria-hidden); the stage card beside each says
 * what it means. Parts with an ej-* class move on hover (styles in
 * src/app/policy-research/environmental/environmental-story.css).
 */
const C = {
  bg: "#edf5ef",
  hill: "#dcefe2",
  pale: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
  water: "#5bb6e6",
  smoke: "#b9c4be",
  wood: "#c79a3a",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 190" className="ej-scene" aria-hidden="true" focusable="false">
      <rect width="320" height="190" fill={C.bg} />
      <rect y="150" width="320" height="40" fill={C.pale} />
      {children}
    </svg>
  );
}

function Question({ x, y }: { x: number; y: number }) {
  return (
    <g className="ej-q">
      <circle cx={x} cy={y} r="13" fill={C.white} stroke={C.green} strokeWidth="2" />
      <text x={x} y={y + 6} textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="16" fontWeight="700" fill={C.green}>
        ?
      </text>
    </g>
  );
}

/* 01 Identify challenges: a smoking chimney, a river, felled trees, each questioned */
function Identify() {
  return (
    <Frame>
      <path d="M0 122 Q 80 92 160 118 T 320 110 V150 H0 Z" fill={C.hill} />
      <path d="M150 150 C 172 160, 128 174, 158 190 L 204 190 C 174 174, 214 160, 192 150 Z" fill={C.water} opacity="0.75" />
      <rect x="28" y="102" width="56" height="48" fill={C.dark} />
      <path d="M28 102 L44 92 V102 M44 102 L60 92 V102" fill={C.dark} />
      <rect x="66" y="72" width="12" height="32" fill={C.dark} />
      <rect x="36" y="116" width="10" height="10" fill={C.sun} />
      <rect x="54" y="116" width="10" height="10" fill={C.sun} />
      <g className="ej-smoke">
        <circle cx="72" cy="62" r="6" fill={C.smoke} />
        <circle cx="80" cy="50" r="8" fill={C.smoke} />
        <circle cx="93" cy="40" r="9" fill={C.smoke} />
      </g>
      <rect x="230" y="138" width="11" height="12" rx="2" fill={C.wood} />
      <rect x="250" y="140" width="11" height="10" rx="2" fill={C.wood} />
      <rect x="282" y="120" width="6" height="30" fill={C.dark} />
      <circle cx="285" cy="110" r="16" fill={C.green} />
      <Question x={120} y={78} />
      <Question x={182} y={126} />
      <Question x={246} y={112} />
      <g className="ej-mag">
        <circle cx="282" cy="40" r="13" fill={C.white} fillOpacity="0.5" stroke={C.dark} strokeWidth="4" />
        <path d="M291 49 L303 61" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* 02 Gather evidence: field notes, a climate trend, a thermometer and reports */
function Gather() {
  return (
    <Frame>
      <rect x="26" y="40" width="70" height="104" rx="6" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="48" y="33" width="26" height="12" rx="3" fill={C.dark} />
      {[66, 92, 118].map((y) => (
        <g key={y}>
          <rect x="36" y={y - 6} width="11" height="11" rx="2" fill="none" stroke={C.green} strokeWidth="2" />
          <path className="ej-check" d={`M38 ${y} L41 ${y + 3} L46 ${y - 3}`} fill="none" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M54 ${y} H86`} stroke={C.pale} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <rect x="112" y="48" width="96" height="88" rx="8" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <path d="M124 122 H196 M124 60 V122" stroke={C.dark} strokeWidth="2" />
      <polyline className="ej-chart" points="130,112 146,104 160,108 174,90 190,80" fill="none" stroke={C.green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="190" cy="80" r="4" fill={C.sun} />
      <rect x="226" y="46" width="16" height="76" rx="8" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect className="ej-mercury" x="231" y="72" width="6" height="52" rx="3" fill={C.sun} />
      <circle cx="234" cy="128" r="12" fill={C.sun} stroke={C.dark} strokeWidth="2.5" />
      <rect x="258" y="138" width="44" height="12" rx="2" fill={C.green} />
      <rect x="262" y="126" width="38" height="12" rx="2" fill={C.sun} />
      <rect x="256" y="114" width="42" height="12" rx="2" fill={C.mint} />
      <path className="ej-leaf" d="M284 112 C 276 102 280 92 292 90 C 294 100 292 108 284 112 Z" fill={C.green} />
    </Frame>
  );
}

function Institution({ x, y }: { x: number; y: number }) {
  return (
    <g>
      <path d={`M${x - 22} ${y - 8} L${x} ${y - 22} L${x + 22} ${y - 8} Z`} fill={C.dark} />
      <path d={`M${x - 13} ${y - 6} V${y + 14} M${x} ${y - 6} V${y + 14} M${x + 13} ${y - 6} V${y + 14}`} stroke={C.green} strokeWidth="5" />
      <rect x={x - 22} y={y + 14} width="44" height="6" rx="1.5" fill={C.dark} />
    </g>
  );
}

/* 03 Analyse the policy context: a policy under review, national institutions and the wider world */
function Analyse() {
  return (
    <Frame>
      <path className="ej-link" d="M74 58 L116 72 M74 126 L116 112 M204 92 L242 92" stroke={C.green} strokeWidth="2" strokeDasharray="6 6" />
      <Institution x={50} y={58} />
      <Institution x={50} y={126} />
      <g className="ej-globe">
        <circle cx="268" cy="92" r="24" fill="#dff1fb" stroke={C.dark} strokeWidth="2.5" />
        <path d="M256 78 C 264 76 270 84 264 90 C 258 94 252 88 256 78 Z M272 96 C 282 92 288 100 282 108 C 276 112 270 104 272 96 Z" fill={C.green} />
        <ellipse cx="268" cy="92" rx="11" ry="24" fill="none" stroke={C.dark} strokeWidth="1.5" />
        <path d="M244 92 H292" stroke={C.dark} strokeWidth="1.5" />
      </g>
      <rect x="116" y="32" width="88" height="114" rx="6" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="128" y="44" width="62" height="9" rx="2" fill={C.green} />
      {[66, 78, 90, 102, 114, 126].map((y, i) => (
        <path key={y} d={`M128 ${y} H${i % 3 === 2 ? 168 : 190}`} stroke={C.pale} strokeWidth="4" strokeLinecap="round" />
      ))}
      <g className="ej-mag">
        <circle cx="178" cy="98" r="18" fill={C.white} fillOpacity="0.35" stroke={C.dark} strokeWidth="5" />
        <path d="M191 111 L205 125" stroke={C.dark} strokeWidth="6" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* 04 Develop insights: evidence and analysis on either side, an idea with a leaf at its heart */
function Insight() {
  const rays = [-160, -125, -90, -55, -20].map((a) => {
    const r = (a * Math.PI) / 180;
    const p = (d: number) => `${Math.round(160 + d * Math.cos(r))} ${Math.round(66 + d * Math.sin(r))}`;
    return `M${p(36)} L${p(48)}`;
  });
  return (
    <Frame>
      <rect x="26" y="88" width="76" height="56" rx="7" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <polyline points="36,130 52,116 66,122 90,100" fill="none" stroke={C.green} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="218" y="88" width="76" height="56" rx="7" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      {[104, 118, 132].map((y) => (
        <g key={y}>
          <circle cx="232" cy={y} r="4" fill={C.green} />
          <path d={`M242 ${y} H282`} stroke={C.pale} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <path className="ej-link" d="M102 112 C 122 112, 130 100, 140 94 M218 112 C 198 112, 190 100, 180 94" fill="none" stroke={C.green} strokeWidth="2" strokeDasharray="6 6" />
      <g className="ej-rays">
        {rays.map((d) => (
          <path key={d} d={d} stroke={C.sun} strokeWidth="4" strokeLinecap="round" />
        ))}
      </g>
      <circle className="ej-bulb" cx="160" cy="66" r="28" fill={C.sun} />
      <path d="M160 84 C 146 74 148 56 168 50 C 172 66 170 78 160 84 Z" fill={C.green} />
      <path d="M160 84 C 160 74 162 64 166 56" fill="none" stroke={C.white} strokeWidth="1.8" strokeLinecap="round" />
      <rect x="148" y="92" width="24" height="16" rx="3" fill={C.dark} />
      <path d="M150 99 H170" stroke={C.mint} strokeWidth="2" />
    </Frame>
  );
}

/* 05 Inform sustainable development: a dialogue around a growing sapling */
function Dialogue() {
  const back = [
    { x: 108, body: C.sun },
    { x: 212, body: C.mint },
  ];
  return (
    <Frame>
      {back.map(({ x, body }) => (
        <g key={x} className="ej-person">
          <circle cx={x} cy="80" r="10" fill={C.dark} />
          <rect x={x - 13} y="92" width="26" height="28" rx="9" fill={body} />
        </g>
      ))}
      <ellipse cx="160" cy="124" rx="96" ry="22" fill={C.green} />
      <ellipse cx="160" cy="120" rx="86" ry="16" fill={C.mint} />
      <rect x="152" y="104" width="16" height="16" rx="3" fill={C.wood} />
      <path d="M160 104 V78" stroke={C.dark} strokeWidth="3" />
      <g className="ej-leaf">
        <ellipse cx="151" cy="84" rx="10" ry="5.5" fill={C.green} transform="rotate(-25 151 84)" />
        <ellipse cx="170" cy="76" rx="10" ry="5.5" fill={C.green} transform="rotate(20 170 76)" />
      </g>
      <rect x="114" y="114" width="22" height="12" rx="2" fill={C.white} transform="rotate(-8 125 120)" />
      <rect x="186" y="114" width="22" height="12" rx="2" fill={C.white} transform="rotate(6 197 120)" />
      <path d="M120 146 V160 M200 146 V160" stroke={C.dark} strokeWidth="4" strokeLinecap="round" />
      <g className="ej-person">
        <circle cx="46" cy="104" r="10" fill={C.dark} />
        <rect x="33" y="116" width="26" height="34" rx="9" fill={C.green} />
      </g>
      <g className="ej-person">
        <circle cx="274" cy="104" r="10" fill={C.dark} />
        <rect x="261" y="116" width="26" height="34" rx="9" fill={C.sun} />
      </g>
      <g className="ej-talk">
        <rect x="72" y="26" width="48" height="26" rx="9" fill={C.white} stroke={C.green} strokeWidth="2" />
        <path d="M84 34 H108 M84 43 H100" stroke={C.green} strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g className="ej-talk ej-late">
        <rect x="200" y="22" width="48" height="26" rx="9" fill={C.green} />
        <path d="M212 30 H236 M212 39 H228" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

const SCENES = [Identify, Gather, Analyse, Insight, Dialogue];

export default function EnvironmentalStageScene({ index }: { index: number }) {
  const Scene = SCENES[index];
  return Scene ? <Scene /> : null;
}
