/*
 * One small flat scene per research stage (ResearchJourney). Decorative only
 * (aria-hidden): no text, numbers or data. Same palette as the other page
 * illustrations. Parts with an rs-* class move on hover (economic-story.css).
 */
const C = {
  bg: "#edf5ef",
  pale: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 320 190" className="rj-scene" aria-hidden="true" focusable="false">
      <rect width="320" height="190" rx="22" fill={C.bg} />
      {children}
    </svg>
  );
}

/* A sheet of paper with text lines */
const doc = (x: number, y: number, w = 56, h = 70, fill = C.white) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx="6" fill={fill} stroke={C.pale} strokeWidth="2" />
    <rect x={x + 9} y={y + 12} width={w - 18} height="5" rx="2.5" fill={C.mint} />
    <rect x={x + 9} y={y + 24} width={w - 26} height="5" rx="2.5" fill={C.pale} />
    <rect x={x + 9} y={y + 36} width={w - 22} height="5" rx="2.5" fill={C.pale} />
  </g>
);

/* 01 Identify: a magnifier over a question, among issue cards */
function IdentifyScene() {
  return (
    <Frame>
      {doc(36, 46, 64, 84)}
      {doc(220, 56, 64, 84)}
      <circle cx="160" cy="88" r="44" fill={C.white} stroke={C.pale} strokeWidth="2" />
      <path d="M146 76 a14 14 0 1 1 20 12.5 c-4 2 -6 4.5 -6 9.5" fill="none" stroke={C.dark} strokeWidth="7" strokeLinecap="round" />
      <circle cx="160" cy="111" r="4.5" fill={C.dark} />
      <g className="rs-mag">
        <circle cx="190" cy="116" r="26" fill={C.mint} fillOpacity="0.35" stroke={C.green} strokeWidth="7" />
        <path d="M209 135 L232 158" stroke={C.dark} strokeWidth="10" strokeLinecap="round" />
      </g>
      <circle className="rs-blink" cx="64" cy="150" r="6" fill={C.sun} />
      <circle className="rs-blink" cx="252" cy="40" r="6" fill={C.sun} />
    </Frame>
  );
}

/* 02 Gather: publications, a data store, and stakeholder voices */
function GatherScene() {
  return (
    <Frame>
      {/* Stacked publications */}
      <g className="rs-stack">
        <rect x="30" y="118" width="86" height="16" rx="4" fill={C.green} />
        <rect x="36" y="100" width="80" height="16" rx="4" fill={C.mint} />
        <rect x="26" y="82" width="84" height="16" rx="4" fill={C.dark} />
        <rect x="40" y="64" width="72" height="16" rx="4" fill={C.sun} />
      </g>
      <rect x="20" y="134" width="106" height="6" rx="3" fill={C.dark} opacity="0.2" />
      {/* Data store */}
      <g>
        <path d="M134 62 V124 A26 9 0 0 0 186 124 V62" fill={C.green} />
        <ellipse cx="160" cy="62" rx="26" ry="9" fill={C.mint} />
        <path d="M134 83 A26 9 0 0 0 186 83 M134 104 A26 9 0 0 0 186 104" fill="none" stroke={C.mint} strokeWidth="3" />
      </g>
      {/* Stakeholder voices */}
      <g className="rs-voice">
        <rect x="210" y="40" width="70" height="34" rx="12" fill={C.white} stroke={C.pale} strokeWidth="2" />
        <path d="M228 73 L224 84 L238 73Z" fill={C.white} />
        <rect x="222" y="52" width="46" height="5" rx="2.5" fill={C.mint} />
        <rect x="222" y="61" width="30" height="5" rx="2.5" fill={C.pale} />
      </g>
      <circle cx="226" cy="112" r="11" fill={C.dark} />
      <path d="M208 146 V136 Q208 124 226 124 Q244 124 244 136 V146Z" fill={C.mint} />
      <circle cx="266" cy="108" r="11" fill={C.dark} />
      <path d="M248 146 V132 Q248 120 266 120 Q284 120 284 132 V146Z" fill={C.green} />
    </Frame>
  );
}

/* 03 Analyse: a chart at the centre, linked to institutions around it */
function AnalyseScene() {
  return (
    <Frame>
      <g className="rs-links" fill="none" stroke={C.green} strokeWidth="2.5" strokeDasharray="7 7" strokeLinecap="round">
        <path d="M110 92 H70" />
        <path d="M210 92 H250" />
        <path d="M160 132 V156" />
      </g>
      {/* Chart board */}
      <rect x="110" y="46" width="100" height="86" rx="10" fill={C.dark} />
      <rect x="118" y="54" width="84" height="70" rx="6" fill={C.green} />
      <path className="rs-chart" d="M126 112 L144 96 L158 104 L176 80 L194 70" fill="none" stroke={C.white} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
      <g fill={C.mint}>
        <rect x="126" y="114" width="10" height="4" rx="2" />
        <rect x="142" y="114" width="10" height="4" rx="2" />
        <rect x="158" y="114" width="10" height="4" rx="2" />
      </g>
      {/* Institutions */}
      <g>
        <path d="M28 82 L48 70 L68 82Z" fill={C.dark} />
        <rect x="32" y="82" width="32" height="26" fill={C.white} stroke={C.pale} strokeWidth="2" />
        <rect x="38" y="86" width="5" height="18" fill={C.mint} />
        <rect x="46" y="86" width="5" height="18" fill={C.mint} />
        <rect x="54" y="86" width="5" height="18" fill={C.mint} />
      </g>
      <g className="rs-scale">
        <path d="M272 72 V108 M262 108 H282" stroke={C.dark} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M254 80 H290" stroke={C.dark} strokeWidth="3.5" strokeLinecap="round" />
        <path d="M254 80 L248 94 H260Z M290 80 L284 94 H296Z" fill={C.sun} />
      </g>
      <g>
        <circle cx="150" cy="166" r="7" fill={C.dark} />
        <circle cx="170" cy="166" r="7" fill={C.dark} />
        <path d="M140 186 Q140 175 150 175 Q160 175 160 186Z M160 186 Q160 175 170 175 Q180 175 180 186Z" fill={C.mint} />
      </g>
    </Frame>
  );
}

