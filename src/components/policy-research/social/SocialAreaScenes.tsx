/*
 * Three window scenes for "Three interconnected areas" (step 2 of
 * SocialPerspective): a school, a health post and a public water tap, each
 * standing on the same sidewalk so the panels read as one street.
 * Decorative only (aria-hidden); the official area title sits above each.
 * Parts with an ss-* class animate gently once the panel is lit (styles in
 * src/app/policy-research/social/social-story.css). Same palette as the
 * other social illustrations.
 */
import { AREA_ICONS, type AreaIconKey } from "../areaRegistry";
const C = {
  sky: "#edf5ef",
  pale: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
  water: "#5bb6e6",
};

function Scene({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 240 150" className="ss-scene" aria-hidden="true" focusable="false">
      <rect width="240" height="150" fill={C.sky} />
      <circle cx="28" cy="28" r="10" fill={C.white} opacity="0.9" />
      <circle cx="40" cy="26" r="13" fill={C.white} opacity="0.9" />
      {children}
      {/* sidewalk: continues into the street strip under all three panels */}
      <rect y="132" width="240" height="18" fill={C.pale} />
    </svg>
  );
}

function Person({ x, y, body, scale = 1, className }: { x: number; y: number; body: string; scale?: number; className?: string }) {
  return (
    // The animation goes on the outer group: a CSS transform would replace the
    // inner group's positioning transform attribute.
    <g className={className}>
      <g transform={`translate(${x} ${y}) scale(${scale})`}>
        <circle cx="0" cy="-30" r="6" fill={C.dark} />
        <rect x="-6" y="-23" width="12" height="17" rx="5" fill={body} />
        <path d="M-3 -6 L-4 0 M3 -6 L4 0" stroke={C.dark} strokeWidth="3" strokeLinecap="round" />
      </g>
    </g>
  );
}

/* Education Policy: a school with a flag, children walking in */
export function SchoolScene() {
  return (
    <Scene>
      <line x1="196" y1="38" x2="196" y2="132" stroke={C.dark} strokeWidth="2.5" />
      <path className="ss-flag" d="M197 40 L220 46 L197 53 Z" fill={C.sun} />
      <rect x="108" y="18" width="24" height="22" rx="3" fill={C.dark} />
      <circle cx="120" cy="30" r="5" fill={C.sun} />
      <path d="M58 66 L120 36 L182 66 Z" fill={C.dark} />
      <rect x="66" y="64" width="108" height="68" fill={C.green} />
      <rect x="102" y="72" width="36" height="16" rx="3" fill={C.white} />
      <path d="M120 75 V85 M120 75 C115 73 110 74 107 76 V85 C110 83 115 83 120 85 C125 83 130 83 133 85 V76 C130 74 125 73 120 75" fill="none" stroke={C.green} strokeWidth="1.6" strokeLinejoin="round" />
      <rect x="76" y="94" width="18" height="16" rx="2" fill={C.white} />
      <rect x="146" y="94" width="18" height="16" rx="2" fill={C.white} />
      <rect x="110" y="98" width="20" height="34" rx="2" fill={C.dark} />
      <Person className="ss-walk" x={44} y={132} body={C.sun} scale={0.85} />
      <Person className="ss-walk ss-late" x={24} y={132} body={C.mint} scale={0.75} />
    </Scene>
  );
}

/* Healthcare Policy: a health post with a heartbeat line, a mother and child arriving */
export function HealthScene() {
  return (
    <Scene>
      <polyline
        className="ss-beat"
        points="64,26 98,26 106,14 114,40 122,18 130,26 176,26"
        fill="none" stroke={C.green} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"
      />
      <rect x="60" y="58" width="120" height="74" fill={C.white} />
      <rect x="54" y="48" width="132" height="14" rx="4" fill={C.dark} />
      <circle className="ss-cross" cx="120" cy="80" r="13" fill={C.green} />
      <path d="M120 73 V87 M113 80 H127" stroke={C.white} strokeWidth="4" strokeLinecap="round" />
      <rect x="72" y="98" width="24" height="18" rx="2" fill={C.mint} stroke={C.dark} strokeWidth="2" />
      <rect x="144" y="98" width="24" height="18" rx="2" fill={C.mint} stroke={C.dark} strokeWidth="2" />
      <rect x="110" y="100" width="20" height="32" rx="2" fill={C.green} />
      <g className="ss-walk">
        <Person x={206} y={132} body={C.sun} />
        <Person x={222} y={132} body={C.green} scale={0.7} />
      </g>
    </Scene>
  );
}

/* Water and Sanitation Policy: a water tank feeding a public tap, water being collected */
export function WaterScene() {
  return (
    <Scene>
      <path d="M156 66 V132 M200 66 V132 M156 100 H200" stroke={C.dark} strokeWidth="3" />
      <rect x="148" y="30" width="60" height="38" rx="7" fill={C.green} />
      <path d="M156 42 H200" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />
      <path d="M178 68 V78 H91 V88" fill="none" stroke={C.green} strokeWidth="4" strokeLinejoin="round" />
      <rect x="84" y="86" width="14" height="46" rx="2" fill={C.dark} />
      <path d="M98 92 H110 V97" fill="none" stroke={C.dark} strokeWidth="4" strokeLinejoin="round" />
      <circle className="ss-drop" cx="110" cy="103" r="3" fill={C.water} />
      <path d="M100 120 C100 113 120 113 120 120 L118 132 H102 Z" fill={C.sun} />
      <g className="ss-walk">
        <Person x={56} y={132} body={C.green} />
        <circle cx="66" cy="114" r="6" fill={C.sun} />
      </g>
      <rect className="ss-flow" x="128" y="139" width="104" height="4" rx="2" fill={C.water} />
    </Scene>
  );
}

/* An area added in the admin: a community hall with its icon over the door */
export function GenericStreetScene({ icon }: { icon: AreaIconKey }) {
  const Icon = AREA_ICONS[icon];
  return (
    <Scene>
      <path d="M62 62 L120 30 L178 62Z" fill={C.dark} />
      <rect x="70" y="62" width="100" height="70" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <circle cx="120" cy="84" r="17" fill={C.sky} />
      <Icon x={108} y={72} width={24} height={24} color={C.green} strokeWidth={2} />
      <rect x="108" y="106" width="24" height="26" rx="2" fill={C.green} />
      <rect x="80" y="104" width="16" height="12" rx="1.5" fill={C.mint} />
      <rect x="144" y="104" width="16" height="12" rx="1.5" fill={C.mint} />
      <Person x={34} y={132} body={C.sun} className="ss-walk" />
      <Person x={206} y={132} body={C.green} className="ss-walk ss-late" />
    </Scene>
  );
}
