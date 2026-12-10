"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { PolicyResearchIcon, PublicationsIcon, NetworkIcon } from "./icons";

/*
 * The page's closing moment: the road from "Mission & vision" arrives and
 * forks into three paths, one to each next step. As the page scrolls the
 * road and its three paths light up together (no step comes first), the
 * sun rises over the Himalaya, and the three signposts light when the
 * paths reach them. --f (0..1) is set on the section from the scroll.
 *
 * Desktop: the signposts stand at the ends of the paths in the landscape.
 * Narrow screens: one trunk line with three branches to stacked signposts.
 * The vision statement itself is shown once, in MissionRoad.
 * Styles: .vf-* in src/app/about/about-story.css.
 */

const ACTIONS = [
  { href: "/policy-research", title: "Explore our research", text: "Economic, social and environmental policy.", Icon: PolicyResearchIcon },
  { href: "/publications", title: "Read our publications", text: "Reports, briefs, articles and more.", Icon: PublicationsIcon },
  { href: "/contact", title: "Partner with us", text: "Collaborate on research and policy.", Icon: NetworkIcon },
];

/* Scene geometry (viewBox 0 0 1100 520). The signposts stand on the path ends. */
const FORK = { x: 550, y: 470 };
const ENDS = [
  { x: 190, y: 392 },
  { x: 550, y: 392 },
  { x: 910, y: 392 },
];
const PATHS = [
  `M${FORK.x} ${FORK.y} C470 455 260 450 ${ENDS[0].x} ${ENDS[0].y}`,
  `M${FORK.x} ${FORK.y} L${ENDS[1].x} ${ENDS[1].y}`,
  `M${FORK.x} ${FORK.y} C630 455 840 450 ${ENDS[2].x} ${ENDS[2].y}`,
];
const STARS = [[90, 40], [210, 90], [330, 30], [460, 70], [640, 40], [760, 95], [880, 35], [1010, 80], [140, 150], [980, 160]];

export default function VisionFinale() {
  const reduce = !!useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const sceneRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: sceneRef, offset: ["start 0.9", "end 0.85"] });
  const [lit, setLit] = useState(false);

  const apply = (p: number) => {
    ref.current?.style.setProperty("--f", Math.min(1, Math.max(0, p)).toFixed(3));
    const on = p >= 0.92;
    setLit((l) => (l === on ? l : on));
  };
  useMotionValueEvent(scrollYProgress, "change", (p) => {
    if (!reduce) apply(p);
  });
  useEffect(() => {
    const id = requestAnimationFrame(() => apply(reduce ? 1 : scrollYProgress.get()));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reduce]);

  return (
    <section ref={ref} className={`ui-section is-dark ui-on-dark vf${lit ? " is-lit" : ""}`}>
      <div className="ui-container vf-inner">
        <span className="ui-label">Where the road leads</span>
        <h2 className="vf-title">
          Join us on the road to <em>our vision.</em>
        </h2>
        <p className="vf-lead">Choose where to go next.</p>

        <div className="vf-scene" ref={sceneRef}>
          <svg className="vf-art" viewBox="0 0 1100 520" preserveAspectRatio="none" aria-hidden="true">
            <defs>
              <radialGradient id="vf-sun">
                <stop offset="0" stopColor="#9be8bb" stopOpacity=".6" />
                <stop offset="1" stopColor="#9be8bb" stopOpacity="0" />
              </radialGradient>
              <linearGradient id="vf-ground" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#0f3b2a" />
                <stop offset="1" stopColor="#0a2a1d" />
              </linearGradient>
            </defs>

            {/* stars, fading as the day comes */}
            <g className="vf-stars">
              {STARS.map(([x, y]) => (
                <circle key={`${x}-${y}`} cx={x} cy={y} r="1.6" />
              ))}
            </g>

            {/* the sun rising behind the mountains */}
            <g className="vf-sunrise">
              <circle cx="550" cy="170" r="190" fill="url(#vf-sun)" className="vf-glow" />
              <circle cx="550" cy="178" r="46" className="vf-sun" />
            </g>
            <path d="M0 210 L90 160 L150 186 L240 120 L310 170 L370 152 L460 196 L540 178 L590 196 L650 170 L720 190 L800 128 L870 166 L940 142 L1030 180 L1100 150 V520 H0 Z" className="vf-range is-far" />
            <path d="M240 120 L226 130 L238 128 L244 136 L251 128 L259 131 Z M800 128 L786 139 L797 136 L804 145 L811 137 L821 140 Z M940 142 L928 151 L938 149 L943 156 L950 150 L957 152 Z" className="vf-snow" />
            <path d="M0 250 C140 222 260 226 400 244 S650 252 760 238 S990 214 1100 240 V520 H0 Z" fill="url(#vf-ground)" />

            {/* the road arriving, then three paths: one to each next step */}
            <path d={`M500 520 L${FORK.x - 14} ${FORK.y} L${FORK.x + 14} ${FORK.y} L600 520 Z`} className="vf-road" />
            {PATHS.map((d, i) => (
              <path key={`t${i}`} d={d} className="vf-path-track" />
            ))}
            <path d={`M550 520 L${FORK.x} ${FORK.y}`} pathLength={1} className="vf-path-glow is-trunk" />
            {PATHS.map((d, i) => (
              <path key={`g${i}`} d={d} pathLength={1} className={`vf-path-glow is-${i}`} />
            ))}
            <circle cx={FORK.x} cy={FORK.y} r="7" className="vf-fork" />
            {ENDS.map((e, i) => (
              <circle key={`e${i}`} cx={e.x} cy={e.y} r="8" className="vf-end" />
            ))}
          </svg>

          <ul className="vf-actions">
            {ACTIONS.map(({ href, title, text, Icon }, i) => (
              <li
                key={href}
                className="vf-post"
                style={{ "--x": `${((ENDS[i].x / 1100) * 100).toFixed(2)}%`, "--y": `${((ENDS[i].y / 520) * 100).toFixed(2)}%` } as React.CSSProperties}
              >
                <Link href={href} className="vf-action">
                  <span className="vf-action-icon">
                    <Icon size={26} />
                  </span>
                  <b>{title}</b>
                  <small>{text}</small>
                  <span className="vf-go">
                    Go <ArrowUpRight size={15} aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
