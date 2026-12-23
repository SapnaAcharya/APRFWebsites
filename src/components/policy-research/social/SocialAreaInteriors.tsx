/*
 * Inside views for the three social research areas (SocialPolicyArea):
 * a classroom, a clinic room, and a public tap beside a toilet block.
 * They go one step closer than the street panels in SocialAreaScenes.tsx,
 * so the two sets of drawings never repeat. Decorative only (aria-hidden);
 * the area title and text sit beside each.
 * Parts with an sx-* class move gently once the area has scrolled into view
 * (styles in src/app/policy-research/social/social-story.css).
 */
import { AREA_ICONS, type AreaIconKey } from "../areaRegistry";
const C = {
  wall: "#edf5ef",
  pale: "#cfe5d6",
  mint: "#8bd9a9",
  green: "#119b50",
  dark: "#123c2b",
  white: "#ffffff",
  sun: "#f2c14e",
  water: "#5bb6e6",
};

function Room({ children, outdoor = false }: { children: React.ReactNode; outdoor?: boolean }) {
  return (
    <svg viewBox="0 0 360 220" className="sx-art" aria-hidden="true" focusable="false">
      <rect width="360" height="220" fill={C.wall} />
      {outdoor && (
        <>
          <circle cx="300" cy="34" r="12" fill={C.white} opacity="0.9" />
          <circle cx="316" cy="31" r="16" fill={C.white} opacity="0.9" />
        </>
      )}
      <rect y="180" width="360" height="40" fill={C.pale} />
      {children}
    </svg>
  );
}

/* Education Policy: a classroom; the teacher points at the board, a pupil raises a hand */
function Classroom() {
  return (
    <Room>
      {/* window */}
      <rect x="20" y="30" width="60" height="56" rx="4" fill={C.white} stroke={C.dark} strokeWidth="3" />
      <path d="M50 30 V86 M20 58 H80" stroke={C.dark} strokeWidth="2.5" />
      {/* books on the floor */}
      <rect x="18" y="168" width="32" height="12" rx="2" fill={C.green} />
      <rect x="22" y="157" width="26" height="11" rx="2" fill={C.sun} />
      <rect x="20" y="147" width="30" height="10" rx="2" fill={C.mint} />
      {/* blackboard with a chart being drawn */}
      <rect x="108" y="24" width="154" height="82" rx="5" fill={C.dark} stroke={C.green} strokeWidth="4" />
      <path d="M124 42 H164 M124 52 H150" stroke={C.mint} strokeWidth="2.5" strokeLinecap="round" />
      <polyline className="sx-chalk" points="124,92 150,72 176,82 206,54 244,62" fill="none" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      {/* clock */}
      <circle cx="320" cy="40" r="14" fill={C.white} stroke={C.dark} strokeWidth="3" />
      <line className="sx-clock" x1="320" y1="40" x2="320" y2="30" stroke={C.dark} strokeWidth="2.5" strokeLinecap="round" />
      {/* teacher pointing at the board */}
      <circle cx="300" cy="98" r="10" fill={C.dark} />
      <rect x="288" y="110" width="24" height="42" rx="9" fill={C.green} />
      <line className="sx-point" x1="291" y1="118" x2="266" y2="96" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
      <path d="M294 152 V180 M306 152 V180" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
      {/* pupils at their desks */}
      {[
        { x: 70, body: C.sun },
        { x: 150, body: C.mint, hand: true },
        { x: 230, body: C.green },
      ].map(({ x, body, hand }) => (
        <g key={x}>
          <circle cx={x} cy="134" r="9" fill={C.dark} />
          <rect x={x - 10} y="144" width="20" height="18" rx="7" fill={body} />
          {hand && (
            <g className="sx-hand">
              <line x1={x + 9} y1="148" x2={x + 19} y2="122" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
            </g>
          )}
          <rect x={x - 28} y="160" width="56" height="8" rx="2" fill={C.dark} />
          <path d={`M${x - 22} 168 V180 M${x + 22} 168 V180`} stroke={C.dark} strokeWidth="3" />
        </g>
      ))}
    </Room>
  );
}

/* Healthcare Policy: a clinic room; a doctor, a patient resting, a heart monitor */
function ClinicRoom() {
  return (
    <Room>
      <rect x="24" y="30" width="56" height="50" rx="4" fill={C.white} stroke={C.dark} strokeWidth="3" />
      <path d="M52 30 V80" stroke={C.dark} strokeWidth="2.5" />
      {/* medicine cabinet */}
      <rect x="98" y="32" width="48" height="38" rx="4" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <circle className="sx-cross" cx="122" cy="51" r="11" fill={C.green} />
      <path d="M122 45 V57 M116 51 H128" stroke={C.white} strokeWidth="3.5" strokeLinecap="round" />
      {/* heart monitor */}
      <rect x="262" y="34" width="78" height="52" rx="6" fill={C.dark} />
      <polyline className="sx-beat" points="268,62 286,62 292,50 300,76 308,52 314,62 334,62" fill="none" stroke={C.mint} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M301 86 V112" stroke={C.dark} strokeWidth="3" />
      {/* bed with a patient resting */}
      <rect x="172" y="132" width="150" height="16" rx="4" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <path d="M180 148 V180 M314 148 V180" stroke={C.dark} strokeWidth="3" />
      <rect x="178" y="120" width="34" height="14" rx="6" fill={C.mint} />
      <circle cx="196" cy="114" r="9" fill={C.dark} />
      <rect className="sx-breathe" x="206" y="116" width="108" height="18" rx="8" fill={C.green} />
      {/* doctor with a stethoscope */}
      <circle cx="122" cy="102" r="10" fill={C.dark} />
      <rect x="108" y="114" width="28" height="46" rx="9" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <path d="M115 116 C115 134 129 134 129 116" fill="none" stroke={C.green} strokeWidth="2.5" />
      <circle cx="122" cy="134" r="3" fill={C.green} />
      <path d="M116 160 V180 M128 160 V180" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
      {/* mother and child waiting */}
      <circle cx="48" cy="112" r="9" fill={C.dark} />
      <path d="M38 124 H58 L62 160 H34 Z" fill={C.sun} />
      <path d="M42 160 V180 M54 160 V180" stroke={C.dark} strokeWidth="4" strokeLinecap="round" />
      <circle cx="74" cy="138" r="6" fill={C.dark} />
      <rect x="67" y="146" width="14" height="16" rx="5" fill={C.green} />
      <path d="M71 162 V180 M77 162 V180" stroke={C.dark} strokeWidth="3.5" strokeLinecap="round" />
    </Room>
  );
}

