"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useLenis } from "lenis/react";
import type { HomeText } from "@/content/pages/home";

/*
 * The homepage as five chapters. `id` is the section each one jumps to
 * (set in page.tsx or the section's component). Labels: Admin → Homepage →
 * Section menu (defaults in src/content/pages/home.ts). They follow the
 * order of the sections; chapters of hidden sections are left out.
 */
const CHAPTERS = [
  { id: "overview", label: "Overview" },
  { id: "about", label: "About" },
  { id: "research-domains", label: "Research" },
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
export default function ChapterNav({ text, order }: { text: HomeText["chapters"]; order?: string[] }) {
  // labels by position in the full list; then the chapters in page order
  // (`order`: ids of the sections shown, from page.tsx), hidden ones left out
  const orderKey = order?.join(",") ?? "";
  const chapters = useMemo(() => {
    const all = CHAPTERS.map((c, i) => ({ ...c, label: text.labels[i] ?? c.label }));
    if (!orderKey) return all;
    return orderKey
      .split(",")
      .map((id) => all.find((c) => c.id === id))
      .filter((c): c is (typeof all)[number] => !!c);
  }, [text.labels, orderKey]);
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
      chapters.forEach((c, i) => {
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
      const hero = document.getElementById(chapters[0].id);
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
  }, [chapters]);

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
      aria-label={text.navLabel}
    >
      <ol>
        {chapters.map((c, i) => {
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
