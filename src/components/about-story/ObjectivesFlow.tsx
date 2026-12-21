"use client";

// client: the approved data lives in a client module (components/about/KeyObjectives)
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { StepTag } from "./story";
import PlayInView from "./PlayInView";
import ObjectiveScene from "./ObjectiveScenes";
import type { AboutObjective } from "@/lib/content/about";
import { withEm } from "@/lib/content/accent";
import type { AboutText } from "@/content/pages/about";
import type { AboutObjectivesVisualSettings } from "@/lib/content/about-objectives-visuals";
import Image from "next/image";

/*
 * The seven key objectives as ONE centred graphic (no second list):
 * a hub-and-spoke map around "APRF's objectives". Each objective shows
 * its own small illustration (ObjectiveScenes), its title and its
 * one-line summary, and links to where it continues on the site.
 *
 * The objectives are independent (the approved content gives no sequence
 * or ranking), so every objective has the same size, they are spaced
 * evenly in the official list order, and they all appear together.
 * Only APRF's official wording is used: the titles, and each objective's
 * full official description, shown in the hub on hover (it grows to fit)
 * and kept in each node for screen readers. Narrow screens show the titles;
 * the descriptions are on /about/objectives (one link below).
 *
 * Desktop: the ring. Narrow screens: the hub, then a balanced grid.
 * Titles and summaries come unchanged from components/about/KeyObjectives.tsx.
 * Styles: .ob-* in src/app/about/about-story.css.
 */

/* Where each objective continues on the site; pages with real content only.
   Policy Discourse has no page yet (events are "coming soon"), so it opens
   the full objectives page. */
const NEXT: Record<string, string> = {
  "policy-research": "/policy-research",
  "market-research": "/policy-research/economic",
  "consulting-services": "/contact",
  "capacity-development": "/contact",
  "policy-discourse": "/about/objectives",
  "research-publications": "/publications",
  "collaboration-partnerships": "/contact",
};

/* node positions on an even ring around the hub, in % of the map
   (slightly flattened so the whole graphic fits one screen) */
const RX = 38;
const RY = 37;
const place = (i: number, count: number) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / Math.max(count, 1);
  return { x: 50 + RX * Math.cos(a), y: 50 + RY * Math.sin(a) };
};

export default function ObjectivesFlow({
  objectives,
  heading,
  intro,
  hubTitle,
  labels,
  visuals,
}: {
  objectives: AboutObjective[];
  heading: string;
  intro: string;
  hubTitle: string;
  labels: AboutText["objectives"];
  visuals: AboutObjectivesVisualSettings;
}) {
  /* the objective being hovered / focused; its summary shows in the hub */
  const [active, setActive] = useState<string | null>(null);

  if (objectives.length === 0) return null;

  return (
    <section className="ui-section ob" id="objectives">
      <div className="ui-container">
        <StepTag ids={["objectives"]} />
        <SectionHeading
          title={withEm(heading)}
          intro={intro}
          align="center"
        />

        <PlayInView className="ob-map" dataAttributes={{ "data-ob-motion": visuals.motion, "data-ob-palette": visuals.palette }}>
          <svg className="ob-spokes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            {visuals.showOrbit && <ellipse cx="50" cy="50" rx={RX} ry={RY} className="ob-orbit" />}
            {visuals.showSpokes && objectives.map((o, i) => {
              const p = place(i, objectives.length);
              return (
                <g key={o.id} className={`ob-spoke-g is-${o.id}`} data-objective-id={o.id}>
                  <line x1="50" y1="50" x2={p.x} y2={p.y} className="ob-spoke" />
                  <line x1="50" y1="50" x2={p.x} y2={p.y} className="ob-pulse" />
                </g>
              );
            })}
          </svg>

          {visuals.showHub && <div className={`ob-hub${active ? " is-showing" : ""}`}>
            <span className="ob-hub-ring" aria-hidden="true" />
            <div className="ob-hub-panel is-default">
              <span className="ob-hub-mark" aria-hidden="true">APRF</span>
              <h3>{hubTitle}</h3>
              <span className="ob-hub-hint" aria-hidden="true">{labels.hint}</span>
            </div>
            {/* visual echo of the node summary; screen readers get it from the node itself */}
            {objectives.map((o) => (
              <div
                key={o.id}
                className={`ob-hub-panel is-detail${active === o.id ? " is-on" : ""}`}
                aria-hidden="true"
              >
                <span className="ob-hub-title">{o.title}</span>
                <span className="ob-hub-desc">{o.detail}</span>
              </div>
            ))}
          </div>}

          <ul className="ob-nodes" onMouseLeave={() => setActive(null)}>
            {objectives.map((o, i) => {
              const p = place(i, objectives.length);
              const artwork = visuals.artwork[o.id];
              return (
                <li
                  key={o.id}
                  className={`ob-node is-${o.id}`}
                  data-objective-id={o.id}
                  style={{ "--x": `${p.x}%`, "--y": `${p.y}%` } as React.CSSProperties}
                >
                  <Link
                    href={artwork?.href ?? NEXT[o.id] ?? "/about/objectives"}
                    onMouseEnter={() => setActive(o.id)}
                    onFocus={() => setActive(o.id)}
                    onBlur={() => setActive(null)}
                  >
                    <span className="ob-node-icon">{artwork?.image ? <Image src={artwork.image} alt="" width={88} height={88} /> : <ObjectiveScene id={artwork?.scene ?? o.id} />}</span>
                    <span className="ob-node-label">{o.title}</span>
                    <span className="ob-node-sum">{o.detail}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </PlayInView>

        <p className="ob-more">
          <Link href="/about/objectives">
            {labels.readMore} <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
