/*
 * Close-up views for the three environmental research areas
 * (EnvironmentalPolicyAreas): a weather station and tree planting on a
 * protected riverbank, a community solar workshop, and a waste sorting
 * facility. They go one step closer than the valley windows in
 * EnvironmentalValleyScenes.tsx, so the two sets of drawings never repeat.
 * Decorative only (aria-hidden); the area title and text sit beside each.
 * Parts with an ex-* class move gently once the area has scrolled into view
 * (styles in src/app/policy-research/environmental/environmental-story.css).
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
  stone: "#a9bdb1",
  panel: "#24506a",
  soil: "#c79a3a",
};

function Frame({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 360 220" className="ex-art" aria-hidden="true" focusable="false">
      <rect width="360" height="220" fill={C.sky} />
      <rect y="180" width="360" height="40" fill={C.pale} />
      {children}
    </svg>
  );
}

function Person({ x, body, scale = 1 }: { x: number; body: string; scale?: number }) {
  return (
    <g transform={`translate(${x} 180) scale(${scale})`}>
      <circle cx="0" cy="-48" r="9" fill={C.dark} />
      <rect x="-11" y="-37" width="22" height="26" rx="8" fill={body} />
      <path d="M-5 -11 V0 M5 -11 V0" stroke={C.dark} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/* Climate Action: a weather station, people planting trees, and a protected riverbank */
function ClimateField() {
  return (
    <Frame>
      {/* river behind its embankment */}
      <path d="M220 180 C 250 170 300 176 360 168 V220 H220 Z" fill={C.water} opacity="0.8" />
      <path className="ex-ripple" d="M248 196 H274 M300 188 H330 M286 206 H316" stroke={C.white} strokeWidth="2.5" strokeLinecap="round" />
      {[214, 236, 258].map((x, i) => (
        <rect key={x} x={x} y={i % 2 ? 160 : 164} width="20" height={i % 2 ? 20 : 16} rx="2" fill={C.stone} stroke={C.dark} strokeWidth="1.5" />
      ))}
      {/* weather station */}
      <path d="M48 180 V70" stroke={C.dark} strokeWidth="4" />
      <g className="ex-vane" style={{ transformOrigin: "48px 66px" }}>
        {[0, 120, 240].map((a) => {
          const r = (a * Math.PI) / 180;
          const x = Math.round(48 + 20 * Math.cos(r));
          const y = Math.round(66 + 20 * Math.sin(r));
          return (
            <g key={a}>
              <path d={`M48 66 L${x} ${y}`} stroke={C.dark} strokeWidth="2.5" />
              <circle cx={x} cy={y} r="5" fill={C.sun} />
            </g>
          );
        })}
      </g>
      <rect x="34" y="112" width="28" height="22" rx="3" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <path d="M40 120 H56 M40 127 H50" stroke={C.green} strokeWidth="2.5" strokeLinecap="round" />
      {/* young trees, the newest being planted */}
      {[96, 128].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="150" width="4" height="30" fill={C.dark} />
          <circle cx={x} cy="140" r="16" fill={C.green} />
        </g>
      ))}
      <g className="ex-sapling">
        <path d="M172 180 V160" stroke={C.dark} strokeWidth="3" />
        <ellipse cx="166" cy="160" rx="8" ry="4.5" fill={C.green} />
        <ellipse cx="179" cy="154" rx="8" ry="4.5" fill={C.mint} />
      </g>
      <path d="M160 180 Q172 172 186 180 Z" fill={C.soil} />
      <Person x={196} body={C.sun} scale={0.95} />
      <path d="M188 150 L176 166" stroke={C.dark} strokeWidth="4" strokeLinecap="round" />
      {/* sun through a cloud */}
      <circle cx="300" cy="44" r="18" fill={C.sun} />
      <g className="ex-cloud">
        <circle cx="262" cy="52" r="13" fill={C.white} />
        <circle cx="280" cy="46" r="16" fill={C.white} />
        <rect x="250" y="52" width="46" height="12" rx="6" fill={C.white} />
      </g>
    </Frame>
  );
}

/* Green Economy: a community solar workshop with panels, a battery and a local market */
function SolarWorkshop() {
  return (
    <Frame>
      {/* workshop with solar roof */}
      <rect x="24" y="96" width="120" height="84" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <path d="M16 98 L84 62 L152 98 Z" fill={C.dark} />
      {[38, 66, 94].map((x) => (
        <g key={x}>
          <path d={`M${x} 92 L${x + 10} 76 H${x + 32} L${x + 22} 92 Z`} fill={C.panel} stroke={C.mint} strokeWidth="1" />
          <path className="ex-glint" d={`M${x + 12} 80 H${x + 18} L${x + 14} 86 H${x + 8} Z`} fill={C.white} opacity="0.7" />
        </g>
      ))}
      <rect x="70" y="140" width="28" height="40" fill={C.green} />
      <rect x="36" y="118" width="24" height="18" rx="2" fill={C.mint} stroke={C.dark} strokeWidth="2" />
      <rect x="110" y="118" width="24" height="18" rx="2" fill={C.mint} stroke={C.dark} strokeWidth="2" />
      {/* battery charging */}
      <rect x="160" y="132" width="26" height="44" rx="4" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="168" y="126" width="10" height="6" rx="1.5" fill={C.dark} />
      <rect className="ex-charge" x="165" y="140" width="16" height="32" rx="2" fill={C.green} />
      <path d="M144 150 H160" stroke={C.sun} strokeWidth="3" strokeDasharray="4 4" className="ex-wire" />
      {/* market stall with local produce */}
      <rect x="214" y="104" width="110" height="14" fill={C.green} />
      <path d="M214 118 H324 V124 H214 Z M236 104 V124 M258 104 V124 M280 104 V124 M302 104 V124" fill={C.white} stroke={C.green} strokeWidth="1" />
      <path d="M220 124 V180 M318 124 V180" stroke={C.dark} strokeWidth="3" />
      <rect x="218" y="146" width="102" height="12" rx="2" fill={C.dark} />
      {[234, 252, 270, 288, 306].map((x, i) => (
        <circle key={x} cx={x} cy="141" r="6" fill={i % 2 ? C.green : C.sun} />
      ))}
      <Person x={250} body={C.mint} scale={0.9} />
      <Person x={292} body={C.sun} scale={0.75} />
    </Frame>
  );
}