/* Water and Sanitation Policy: a tank piped to a tap, a child washing hands,
   a drain watering a sapling, and a toilet block */
function TapAndToilets() {
  return (
    <Room outdoor>
      {/* water tank on its stand */}
      <path d="M32 76 V180 M74 76 V180 M32 128 H74" stroke={C.dark} strokeWidth="3.5" />
      <rect x="24" y="40" width="58" height="38" rx="7" fill={C.green} />
      <path d="M32 52 H74" stroke={C.mint} strokeWidth="3" strokeLinecap="round" />
      {/* pipe to the tap, with water moving along it */}
      <path d="M82 58 H151 V112" fill="none" stroke={C.green} strokeWidth="6" strokeLinejoin="round" />
      <path className="sx-pipe" d="M82 58 H151 V112" fill="none" stroke={C.water} strokeWidth="2" strokeLinejoin="round" strokeDasharray="6 8" />
      {/* tap stand and basin */}
      <rect x="143" y="110" width="16" height="70" rx="2" fill={C.dark} />
      <path d="M159 118 H172 V124" fill="none" stroke={C.dark} strokeWidth="5" strokeLinejoin="round" />
      <circle className="sx-drop" cx="172" cy="131" r="3.5" fill={C.water} />
      <rect x="160" y="168" width="26" height="12" rx="3" fill={C.mint} />
      {/* child washing hands */}
      <circle cx="196" cy="132" r="8" fill={C.dark} />
      <rect x="188" y="142" width="16" height="22" rx="6" fill={C.sun} />
      <line x1="190" y1="150" x2="177" y2="140" stroke={C.dark} strokeWidth="4" strokeLinecap="round" />
      <path d="M192 164 V180 M200 164 V180" stroke={C.dark} strokeWidth="3.5" strokeLinecap="round" />
      {/* drain carrying water to a sapling */}
      <rect className="sx-flow" x="186" y="190" width="44" height="5" rx="2.5" fill={C.water} />
      <path d="M228 182 V160" stroke={C.dark} strokeWidth="3" />
      <g className="sx-leaf">
        <ellipse cx="221" cy="160" rx="8" ry="4.5" fill={C.green} />
        <ellipse cx="235" cy="154" rx="8" ry="4.5" fill={C.mint} />
      </g>
      {/* toilet block */}
      <path d="M244 100 L297 74 L350 100 Z" fill={C.dark} />
      <rect x="252" y="98" width="90" height="82" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <circle cx="274" cy="114" r="4" fill={C.dark} />
      <circle cx="320" cy="114" r="4" fill={C.dark} />
      <rect x="262" y="124" width="24" height="56" rx="2" fill={C.green} />
      <rect x="308" y="124" width="24" height="56" rx="2" fill={C.green} />
    </Room>
  );
}

/* An area added in the admin: a community room with its icon on a notice board */
function CommunityRoom({ icon }: { icon: AreaIconKey }) {
  const Icon = AREA_ICONS[icon];
  return (
    <Room>
      <rect x="20" y="30" width="60" height="56" rx="4" fill={C.white} stroke={C.dark} strokeWidth="3" />
      <path d="M50 30 V86 M20 58 H80" stroke={C.dark} strokeWidth="2.5" />
      <rect x="120" y="34" width="120" height="96" rx="8" fill={C.white} stroke={C.dark} strokeWidth="3" />
      <Icon x={152} y={54} width={56} height={56} color={C.green} strokeWidth={1.7} />
      {[86, 274].map((x, i) => (
        <g key={x}>
          <circle cx={x} cy="128" r="10" fill={C.dark} />
          <rect x={x - 13} y="140" width="26" height="30" rx="9" fill={i ? C.green : C.sun} />
          <path d={`M${x - 6} 170 V180 M${x + 6} 170 V180`} stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
        </g>
      ))}
      <rect x="296" y="150" width="46" height="30" rx="4" fill={C.mint} />
    </Room>
  );
}

const INTERIORS = [Classroom, ClinicRoom, TapAndToilets];

/** The original area's own interior (index), or a generic room with its icon. */
export default function SocialAreaInterior({ index, icon }: { index: number | null; icon: AreaIconKey }) {
  const Interior = index === null ? undefined : INTERIORS[index];
  return Interior ? <Interior /> : <CommunityRoom icon={icon} />;
}
