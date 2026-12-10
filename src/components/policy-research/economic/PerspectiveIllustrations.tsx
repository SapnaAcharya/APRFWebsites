/*
 * Four small flat illustrations for "Economic policies influence" (step 1 of
 * PerspectiveStory): resources, industries, employment, innovation.
 * Decorative only (aria-hidden); the label under each says what it means.
 * Parts with an art-* class move on hover (styles in economic-story.css).
 * Palette: site greens plus one warm sun and one river blue.
 */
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

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 160 110" className="pv-illus" aria-hidden="true" focusable="false">
      <rect width="160" height="110" rx="18" fill={C.bg} />
      {children}
    </svg>
  );
}

/* How resources are managed: mountains, fields, a river and trees */
export function ResourcesArt() {
  return (
    <Frame>
      <circle className="art-sun" cx="124" cy="28" r="11" fill={C.sun} />
      <path d="M0 80 L36 42 L62 66 L96 30 L160 84 V110 H0Z" fill={C.mint} />
      <path d="M96 30 L108 43 L101 41 L95 45 L89 39Z" fill={C.white} />
      <path d="M36 42 L45 52 L39 50 L33 53 L29 49Z" fill={C.white} />
      <path d="M0 90 Q40 78 80 88 T160 86 V110 H0Z" fill={C.green} />
      <path className="art-river" d="M52 110 C60 100 76 96 92 95 S124 92 138 86" fill="none" stroke={C.water} strokeWidth="6" strokeLinecap="round" />
      <g className="art-tree" fill={C.dark}>
        <rect x="21" y="78" width="3" height="10" rx="1" />
        <circle cx="22.5" cy="75" r="7" />
      </g>
      <g className="art-tree" fill={C.dark}>
        <rect x="131" y="74" width="3" height="10" rx="1" />
        <circle cx="132.5" cy="71" r="7" />
      </g>
    </Frame>
  );
}

/* How industries grow: a factory with a chimney */
export function IndustriesArt() {
  return (
    <Frame>
      <g className="art-smoke" fill={C.pale}>
        <circle cx="118" cy="20" r="6" />
        <circle cx="128" cy="13" r="8" />
        <circle cx="140" cy="18" r="6" />
      </g>
      <rect x="112" y="26" width="12" height="52" rx="2" fill={C.dark} />
      <path d="M30 86 V56 L52 44 V56 L74 44 V56 L96 44 V86Z" fill={C.green} />
      <rect x="96" y="58" width="34" height="28" fill={C.dark} />
      <g fill={C.mint}>
        <rect x="38" y="64" width="10" height="9" rx="2" />
        <rect x="56" y="64" width="10" height="9" rx="2" />
        <rect x="74" y="64" width="10" height="9" rx="2" />
        <rect x="104" y="66" width="8" height="8" rx="2" />
        <rect x="116" y="66" width="8" height="8" rx="2" />
      </g>
      <rect x="20" y="86" width="120" height="5" rx="2.5" fill={C.dark} opacity="0.25" />
    </Frame>
  );
}

/* How employment opportunities develop: three people and a briefcase */
export function EmploymentArt() {
  return (
    <Frame>
      <g className="art-person">
        <circle cx="52" cy="40" r="10" fill={C.dark} />
        <path d="M36 88 V70 Q36 56 52 56 Q68 56 68 70 V88Z" fill={C.mint} />
      </g>
      <g className="art-person">
        <circle cx="108" cy="40" r="10" fill={C.dark} />
        <path d="M92 88 V70 Q92 56 108 56 Q124 56 124 70 V88Z" fill={C.mint} />
      </g>
      <circle cx="80" cy="34" r="12" fill={C.dark} />
      <path d="M60 92 V70 Q60 52 80 52 Q100 52 100 70 V92Z" fill={C.green} />
      <rect x="70" y="72" width="20" height="15" rx="3" fill={C.dark} />
      <path d="M76 72 V68 H84 V72" fill="none" stroke={C.dark} strokeWidth="2.5" />
      <rect x="70" y="77" width="20" height="2" fill={C.green} />
    </Frame>
  );
}

/* How innovation contributes: a lightbulb over a laptop */
export function InnovationArt() {
  return (
    <Frame>
      <g className="art-rays" stroke={C.sun} strokeWidth="3" strokeLinecap="round">
        <path d="M80 8 V14" />
        <path d="M58 16 L62 21" />
        <path d="M102 16 L98 21" />
        <path d="M52 34 H58" />
        <path d="M102 34 H108" />
      </g>
      <circle className="art-bulb" cx="80" cy="34" r="14" fill={C.sun} />
      <rect x="74" y="46" width="12" height="7" rx="2" fill={C.dark} />
      <rect x="40" y="58" width="80" height="34" rx="5" fill={C.dark} />
      <rect x="45" y="63" width="70" height="24" rx="3" fill={C.green} />
      <g fill={C.mint}>
        <rect x="51" y="68" width="30" height="4" rx="2" />
        <rect x="51" y="76" width="44" height="4" rx="2" />
      </g>
      <path d="M30 92 H130 L124 99 H36Z" fill={C.green} />
    </Frame>
  );
}
