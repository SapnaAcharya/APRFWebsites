"use client";

import { Fragment, useEffect, useRef, type CSSProperties, type ReactNode } from "react";

/**
 * A paragraph that is always fully shown, with a reading highlight that
 * follows the scroll, line by line: lines above the reading position are at
 * full colour, lines still ahead are faded. Scrolling back fades them again.
 *
 *   <ReadAlong text="Economic development is shaped by ..." />
 *   <ReadAlong as="p" className="section-description" text="..." />
 *
 * - Lines are the paragraph's real wrapped lines, measured in the browser,
 *   so they stay correct at any screen width or font size.
 * - The page renders the text at full colour; fading starts only once the
 *   script runs, so text is never hidden without JavaScript.
 * - "Reduce motion" turned on: the text stays plain and static.
 * - Screen readers get the paragraph as one sentence (see SR_ONLY).
 *
 * trigger="load" (for text already on screen when the page opens, such as
 * a hero): the lines brighten one after another once, starting after
 * delay ms, instead of following the scroll.
 *
 * marks: small icons placed before named phrases, e.g.
 *   marks={[{ phrase: "Public finance", icon: <Landmark size={15} /> }]}
 * (decorative; they fade with their line).
 * onProgress(readWords): called whenever the number of read words changes,
 * so a graphic can follow the reading (only while the effect runs).
 *
 * Tuning: READ_LINE is how far down the window (0 = top, 1 = bottom) a line
 * must pass to count as read; DIM is the opacity of lines still ahead.
 */
type Tag = "h1" | "h2" | "p" | "span" | "div";

type Props = {
  text: string;
  as?: Tag;
  className?: string;
  id?: string;
  trigger?: "scroll" | "load";
  delay?: number;
  marks?: { phrase: string; icon: ReactNode }[];
  onProgress?: (readWords: number) => void;
};

const norm = (w: string) => w.toLowerCase().replace(/[^a-z0-9]/g, "");

const READ_LINE = 0.62;
const DIM = 0.4;
const LOAD_STEP = 420; // ms between lines in trigger="load"

/* Same visually-hidden pattern as TextReveal: read aloud, kept out of copy. */
const SR_ONLY: CSSProperties = {
  userSelect: "none",
  position: "absolute",
  width: 1,
  height: 1,
  margin: -1,
  padding: 0,
  overflow: "hidden",
  clip: "rect(0 0 0 0)",
  whiteSpace: "nowrap",
  border: 0,
};

export default function ReadAlong({
  text,
  as: Tag = "p",
  className,
  id,
  trigger = "scroll",
  delay = 0,
  marks,
  onProgress,
}: Props) {
  const ref = useRef<HTMLElement | null>(null);
  const progressRef = useRef(onProgress);
  useEffect(() => {
    progressRef.current = onProgress;
  });
  const words = text.split(/\s+/).filter(Boolean);

  // Word index where each marked phrase starts -> its icon
  const iconAt = new Map<number, ReactNode>();
  const keys = words.map(norm);
  for (const m of marks ?? []) {
    const p = m.phrase.split(/\s+/).map(norm);
    for (let i = 0; i + p.length <= keys.length; i++) {
      if (p.every((w, j) => keys[i + j] === w)) {
        iconAt.set(i, m.icon);
        break;
      }
    }
  }

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const spans = Array.from(el.querySelectorAll<HTMLElement>("[data-ra]"));
    // Each line: its centre (relative to the paragraph top) and its words.
    let lines: { mid: number; els: HTMLElement[] }[] = [];
    let readCount = -1;
    let frame = 0;
    const onLoad = trigger === "load";
    let timed = 0; // lines read so far, in trigger="load"
    const timers: number[] = [];

    const paint = (n: number) => {
      let read = 0;
      lines.forEach((line, i) => {
        const o = i < n ? "1" : String(DIM);
        line.els.forEach((s) => {
          s.style.opacity = o;
          if (i < n && s.dataset.ra === "w") read++;
        });
      });
      progressRef.current?.(read);
    };

    const measure = () => {
      const byTop = new Map<number, HTMLElement[]>();
      const base = el.getBoundingClientRect().top;
      for (const s of spans) {
        const top = Math.round(s.getBoundingClientRect().top - base);
        const row = byTop.get(top);
        if (row) row.push(s);
        else byTop.set(top, [s]);
      }
      lines = [...byTop.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([top, els]) => ({ mid: top + els[0].offsetHeight / 2, els }));
      readCount = -1;
      update();
    };

    const update = () => {
      frame = 0;
      let n = 0;
      if (onLoad) n = timed;
      else {
        const top = el.getBoundingClientRect().top;
        const mark = window.innerHeight * READ_LINE;
        while (n < lines.length && top + lines[n].mid <= mark) n++;
      }
      if (n !== readCount) {
        readCount = n;
        paint(n);
      }
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    for (const s of spans) s.style.transition = `opacity ${onLoad ? 0.6 : 0.35}s ease`;
    measure();
    if (onLoad) {
      const step = () => {
        timed++;
        update();
        if (timed < lines.length) timers.push(window.setTimeout(step, LOAD_STEP));
      };
      timers.push(window.setTimeout(step, delay));
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
    }
    window.addEventListener("resize", measure);
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    document.fonts?.ready.then(measure);

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", measure);
      ro.disconnect();
      timers.forEach((t) => clearTimeout(t));
      if (frame) cancelAnimationFrame(frame);
      for (const s of spans) {
        s.style.opacity = "";
        s.style.transition = "";
      }
    };
  }, [text, trigger, delay]);

  return (
    <Tag
      ref={(node: HTMLElement | null) => {
        ref.current = node;
      }}
      className={className}
      id={id}
    >
      <span style={SR_ONLY}>{text}</span>
      {words.map((w, i) => (
        <Fragment key={i}>
          {iconAt.has(i) ? (
            <span data-ra="i" className="ra-icon" aria-hidden="true">
              {iconAt.get(i)}
            </span>
          ) : null}
          <span data-ra="w" aria-hidden="true">
            {w}
          </span>
          {i < words.length - 1 ? " " : null}
        </Fragment>
      ))}
    </Tag>
  );
}
