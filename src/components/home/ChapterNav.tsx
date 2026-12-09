"use client";

import { useEffect, useRef, useState } from "react";
import { useLenis } from "lenis/react";

/*
 * The homepage as seven chapters. `id` is the section each one jumps to
 * (set in page.tsx or the section's component). Edit labels here.
 */
const CHAPTERS = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "research-domains", label: "Research" },
  { id: "nepal", label: "Nepal" },
  { id: "publications", label: "Our work" },
  { id: "vision-mission", label: "Vision & Mission" },
  { id: "collaborate", label: "Collaborate" },
];

/** Space left for the sticky site header when jumping to a chapter. */
const HEADER_OFFSET = 80;

/**
 * Small chapter indicator on the right edge (wide screens only). Shows where
 * the reader is in the story; the chapter name appears briefly on change and
 * on hover. Hidden on the hero and on narrow screens (see home.css).
 */
export default function ChapterNav() {
  const lenis = useLenis();
  const [active, setActive] = useState(0);
  const [visible, setVisible] = useState(false);
  const [flash, setFlash] = useState(false);
  const flashTimer = useRef<number | undefined>(undefined);
  const activeRef = useRef(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = 0;
      CHAPTERS.forEach((c, i) => {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top <= line) current = i;
      });
      setActive(current);

      // Briefly show the chapter name whenever the chapter changes.
      if (current !== activeRef.current) {
        activeRef.current = current;
        setFlash(true);
        window.clearTimeout(flashTimer.current);
        flashTimer.current = window.setTimeout(() => setFlash(false), 1800);
      }

      // Show after the hero; hide again once the footer comes into view.
      const hero = document.getElementById(CHAPTERS[0].id);
      const footer = document.querySelector("footer");
      const pastHero = hero ? hero.getBoundingClientRect().bottom < line : true;
      const atFooter = footer
        ? footer.getBoundingClientRect().top < window.innerHeight * 0.6
        : false;
      setVisible(pastHero && !atFooter);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(frame);
      window.clearTimeout(flashTimer.current);
    };
  }, []);

  const go = (id: string) => (e: React.MouseEvent<HTMLAnchorElement>) => {
    const el = document.getElementById(id);
    if (!el) return;
    e.preventDefault();
    // Keep Lenis's own anchor handler (on window) from re-scrolling
    // without the header offset.
    e.stopPropagation();
    if (lenis) {
      lenis.scrollTo(el, { offset: -HEADER_OFFSET });
    } else {
      window.scrollTo({
        top: el.getBoundingClientRect().top + window.scrollY - HEADER_OFFSET,
      });
    }
    history.replaceState(null, "", `#${id}`);
  };

  return (
    <nav
      className={`chapter-nav${visible ? " is-visible" : ""}`}
      aria-label="Homepage sections"
    >
      <ol>
        {CHAPTERS.map((c, i) => {
          const isActive = i === active;
          return (
            <li key={c.id} className={isActive ? "is-active" : undefined}>
              <a
                href={`#${c.id}`}
                onClick={go(c.id)}
                aria-current={isActive ? "true" : undefined}
                tabIndex={visible ? undefined : -1}
              >
                <span
                  className={`chapter-nav-label${
                    isActive && flash ? " is-flash" : ""
                  }`}
                >
                  {c.label}
                </span>
                <span className="chapter-nav-num">0{i + 1}</span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
