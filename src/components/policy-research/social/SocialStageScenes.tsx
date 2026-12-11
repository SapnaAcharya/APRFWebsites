/*
 * One small scene per research stage for Our Research Approach
 * (SocialResearchJourney): spotting challenges in a community, gathering
 * evidence, examining policy and institutions, an insight lighting up, and
 * a round-table dialogue. Decorative only (aria-hidden); the stage card
 * beside each says what it means. Parts with an sj-* class move on hover
 * (styles in src/app/policy-research/social/social-story.css).
 */
const C = {
  bg: "#edf5ef",
  pale: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
  water: "#5bb6e6",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 190" className="sj-scene" aria-hidden="true" focusable="false">
      <rect width="320" height="190" fill={C.bg} />
      <rect y="150" width="320" height="40" fill={C.pale} />
      {children}
    </svg>
  );
}

function Question({ x, y }: { x: number; y: number }) {
  return (
    <g className="sj-q">
      <circle cx={x} cy={y} r="14" fill={C.white} stroke={C.green} strokeWidth="2" />
      <text x={x} y={y + 6} textAnchor="middle" fontFamily="DM Sans, sans-serif" fontSize="17" fontWeight="700" fill={C.green}>
        ?
      </text>
    </g>
  );
}

/* 01 Identify challenges: questions over the school, clinic and tap */
function Identify() {
  return (
    <Frame>
      <path d="M28 106 L66 84 L104 106 Z" fill={C.dark} />
      <rect x="34" y="104" width="64" height="46" fill={C.green} />
      <rect x="60" y="124" width="12" height="26" fill={C.dark} />
      <rect x="122" y="94" width="76" height="10" rx="3" fill={C.dark} />
      <rect x="126" y="102" width="68" height="48" fill={C.white} stroke={C.dark} strokeWidth="2" />
      <circle cx="160" cy="122" r="9" fill={C.green} />
      <path d="M160 117 V127 M155 122 H165" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
      <rect x="236" y="110" width="12" height="40" rx="2" fill={C.dark} />
      <path d="M248 116 H258 V121" fill="none" stroke={C.dark} strokeWidth="4" strokeLinejoin="round" />
      <circle cx="258" cy="128" r="3" fill={C.water} />
      <Question x={66} y={60} />
      <Question x={160} y={62} />
      <Question x={246} y={80} />
      <g className="sj-mag">
        <circle cx="282" cy="40" r="13" fill={C.white} fillOpacity="0.5" stroke={C.dark} strokeWidth="4" />
        <path d="M291 49 L303 61" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* 02 Gather evidence: a survey checklist, a chart of indicators, reports and voices */
function Gather() {
  return (
    <Frame>
      <rect x="30" y="40" width="70" height="104" rx="6" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="52" y="33" width="26" height="12" rx="3" fill={C.dark} />
      {[66, 92, 118].map((y) => (
        <g key={y}>
          <rect x="40" y={y - 6} width="11" height="11" rx="2" fill="none" stroke={C.green} strokeWidth="2" />
          <path className="sj-check" d={`M42 ${y} L45 ${y + 3} L50 ${y - 3}`} fill="none" stroke={C.green} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
          <path d={`M58 ${y} H90`} stroke={C.pale} strokeWidth="4" strokeLinecap="round" />
        </g>
      ))}
      <rect x="120" y="52" width="92" height="84" rx="8" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect className="sj-bar" x="136" y="86" width="14" height="36" rx="2" fill={C.green} />
      <rect className="sj-bar" x="159" y="70" width="14" height="52" rx="2" fill={C.mint} />
      <rect className="sj-bar" x="182" y="96" width="14" height="26" rx="2" fill={C.sun} />
      <path d="M132 122 H204" stroke={C.dark} strokeWidth="2" />
      <rect x="232" y="138" width="64" height="12" rx="2" fill={C.green} />
      <rect x="236" y="126" width="58" height="12" rx="2" fill={C.sun} />
      <rect x="230" y="114" width="62" height="12" rx="2" fill={C.mint} />
      <g className="sj-talk">
        <path d="M236 44 H292 A8 8 0 0 1 300 52 V76 A8 8 0 0 1 292 84 H258 L248 94 V84 H236 A8 8 0 0 1 228 76 V52 A8 8 0 0 1 236 44 Z" fill={C.white} stroke={C.green} strokeWidth="2" />
        <circle cx="250" cy="64" r="3.5" fill={C.green} />
        <circle cx="264" cy="64" r="3.5" fill={C.green} />
        <circle cx="278" cy="64" r="3.5" fill={C.green} />
      </g>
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

/* 03 Analyse the policy context: a policy document under review, linked to institutions */
function Analyse() {
  return (
    <Frame>
      <path className="sj-link" d="M74 58 L118 72 M74 126 L118 112 M202 92 L244 92" stroke={C.green} strokeWidth="2" strokeDasharray="6 6" />
      <Institution x={50} y={58} />
      <Institution x={50} y={126} />
      <Institution x={268} y={92} />
      <rect x="118" y="32" width="84" height="114" rx="6" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="130" y="44" width="60" height="9" rx="2" fill={C.green} />
      {[66, 78, 90, 102, 114, 126].map((y, i) => (
        <path key={y} d={`M130 ${y} H${i % 3 === 2 ? 168 : 190}`} stroke={C.pale} strokeWidth="4" strokeLinecap="round" />
      ))}
      <g className="sj-mag">
        <circle cx="178" cy="98" r="18" fill={C.white} fillOpacity="0.35" stroke={C.dark} strokeWidth="5" />
        <path d="M191 111 L205 125" stroke={C.dark} strokeWidth="6" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* 04 Develop insights: analysis on either side, an idea lighting up between them */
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
      <path className="sj-link" d="M102 112 C 122 112, 130 100, 140 94 M218 112 C 198 112, 190 100, 180 94" fill="none" stroke={C.green} strokeWidth="2" strokeDasharray="6 6" />
      <g className="sj-rays">
        {rays.map((d) => (
          <path key={d} d={d} stroke={C.sun} strokeWidth="4" strokeLinecap="round" />
        ))}
      </g>
      <circle className="sj-bulb" cx="160" cy="66" r="28" fill={C.sun} />
      <path d="M150 70 L155 60 L160 72 L165 60 L170 70" fill="none" stroke={C.dark} strokeWidth="2.5" strokeLinejoin="round" />
      <rect x="148" y="92" width="24" height="16" rx="3" fill={C.dark} />
      <path d="M150 99 H170" stroke={C.mint} strokeWidth="2" />
    </Frame>
  );
}

/* 05 Inform inclusive development: a round-table dialogue */
function Dialogue() {
  const back = [
    { x: 112, body: C.sun },
    { x: 160, body: C.green },
    { x: 208, body: C.mint },
  ];
  return (
    <Frame>
      {back.map(({ x, body }) => (
        <g key={x} className="sj-person">
          <circle cx={x} cy="78" r="10" fill={C.dark} />
          <rect x={x - 13} y="90" width="26" height="30" rx="9" fill={body} />
        </g>
      ))}
      <ellipse cx="160" cy="124" rx="96" ry="22" fill={C.green} />
      <ellipse cx="160" cy="120" rx="86" ry="16" fill={C.mint} />
      <rect x="128" y="113" width="22" height="12" rx="2" fill={C.white} transform="rotate(-8 139 119)" />
      <rect x="172" y="113" width="22" height="12" rx="2" fill={C.white} transform="rotate(6 183 119)" />
      <path d="M120 146 V160 M200 146 V160" stroke={C.dark} strokeWidth="4" strokeLinecap="round" />
      <g className="sj-person">
        <circle cx="46" cy="104" r="10" fill={C.dark} />
        <rect x="33" y="116" width="26" height="34" rx="9" fill={C.green} />
      </g>
      <g className="sj-person">
        <circle cx="274" cy="104" r="10" fill={C.dark} />
        <rect x="261" y="116" width="26" height="34" rx="9" fill={C.sun} />
      </g>
      <g className="sj-talk">
        <rect x="96" y="22" width="48" height="26" rx="9" fill={C.white} stroke={C.green} strokeWidth="2" />
        <path d="M108 30 H132 M108 39 H124" stroke={C.green} strokeWidth="2.5" strokeLinecap="round" />
      </g>
      <g className="sj-talk sj-late">
        <rect x="178" y="16" width="48" height="26" rx="9" fill={C.green} />
        <path d="M190 24 H214 M190 33 H206" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

const SCENES = [Identify, Gather, Analyse, Insight, Dialogue];

export default function SocialStageScene({ index }: { index: number }) {
  const Scene = SCENES[index];
  return Scene ? <Scene /> : null;
}
