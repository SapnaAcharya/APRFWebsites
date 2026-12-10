import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { MarketResearchIcon, CommunityIcon, SustainabilityIcon, type AprfIcon } from "./icons";
import PlayInView from "./PlayInView";

/*
 * "The challenges we tackle" as a picture: three overlapping circles,
 * economic, social and environmental, with APRF where all three meet
 * (the official "interdisciplinary approach"). Two rings around them
 * show the reach: Nepal (solid) and beyond (dashed).
 *
 * The circles are decoration (aria-hidden, mouse-only links); the list
 * beside them carries the same three areas as real links to the
 * research pages, where the details live (the About page stays an
 * overview). Hovering either one spotlights that circle.
 * On first view the circles slide together and APRF appears (once).
 * The quoted line is official wording; do not edit.
 * viewBox 0 0 440 440. Styles: .ch-* in src/app/about/about-story.css.
 */

const C = 220; // centre
const SPREAD = 50; // circle centres from the middle
const R = 84; // circle radius

type Area = { id: string; name: string; href: string; Icon: AprfIcon; angle: number };

const AREAS: Area[] = [
  { id: "economic", name: "Economic", href: "/policy-research/economic", Icon: MarketResearchIcon, angle: -90 },
  { id: "social", name: "Social", href: "/policy-research/social", Icon: CommunityIcon, angle: 150 },
  { id: "environmental", name: "Environmental", href: "/policy-research/environmental", Icon: SustainabilityIcon, angle: 30 },
];

const at = (angle: number, dist: number) => {
  const a = (angle * Math.PI) / 180;
  return [C + Math.cos(a) * dist, C + Math.sin(a) * dist] as const;
};

export default function ChallengesVenn() {
  return (
    <PlayInView className="ch">
      <div className="ch-visual">
        <svg viewBox="0 0 440 440" className="ch-svg" aria-hidden="true">
          {/* reach: Nepal and beyond */}
          <circle cx={C} cy={C} r="206" className="ch-ring is-beyond" />
          <circle cx={C} cy={C} r="170" className="ch-ring is-nepal" />

          {/* the three challenge areas */}
          {AREAS.map((a) => {
            const [cx, cy] = at(a.angle, SPREAD);
            const [lx, ly] = at(a.angle, SPREAD + 40);
            const [dx, dy] = at(a.angle, 46).map((v) => v - C);
            return (
              <Link
                key={a.id}
                href={a.href}
                tabIndex={-1}
                className={`ch-circle is-${a.id}`}
                style={{ "--dx": `${dx}px`, "--dy": `${dy}px` } as React.CSSProperties}
              >
                <circle cx={cx} cy={cy} r={R} className="ch-fill" />
                <circle cx={lx} cy={ly - 12} r="18" className="ch-badge" />
                <a.Icon x={lx - 11} y={ly - 23} size={22} className="ch-icon" />
                <text x={lx} y={ly + 22} textAnchor="middle" className="ch-name">{a.name}</text>
              </Link>
            );
          })}

          {/* APRF where all three meet */}
          <g className="ch-core">
            <circle cx={C} cy={C} r="25" />
            <text x={C} y={C + 4.5} textAnchor="middle">APRF</text>
          </g>

          {/* ring labels, read top to bottom: Nepal and beyond */}
          <g className="ch-tag is-nepal">
            <rect x={C - 34} y={378} width="68" height="24" rx="12" />
            <text x={C} y={394.5} textAnchor="middle">Nepal</text>
          </g>
          <g className="ch-tag is-beyond">
            <rect x={C - 48} y={414} width="96" height="24" rx="12" />
            <text x={C} y={430.5} textAnchor="middle">and beyond</text>
          </g>
        </svg>
      </div>

      <div className="ch-copy">
        <span className="ui-label">The challenges we tackle</span>
        <h3 className="ch-title">Where the challenges <em>meet.</em></h3>
        <blockquote className="ch-quote">
          “Resolving the most pressing economic, social, and environmental challenges facing the
          world.”
        </blockquote>
        <ul className="ch-list">
          {AREAS.map(({ id, name, href, Icon }) => (
            <li key={id}>
              <Link href={href} className={`ch-link is-${id}`}>
                <span className="ch-link-icon"><Icon size={20} /></span>
                <span>{name} research</span>
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </PlayInView>
  );
}