/* Pollution Control and Waste Management: sorting waste, a conveyor, a clean outflow */
function SortingFacility() {
  return (
    <Frame>
      <rect x="150" y="70" width="190" height="110" fill={C.white} stroke={C.dark} strokeWidth="2.5" />
      <rect x="142" y="60" width="206" height="14" rx="3" fill={C.dark} />
      <circle cx="245" cy="104" r="20" fill={C.green} />
      <g className="ex-cycle" style={{ transformOrigin: "245px 104px" }}>
        <path d="M235 96 A12 12 0 0 1 255 97" fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
        <path d="M255 97 L256 89 M255 97 L248 96" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
        <path d="M254 112 A12 12 0 0 1 234 111" fill="none" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
        <path d="M234 111 L233 119 M234 111 L241 112" stroke={C.white} strokeWidth="3" strokeLinecap="round" />
      </g>
      {/* conveyor carrying sorted items into the facility */}
      <rect x="20" y="150" width="160" height="10" rx="5" fill={C.dark} />
      {[34, 70, 106, 142].map((x) => (
        <circle key={x} cx={x} cy="155" r="3" fill={C.stone} />
      ))}
      <g className="ex-items">
        <rect x="36" y="138" width="12" height="12" rx="2" fill={C.sun} />
        <rect x="80" y="140" width="14" height="10" rx="2" fill={C.water} />
        <rect x="122" y="136" width="10" height="14" rx="2" fill={C.green} />
      </g>
      <path d="M40 160 V180 M160 160 V180" stroke={C.dark} strokeWidth="3" />
      {/* a worker sorting */}
      <Person x={60} body={C.green} scale={0.9} />
      {/* sorted bins */}
      {[
        { x: 186, c: C.green },
        { x: 216, c: C.sun },
        { x: 246, c: C.water },
      ].map(({ x, c }) => (
        <g key={x}>
          <rect x={x} y="150" width="24" height="30" rx="3" fill={c} />
          <rect x={x - 2} y="145" width="28" height="6" rx="2" fill={C.dark} />
        </g>
      ))}
      {/* clean outflow and clear air */}
      <path d="M290 180 C 310 186 330 184 360 190 V220 H280 Z" fill={C.water} opacity="0.8" />
      <g className="ex-birds">
        <path d="M60 50 q5 -5 10 0 q5 -5 10 0 M88 64 q4 -4 8 0 q4 -4 8 0" fill="none" stroke={C.dark} strokeWidth="2" strokeLinecap="round" />
      </g>
      <rect x="304" y="146" width="4" height="34" fill={C.dark} />
      <circle cx="306" cy="138" r="14" fill={C.green} />
    </Frame>
  );
}

/* An area added in the admin: an open landscape with its icon on a signboard */
function OpenLandscape({ icon }: { icon: AreaIconKey }) {
  const Icon = AREA_ICONS[icon];
  return (
    <Frame>
      <path d="M0 180 L70 110 L130 160 L200 96 L280 168 L360 120 V180 Z" fill={C.mint} opacity="0.55" />
      <circle cx="300" cy="44" r="16" fill={C.sun} />
      <rect x="150" y="70" width="96" height="72" rx="8" fill={C.white} stroke={C.dark} strokeWidth="3" />
      <rect x="194" y="142" width="8" height="38" fill={C.dark} />
      <Icon x={174} y={82} width={48} height={48} color={C.green} strokeWidth={1.7} />
      {[48, 92, 304].map((x) => (
        <g key={x}>
          <rect x={x - 2} y="150" width="4" height="30" fill={C.dark} />
          <circle cx={x} cy="142" r="13" fill={C.green} />
        </g>
      ))}
    </Frame>
  );
}

const INTERIORS = [ClimateField, SolarWorkshop, SortingFacility];

/** The original area's own close-up (index), or a generic landscape with its icon. */
export default function EnvironmentalAreaInterior({ index, icon }: { index: number | null; icon: AreaIconKey }) {
  const Interior = index === null ? undefined : INTERIORS[index];
  return Interior ? <Interior /> : <OpenLandscape icon={icon} />;
}
