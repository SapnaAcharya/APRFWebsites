"use client";

import { useEffect, useRef, useState } from "react";
import { areaIcon, type PolicyArea } from "../areaRegistry";

/*
 * Navigation for the focus areas (EconomicFocusAreas).
 * - Wide screens: a vertical rail pinned beside the areas. The area being
 *   read is highlighted and a progress line fills as the visitor scrolls.
 * - Narrower screens: a plain grid of links above the areas.
 * It also reveals each area's scene and diagram step by step (.ed-s) the
 * first time the area scrolls into view.
 *
 * Everything is fully visible on first render, without JavaScript and with
 * "reduce motion"; hiding-before-reveal starts only once the effect runs
 * (.is-anim on the section).
 * Styles: .ef-rail* and the reveal rules in economic-story.css.
 */
type RailArea = Pick<PolicyArea, "anchor" | "number" | "title" | "icon">;

export default function FocusAreaRail({ areas }: { areas: RailArea[] }) {
  const navRef = useRef<HTMLElement>(null);
  const fillRef = useRef<HTMLSpanElement>(null);
  const [active, setActive] = useState(-1);

  useEffect(() => {
    const section = navRef.current?.closest(".ef");
    if (!section) return;
    const areas = Array.from(section.querySelectorAll<HTMLElement>(".ef-area"));
    if (!areas.length) return;

    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.45;
      let idx = -1;
      areas.forEach((a, i) => {
        if (a.getBoundingClientRect().top <= line) idx = i;
      });
      setActive(idx);
      if (fillRef.current) {
        const first = areas[0].getBoundingClientRect().top;
        const last = areas[areas.length - 1].getBoundingClientRect().bottom;
        const p = Math.min(1, Math.max(0, (line - first) / (last - first)));
        fillRef.current.style.transform = `scaleY(${p})`;
      }
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    let io: IntersectionObserver | undefined;
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      section.classList.add("is-anim");
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((e) => {
            if (e.isIntersecting) {
              e.target.classList.add("is-in");
              io?.unobserve(e.target);
            }
          });
        },
        { rootMargin: "0px 0px -18% 0px", threshold: 0.12 },
      );
      areas.forEach((a) => io?.observe(a));
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
      io?.disconnect();
      section.classList.remove("is-anim");
    };
  }, []);

  return (
    <nav ref={navRef} className="ef-rail" aria-label="Economic research focus areas">
      <span className="ef-rail-track" aria-hidden="true">
        <span ref={fillRef} className="ef-rail-fill" />
      </span>
      <ol style={{ "--cols": Math.min(areas.length, 5) } as React.CSSProperties}>
        {areas.map((a, i) => {
          const Icon = areaIcon(a.icon);
          const state = i === active ? "is-active" : i < active ? "is-done" : undefined;
          return (
            <li key={a.anchor} className={state}>
              <a href={`#${a.anchor}`} aria-current={i === active ? "true" : undefined}>
                <span className="ef-rail-dot" aria-hidden="true">
                  <Icon size={18} strokeWidth={1.8} />
                </span>
                <span className="ef-rail-text">
                  <small>{a.number}</small>
                  {a.title}
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
