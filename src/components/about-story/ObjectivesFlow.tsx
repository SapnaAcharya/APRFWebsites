"use client";

// client: the approved data lives in a client module (components/about/KeyObjectives)
import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SectionHeading from "@/components/ui/SectionHeading";
import { StepTag } from "./story";
import PlayInView from "./PlayInView";
import ObjectiveScene from "./ObjectiveScenes";
import { objectives } from "@/components/about/KeyObjectives";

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
const place = (i: number) => {
  const a = -Math.PI / 2 + (i * 2 * Math.PI) / objectives.length;
  return { x: 50 + RX * Math.cos(a), y: 50 + RY * Math.sin(a) };
};

export default function ObjectivesFlow() {
  /* the objective being hovered / focused; its summary shows in the hub */
  const [active, setActive] = useState<string | null>(null);

  return (
    <section className="ui-section ob" id="objectives">
      <div className="ui-container">
        <StepTag ids={["objectives"]} />
        <SectionHeading
          title="Seven pathways"
          accent="for lasting impact."
          intro="Through our key objectives, APRF advances evidence-based research and policy solutions."
          align="center"
        />

        <PlayInView className="ob-map">
          <svg className="ob-spokes" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <ellipse cx="50" cy="50" rx={RX} ry={RY} className="ob-orbit" />
            {objectives.map((o, i) => {
              const p = place(i);
              return (
                <g key={o.id} className={`ob-spoke-g is-${o.id}`}>
                  <line x1="50" y1="50" x2={p.x} y2={p.y} className="ob-spoke" />
                  <line x1="50" y1="50" x2={p.x} y2={p.y} className="ob-pulse" />
                </g>
              );
            })}
          </svg>

          <div className={`ob-hub${active ? " is-showing" : ""}`}>
            <span className="ob-hub-ring" aria-hidden="true" />
            <div className="ob-hub-panel is-default">
              <span className="ob-hub-mark" aria-hidden="true">APRF</span>
              <h3>APRF’s objectives</h3>
              <span className="ob-hub-hint" aria-hidden="true">Point to an objective</span>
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
          </div>

          <ul className="ob-nodes" onMouseLeave={() => setActive(null)}>
            {objectives.map((o, i) => {
              const p = place(i);
              return (
                <li
                  key={o.id}
                  className={`ob-node is-${o.id}`}
                  style={{ "--x": `${p.x}%`, "--y": `${p.y}%` } as React.CSSProperties}
                >
                  <Link
                    href={NEXT[o.id]}
                    onMouseEnter={() => setActive(o.id)}
                    onFocus={() => setActive(o.id)}
                    onBlur={() => setActive(null)}
                  >
                    <span className="ob-node-icon"><ObjectiveScene id={o.id} /></span>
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
            Read the full description of each objective <ArrowRight size={16} aria-hidden="true" />
          </Link>
        </p>
      </div>
    </section>
  );
}
