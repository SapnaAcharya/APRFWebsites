import { EvidenceIcon, InnovationIcon, SustainabilityIcon, PolicyResearchIcon, ConsultingIcon, DiscourseIcon, type AprfIcon } from "./icons";

/*
 * "Who we are" as a scene: APRF is the bridge between research and
 * policy. A research lab stands on one bank, a domed policy hall on the
 * other, and three people walk across the APRF bridge, each carrying one
 * of the ways APRF works (applied research, expert consulting, policy
 * dialogues), in the same order as the "How we work" column under it.
 * A pulse of evidence runs along the arch.
 *
 * The three parts match the three columns under the scene, and are
 * grouped (.ai-part.is-1/2/3) so hovering a column can spotlight its part:
 *   1 the lab with its three signs: evidence, innovation, sustainability
 *   2 the bridge and the people carrying the work
 *   3 the policy hall, with the people it serves on its steps
 * The river between is "the critical gap" of the official introduction.
 *
 * Decorative (aria-hidden): the meaning is in the captions under it.
 * Animations hang off .is-playing (PlayInView) and play once.
 * viewBox 0 0 1000 320. Styles: .ai-* in src/app/about/about-story.css.
 */

const DECK = 206; // top of the bridge deck
const A0 = 246, A1 = 754, RISE = 88; // arch ends and height
const archY = (x: number) => {
  const t = (x - A0) / (A1 - A0);
  return DECK - 4 * RISE * t * (1 - t);
};

function Walker({
  x, tall, tone, Icon, ground = DECK,
}: { x: number; tall: number; tone: "a" | "b" | "c"; Icon?: AprfIcon; ground?: number }) {
  const DECK = ground;
  const top = DECK - tall;
  return (
    <g className={`ai-walker is-${tone}`}>
      <path d={`M${x - 3} ${DECK} L${x - 1} ${DECK - 9} M${x + 3} ${DECK} L${x + 1} ${DECK - 9}`} className="ai-legs" />
      <rect x={x - 6} y={top + 8} width="12" height={tall - 16} rx="6" className="ai-body" />
      <circle cx={x} cy={top + 2} r="6" className="ai-head" />
      {/* the work they carry */}
      {Icon && (
        <>
          <rect x={x + 6} y={top + 8} width="26" height="26" rx="5" className="ai-card" />
          <Icon x={x + 9} y={top + 11} size={20} className="ai-card-icon" />
        </>
      )}
    </g>
  );
}

function Tree({ x, s = 1 }: { x: number; s?: number }) {
  return (
    <g className="ai-tree">
      <path d={`M${x} 214 V${214 - 16 * s}`} className="ai-trunk" />
      <circle cx={x} cy={214 - 28 * s} r={15 * s} />
      <circle cx={x - 8 * s} cy={214 - 20 * s} r={10 * s} />
    </g>
  );
}

export default function BridgeScene() {
  return (
    <svg viewBox="0 0 1000 320" className="ai-svg" aria-hidden="true">
      {/* river */}
      <rect x="0" y="250" width="1000" height="70" className="ai-river" />
      {[272, 292, 308].map((y, k) => (
        <path key={y} d={`M${300 + k * 40} ${y} q20 -6 40 0 t40 0 M${560 - k * 30} ${y + 4} q20 -6 40 0 t40 0`} className="ai-wave" />
      ))}

      {/* banks */}
      <path d="M0 214 H238 C252 240 258 280 262 320 H0 Z" className="ai-bank" />
      <path d="M1000 214 H762 C748 240 742 280 738 320 H1000 Z" className="ai-bank" />
      <path d="M0 214 H238 M762 214 H1000" className="ai-grass" />
      <text x="500" y="300" textAnchor="middle" className="ai-gap">the critical gap</text>

      {/* 1 research lab (left bank) */}
      <g className="ai-part is-1">
      <g className="ai-lab">
        <rect x="44" y="112" width="166" height="102" rx="3" className="ai-lab-body" />
        <rect x="36" y="100" width="182" height="14" rx="3" className="ai-roof" />
        {[0, 1].map((row) =>
          [0, 1, 2].map((c) => (
            <rect key={`${row}${c}`} x={62 + c * 50} y={128 + row * 34} width="30" height="22" rx="2" className="ai-win" />
          )),
        )}
        <rect x="112" y="184" width="30" height="30" rx="2" className="ai-door" />
        {/* three signs: what drives the work */}
        {[EvidenceIcon, InnovationIcon, SustainabilityIcon].map((Icon, k) => {
          const cx = 70 + k * 57;
          return (
            <g key={k}>
              <path d={`M${cx} 100 V84`} className="ai-post" />
              <circle cx={cx} cy="64" r="21" className="ai-sign" />
              <Icon x={cx - 13} y={51} size={26} className="ai-sign-icon" />
            </g>
          );
        })}
      </g>
      <Tree x={18} s={0.9} />
      </g>

      {/* 3 policy hall (right bank) */}
      <g className="ai-part is-3">
      <g className="ai-hall">
        <rect x="788" y="204" width="186" height="10" rx="2" className="ai-step" />
        <rect x="798" y="196" width="166" height="9" rx="2" className="ai-step is-up" />
        <rect x="808" y="140" width="146" height="56" className="ai-hall-wall" />
        {[0, 1, 2, 3, 4, 5].map((k) => (
          <rect key={k} x={816 + k * 23.5} y="142" width="10" height="54" className="ai-col" />
        ))}
        <rect x="798" y="126" width="166" height="15" rx="2" className="ai-hall-top" />
        <path d="M831 126 A50 46 0 0 1 931 126 Z" className="ai-dome" />
        <path d="M881 80 V126 M856 90 Q862 108 860 126 M906 90 Q900 108 902 126" className="ai-rib" />
        <rect x="874" y="70" width="14" height="12" rx="2" className="ai-hall-top" />
        <path d="M881 70 V44" className="ai-post" />
        <path d="M881 44 L903 51 L881 58 Z" className="ai-flag" />
      </g>
      {/* the people it serves, on its steps */}
      <Walker x={834} tall={36} tone="c" ground={204} />
      <Walker x={881} tall={40} tone="a" ground={204} />
      <Walker x={928} tall={34} tone="c" ground={204} />
      <Tree x={984} s={0.85} />
      </g>

      {/* 2 the APRF bridge */}
      <g className="ai-part is-2">
      <rect x="322" y="216" width="14" height="46" className="ai-pier" />
      <rect x="664" y="216" width="14" height="46" className="ai-pier" />
      {[300, 350, 400, 450, 500, 550, 600, 650, 700].map((x) => (
        <path key={x} d={`M${x} ${archY(x)} V${DECK}`} className="ai-hanger" />
      ))}
      <path d={`M${A0} ${DECK} Q500 ${DECK - 2 * RISE} ${A1} ${DECK}`} className="ai-arch" />
      <path d={`M${A0} ${DECK} Q500 ${DECK - 2 * RISE} ${A1} ${DECK}`} className="ai-arch-flow" />
      <rect x="226" y={DECK} width="548" height="11" rx="2" className="ai-deck" />

      {/* people crossing with their work */}
      <g className="ai-walkers">
        <Walker x={366} tall={42} tone="a" Icon={PolicyResearchIcon} />
        <Walker x={484} tall={40} tone="b" Icon={ConsultingIcon} />
        <Walker x={602} tall={42} tone="a" Icon={DiscourseIcon} />
      </g>
      </g>
    </svg>
  );
}
