"use client";

import { useEffect, useState } from "react";
import { STORY as STEP_IDS, useStory } from "./story";

/*
 * Sticky map of the About story: Pillars → Values → Objectives → Mission
 * → Vision. Before the story starts it reads as an overview row; while
 * scrolling through it, it sticks to the top and lights up the current
 * step (steps already passed stay filled). Each step is a jump link.
 * Styles: .sp-* in src/app/about/about-story.css.
 */
export default function StoryProgress() {
  const STORY = useStory();
  const [current, setCurrent] = useState(-1);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      raf = 0;
      const line = window.innerHeight * 0.4;
      let idx = -1;
      STEP_IDS.forEach((s, i) => {
        const el = document.getElementById(s.id);
        if (el && el.getBoundingClientRect().top < line) idx = i;
      });
      setCurrent(idx);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <nav className="sp" aria-label="About APRF, step by step">
      <ol className="sp-list">
        {STORY.map((s, i) => {
          const state = i === current ? " is-current" : i < current ? " is-done" : "";
          return (
            <li key={s.id} className={`sp-step${state}`}>
              <a href={`#${s.id}`} aria-current={i === current ? "step" : undefined}>
                <span className="sp-icon" aria-hidden="true">
                  <s.Icon size={17} strokeWidth={1.9} />
                </span>
                <span className="sp-text">
                  <b>{s.name}</b>
                  <small>{s.role}</small>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
