/*
 * Three small flat illustrations for "Social policies influence" (step 1 of
 * SocialPerspective): accessing essential services, developing
 * opportunities, participating in society. Decorative only (aria-hidden);
 * the label under each says what it means. Parts with an sa-* class move on
 * hover (styles in src/app/policy-research/social/social-story.css).
 * Same palette as the Economic page illustrations.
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
    <svg viewBox="0 0 160 110" className="sp-illus" aria-hidden="true" focusable="false">
      <rect width="160" height="110" rx="18" fill={C.bg} />
      {children}
    </svg>
  );
}

/* Access essential services: a person walking up to a service building */
export function AccessArt() {
  return (
    <Frame>
      <path d="M0 90 H160 V92 Q160 110 142 110 H18 Q0 110 0 92Z" fill={C.pale} />
      {/* Building */}
      <path d="M70 40 L106 24 L142 40Z" fill={C.dark} />
      <rect x="74" y="40" width="64" height="50" fill={C.green} />
      <g className="sa-sign">
        <circle cx="106" cy="54" r="10" fill={C.white} />
        <path d="M106 48 V60 M100 54 H112" stroke={C.green} strokeWidth="4" strokeLinecap="round" />
      </g>
      <rect x="98" y="70" width="16" height="20" rx="2" fill={C.dark} />
      <rect x="80" y="70" width="10" height="9" rx="2" fill={C.mint} />
      <rect x="122" y="70" width="10" height="9" rx="2" fill={C.mint} />
      {/* Path to the door */}
      <path d="M22 98 Q60 98 98 90" fill="none" stroke={C.white} strokeWidth="4" strokeDasharray="5 6" strokeLinecap="round" />
      {/* Person walking */}
      <g className="sa-walk">
        <circle cx="40" cy="56" r="7" fill={C.dark} />
        <path d="M32 86 V72 Q32 64 40 64 Q48 64 48 72 V86Z" fill={C.sun} />
        <path d="M36 86 L34 94 M44 86 L47 94" stroke={C.dark} strokeWidth="3" strokeLinecap="round" />
      </g>
    </Frame>
  );
}

/* Develop opportunities: a person climbing steps towards a goal */
export function OpportunityArt() {
  return (
    <Frame>
      <g className="sa-star" fill={C.sun}>
        <path d="M128 14 l3 6 6 1 -4.5 4.5 1 6.5 -5.5 -3 -5.5 3 1 -6.5 -4.5 -4.5 6 -1Z" />
      </g>
      {/* Steps */}
      <rect x="26" y="78" width="36" height="20" rx="3" fill={C.mint} />
      <rect x="62" y="60" width="36" height="38" rx="3" fill={C.green} />
      <rect x="98" y="42" width="36" height="56" rx="3" fill={C.dark} />
      <rect x="18" y="96" width="124" height="5" rx="2.5" fill={C.dark} opacity="0.2" />
      {/* Person on the top step, arm raised */}
      <g className="sa-climb">
        <circle cx="116" cy="16" r="7" fill={C.dark} />
        <path d="M108 42 V30 Q108 23 116 23 Q124 23 124 30 V42Z" fill={C.sun} />
        <path d="M122 27 L132 18" stroke={C.sun} strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* A smaller person on the first step */}
      <circle cx="44" cy="58" r="6" fill={C.dark} />
      <path d="M37 78 V68 Q37 62 44 62 Q51 62 51 68 V78Z" fill={C.white} />
    </Frame>
  );
}

/* Participate in society: people together, one raising a hand, voices shared */
export function ParticipateArt() {
  return (
    <Frame>
      <g className="sa-voice">
        <rect x="58" y="10" width="44" height="22" rx="8" fill={C.white} />
        <path d="M74 31 L72 39 L82 31Z" fill={C.white} />
        <rect x="65" y="17" width="30" height="3.5" rx="1.75" fill={C.mint} />
        <rect x="65" y="23" width="20" height="3.5" rx="1.75" fill={C.pale} />
      </g>
      <g className="sa-person">
        <circle cx="42" cy="54" r="9" fill={C.dark} />
        <path d="M28 96 V78 Q28 66 42 66 Q56 66 56 78 V96Z" fill={C.mint} />
      </g>
      <g className="sa-person">
        <circle cx="118" cy="54" r="9" fill={C.dark} />
        <path d="M104 96 V78 Q104 66 118 66 Q132 66 132 78 V96Z" fill={C.mint} />
      </g>
      {/* Centre person raising a hand */}
      <g className="sa-hand">
        <path d="M92 62 L98 40" stroke={C.green} strokeWidth="6" strokeLinecap="round" />
        <circle cx="99" cy="37" r="4" fill={C.dark} />
      </g>
      <circle cx="80" cy="50" r="10" fill={C.dark} />
      <path d="M64 98 V76 Q64 63 80 63 Q96 63 96 76 V98Z" fill={C.green} />
      <rect x="18" y="96" width="124" height="5" rx="2.5" fill={C.dark} opacity="0.2" />
    </Frame>
  );
}