/* 04 Develop: an idea branching out into possible options */
function DevelopScene() {
  return (
    <Frame>
      <g className="rs-branch" fill="none" stroke={C.green} strokeWidth="3" strokeDasharray="7 7" strokeLinecap="round">
        <path d="M160 104 C160 124, 70 118, 70 140" />
        <path d="M160 104 V140" />
        <path d="M160 104 C160 124, 250 118, 250 140" />
      </g>
      <g className="rs-rays" stroke={C.sun} strokeWidth="3.5" strokeLinecap="round">
        <path d="M160 16 V24" />
        <path d="M128 28 L134 34" />
        <path d="M192 28 L186 34" />
        <path d="M118 58 H126" />
        <path d="M194 58 H202" />
      </g>
      <circle className="rs-bulb" cx="160" cy="58" r="26" fill={C.sun} />
      <path d="M151 60 L155.5 67 L160 60 L164.5 67 L169 60" fill="none" stroke={C.dark} strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <rect x="148" y="82" width="24" height="12" rx="3" fill={C.dark} />
      <rect x="152" y="95" width="16" height="6" rx="3" fill={C.dark} />
      {[70, 160, 250].map((x, i) => (
        <g key={x}>
          <rect x={x - 34} y="140" width="68" height="34" rx="10" fill={i === 1 ? C.green : C.white} stroke={C.pale} strokeWidth="2" />
          <rect x={x - 22} y="151" width="44" height="5" rx="2.5" fill={i === 1 ? C.mint : C.mint} />
          <rect x={x - 22} y="160" width="28" height="5" rx="2.5" fill={i === 1 ? C.white : C.pale} opacity={i === 1 ? 0.6 : 1} />
        </g>
      ))}
    </Frame>
  );
}

/* 05 Inform: findings presented to people around a table */
function InformScene() {
  return (
    <Frame>
      {/* Presentation board */}
      <rect x="96" y="22" width="128" height="80" rx="8" fill={C.white} stroke={C.pale} strokeWidth="2" />
      <g fill={C.green}>
        <rect className="rs-bar" x="114" y="70" width="14" height="20" rx="2" />
        <rect className="rs-bar" x="134" y="58" width="14" height="32" rx="2" />
        <rect className="rs-bar" x="154" y="48" width="14" height="42" rx="2" />
      </g>
      <rect x="178" y="44" width="32" height="5" rx="2.5" fill={C.mint} />
      <rect x="178" y="56" width="24" height="5" rx="2.5" fill={C.pale} />
      <rect x="178" y="68" width="28" height="5" rx="2.5" fill={C.pale} />
      <path d="M160 102 V116" stroke={C.dark} strokeWidth="4" />
      {/* Table and people */}
      <rect x="70" y="150" width="180" height="12" rx="6" fill={C.dark} />
      {[100, 160, 220].map((x, i) => (
        <g key={x} className="rs-person">
          <circle cx={x} cy="126" r="10" fill={C.dark} />
          <path d={`M${x - 17} 150 V146 Q${x - 17} 136 ${x} 136 Q${x + 17} 136 ${x + 17} 146 V150Z`} fill={i === 1 ? C.green : C.mint} />
        </g>
      ))}
      {/* Speech bubbles */}
      <g className="rs-voice">
        <rect x="24" y="40" width="54" height="28" rx="10" fill={C.green} />
        <path d="M60 67 L66 78 L68 67Z" fill={C.green} />
        <rect x="33" y="50" width="34" height="4" rx="2" fill={C.mint} />
        <rect x="33" y="57" width="22" height="4" rx="2" fill={C.mint} />
      </g>
      <g className="rs-voice">
        <rect x="242" y="44" width="54" height="28" rx="10" fill={C.white} stroke={C.pale} strokeWidth="2" />
        <path d="M256 71 L252 82 L264 71Z" fill={C.white} />
        <rect x="251" y="54" width="34" height="4" rx="2" fill={C.mint} />
        <rect x="251" y="61" width="22" height="4" rx="2" fill={C.pale} />
      </g>
    </Frame>
  );
}

const SCENES = [IdentifyScene, GatherScene, AnalyseScene, DevelopScene, InformScene];

export default function ResearchStageScene({ index }: { index: number }) {
  const Scene = SCENES[index];
  return Scene ? <Scene /> : null;
}
