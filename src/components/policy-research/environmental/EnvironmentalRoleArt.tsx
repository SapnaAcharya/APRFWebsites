/*
 * Three small flat illustrations for step 1 of "Understanding Environmental
 * Sustainability" (EnvironmentalRoles): the three roles the section's first
 * paragraph names for environmental policy: addressing environmental
 * challenges, managing natural resources, supporting sustainable
 * development. Decorative only (aria-hidden); the label under each says what
 * it means. Parts with an ea-* class move on hover (styles in
 * src/app/policy-research/environmental/environmental-story.css).
 * Same palette and frame as the Social page's step-1 illustrations.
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
  cloud: "#cdd9d2",
  stone: "#a9bdb1",
  panel: "#24506a",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 160 110" className="es-illus" aria-hidden="true" focusable="false">
      <rect width="160" height="110" rx="18" fill={C.bg} />
      <path d="M0 90 H160 V92 Q160 110 142 110 H18 Q0 110 0 92Z" fill={C.pale} />
      {children}
    </svg>
  );
}

/* Addressing environmental challenges: a storm, a rising river, a barrier protecting a home */
export function ChallengesArt() {
  return (
    <Frame>
      <g className="ea-cloud">
        <circle cx="40" cy="26" r="10" fill={C.cloud} />
        <circle cx="56" cy="20" r="13" fill={C.cloud} />
        <circle cx="72" cy="28" r="9" fill={C.cloud} />
        <rect x="32" y="26" width="46" height="10" rx="5" fill={C.cloud} />
      </g>
      <g className="ea-rain">
        {[40, 52, 64].map((x) => (
          <path key={x} d={`M${x} 42 L${x - 3} 52`} stroke={C.water} strokeWidth="2.5" strokeLinecap="round" />
        ))}
      </g>
      <path className="ea-wave" d="M0 82 Q20 76 40 82 T 82 84 V110 H18 Q0 110 0 92 Z" fill={C.water} opacity="0.85" />
      <rect x="84" y="68" width="10" height="24" rx="2" fill={C.stone} stroke={C.dark} strokeWidth="1.5" />
      <path d="M100 56 L120 40 L140 56 Z" fill={C.dark} />
      <rect x="104" y="56" width="32" height="34" fill={C.green} />
      <rect x="115" y="72" width="10" height="18" rx="1.5" fill={C.dark} />
      <rect x="108" y="62" width="8" height="7" rx="1.5" fill={C.mint} />
      <rect x="124" y="62" width="8" height="7" rx="1.5" fill={C.mint} />
    </Frame>
  );
}

/* Managing natural resources: forest, water and a sapling being watered */
export function ResourcesArt() {
  return (
    <Frame>
      <circle cx="132" cy="22" r="10" fill={C.sun} />
      {[22, 42].map((x, i) => (
        <g key={x}>
          <rect x={x - 2} y="76" width="4" height="14" fill={C.dark} />
          <path d={`M${x} ${i ? 34 : 28} L${x + 14} 78 H${x - 14} Z`} fill={i ? C.mint : C.green} />
        </g>
      ))}
      <ellipse cx="84" cy="94" rx="22" ry="6" fill={C.water} />
      <path className="ea-drop" d="M84 46 C 84 46 74 60 74 66 A10 10 0 0 0 94 66 C 94 60 84 46 84 46 Z" fill={C.water} />
      <path d="M118 90 V78" stroke={C.dark} strokeWidth="2.5" />
      <ellipse cx="113" cy="78" rx="6" ry="3.5" fill={C.green} />
      <ellipse cx="123" cy="74" rx="6" ry="3.5" fill={C.green} />
      <g className="ea-can">
        <rect x="128" y="58" width="16" height="12" rx="3" fill={C.green} />
        <path d="M128 62 L120 56" stroke={C.green} strokeWidth="3" strokeLinecap="round" />
        <path d="M144 60 Q150 64 144 68" fill="none" stroke={C.dark} strokeWidth="2" />
      </g>
      <g className="ea-sprinkle">
        <circle cx="118" cy="62" r="1.6" fill={C.water} />
        <circle cx="116" cy="68" r="1.6" fill={C.water} />
        <circle cx="120" cy="70" r="1.6" fill={C.water} />
      </g>
    </Frame>
  );
}

/* Supporting sustainable development: a small town with a solar roof, a turbine and growth */
export function SustainArt() {
  return (
    <Frame>
      <path d="M44 90 L46 36 H48 L50 90 Z" fill={C.white} stroke={C.dark} strokeWidth="1.2" />
      <g className="ea-blades" style={{ transformOrigin: "47px 34px" }}>
        {[-90, 30, 150].map((a) => {
          const r = (a * Math.PI) / 180;
          return (
            <path
              key={a}
              d={`M47 34 L${Math.round(47 + 18 * Math.cos(r))} ${Math.round(34 + 18 * Math.sin(r))}`}
              stroke={C.dark}
              strokeWidth="3"
              strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle cx="47" cy="34" r="3" fill={C.green} />
      <rect x="66" y="58" width="34" height="32" fill={C.green} />
      <path d="M64 60 L70 48 H98 L104 60 Z" fill={C.panel} stroke={C.mint} strokeWidth="1" />
      <rect x="78" y="74" width="10" height="16" fill={C.dark} />
      <rect x="104" y="66" width="26" height="24" fill={C.white} stroke={C.dark} strokeWidth="1.5" />
      <path d="M102 68 L117 56 L132 68 Z" fill={C.dark} />
      <g className="ea-grow">
        <path d="M142 90 V64" stroke={C.dark} strokeWidth="2.5" />
        <ellipse cx="137" cy="70" rx="6" ry="3.5" fill={C.green} />
        <ellipse cx="147" cy="64" rx="6" ry="3.5" fill={C.mint} />
      </g>
      <path d="M14 84 L30 70 L42 76 L62 54" fill="none" stroke={C.sun} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M54 54 H62 V62" fill="none" stroke={C.sun} strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </Frame>
  );
}
