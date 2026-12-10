"use client";

import { Fragment, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMotionValueEvent, useScroll } from "framer-motion";
import { ChevronDown } from "lucide-react";
import Button from "@/components/ui/Button";
import AprfBuilding from "./AprfBuilding";
import { pillars } from "@/components/about/CorePillars";
import { values } from "@/components/about/InstitutionalValues";
import { PILLAR_ICONS, VALUE_ICONS } from "./icons";
import { objectives } from "@/components/about/KeyObjectives";

/*
 * The About banner as text scrollytelling. On desktop the banner stays
 * pinned while the visitor scrolls, and the text itself tells the story:
 *
 *   stage 0  the official introduction reveals line by line with the
 *            scroll, each line sliding up into place
 *   stage 1-4  one sentence builds, clause by clause, while the APRF
 *            building grows the matching floor:
 *              APRF stands on core pillars,  (pillars light up)
 *              guided by its values,         (values floor drops in)
 *              delivering key objectives,    (objectives floor)
 *              toward its vision.            (flag and beacon)
 *            Under it, one short line shows what each clause means.
 *   stage 5  the whole sentence reads as APRF's summary; calls to action
 *
 * The reveal is driven by a CSS variable (--ink) written straight from
 * the scroll position, so it scrubs smoothly both ways without re-renders;
 * only the stage (a small integer) is React state.
 *
 * Phones and reduced motion: an ordinary static banner (introduction,
 * full building), because the sections below tell the same story.
 * Styles: .ahs-* in src/app/about/about-story.css.
 */

const INTRO =
  "The Apex Policy Research Foundation (APRF) is an independent, research-driven think tank committed to resolving the most pressing economic, social, and environmental challenges facing the world.";

/* scroll progress (0-1) at which each stage starts */
const STARTS = [0, 0.3, 0.44, 0.58, 0.72, 0.86];
/* where the progress bars jump to, one per part */
const JUMPS = [0.26, 0.37, 0.51, 0.65, 0.79];
/* fraction of the scroll over which the introduction inks in */
const INK_SPAN = 0.24;
/* building state per stage: [levels built, level in focus] */
const BUILD: [number, number][] = [[0, -1], [0, 0], [1, 1], [2, 2], [3, 3], [3, -1]];

const CLAUSES = [
  { lead: "APRF stands on", key: "core pillars," },
  { lead: "guided by", key: "its values," },
  { lead: "delivering", key: "key objectives," },
  { lead: "toward", key: "its vision." },
];

const WORDS = INTRO.split(" ");

/**
 * The introduction, one span per word. After layout each word is tagged
 * with the visual line it sits on (--j), and the paragraph with its line
 * count (--lines), so whole lines can reveal together; re-measured when
 * the paragraph resizes. Until measured every word counts as line 0,
 * so the text is fully visible before JavaScript runs.
 */
function LineText() {
  const ref = useRef<HTMLParagraphElement>(null);
  useEffect(() => {
    const p = ref.current;
    if (!p) return;
    const measure = () => {
      const words = p.querySelectorAll<HTMLElement>(".ahs-w");
      let line = -1;
      let top = -Infinity;
      words.forEach((w) => {
        if (w.offsetTop > top + 4) { line++; top = w.offsetTop; }
        w.style.setProperty("--j", String(line));
      });
      p.style.setProperty("--lines", String(line + 1));
    };
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(p);
    document.fonts?.ready.then(measure);
    return () => ro.disconnect();
  }, []);
  return (
    <p ref={ref} className="ui-hero-intro ahs-lines">
      {WORDS.map((w, i) => (
        <Fragment key={i}>
          {i > 0 && " "}
          <span className="ahs-w">{w}</span>
        </Fragment>
      ))}
    </p>
  );
}

export default function AboutHeroStory() {
  const ref = useRef<HTMLElement>(null);
  const [stage, setStage] = useState(0);
  const [pinned, setPinned] = useState(true);

  // pinned storytelling only on wide screens without reduced motion
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 901px) and (prefers-reduced-motion: no-preference)");
    const sync = () => setPinned(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  const apply = (p: number) => {
    const el = ref.current;
    if (!el) return;
    if (!pinned) {
      el.style.removeProperty("--ink");
      return;
    }
    // the first line is shown at once; the rest follow with the scroll
    el.style.setProperty("--ink", Math.min(1, p / INK_SPAN).toFixed(3));
    let s = 0;
    while (s < STARTS.length - 1 && p >= STARTS[s + 1]) s++;
    setStage(s);
  };
  useMotionValueEvent(scrollYProgress, "change", apply);
  // sync on mount / when switching between pinned and static
  useEffect(() => {
    const id = requestAnimationFrame(() => apply(scrollYProgress.get()));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pinned]);

  const current = pinned ? stage : 0;
  const [shown, focus] = pinned ? BUILD[current] : [3, -1];
  const part = Math.min(current, JUMPS.length - 1);

  /** Jump to a part (progress bars). */
  const goTo = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: top + span * JUMPS[i], behavior: "smooth" });
  };

  const sceneClass = (on: boolean, past: boolean) => `ahs-scene${on ? " is-active" : past ? " is-past" : ""}`;
  const detailClass = (s: number) => `ahs-detail${current === s ? " is-active" : ""}`;
  const clauseClass = (k: number) =>
    `ahs-clause${current >= k + 1 ? " is-lit" : ""}${current === k + 1 ? " is-current" : ""}`;

  return (
    <section ref={ref} className="ui-hero has-aside ahs" aria-label="About APRF">
      <div className="ahs-sticky">
        <div className="ui-hero-inner">
          <div className="ui-hero-copy ahs-copy">
            <nav aria-label="Breadcrumb">
              <ol className="ui-breadcrumb">
                <li><Link href="/">Home</Link></li>
                <li><span aria-current="page">About</span></li>
              </ol>
            </nav>

            <div className="ahs-scenes">
              {/* stage 0: who we are, the introduction inks in */}
              <div className={sceneClass(current === 0, current > 0)}>
                <span className="ui-label">About APRF</span>
                <h1>
                  Bridging research
                  <em> and real-world policy.</em>
                </h1>
                <LineText />
                <div className="ui-hero-actions">
                  <Button href="/policy-research">Explore our research</Button>
                  <Button href="#mission" variant="ghost">Our mission</Button>
                </div>
              </div>

              {/* stages 1-5: the sentence that builds with the building */}
              <div className={sceneClass(current > 0, false)}>
                <span className="ui-label">APRF at a glance</span>
                <h2 className={`ahs-sentence${current === 5 ? " is-done" : ""}`}>
                  {CLAUSES.map((c, k) => (
                    <span key={c.key} className={clauseClass(k)}>
                      {c.lead} <b>{c.key}</b>
                    </span>
                  ))}
                </h2>

                <div className="ahs-details">
                  <ul className={`${detailClass(1)} ahs-chips is-tight`}>
                    {pillars.map((p) => {
                      const Icon = PILLAR_ICONS[p.id];
                      return <li key={p.id}><Icon size={20} />{p.title}</li>;
                    })}
                  </ul>
                  <ul className={`${detailClass(2)} ahs-chips is-tight`}>
                    {values.map((v) => {
                      const Icon = VALUE_ICONS[v.id];
                      return <li key={v.id}><Icon size={20} />{v.title}</li>;
                    })}
                  </ul>
                  {/* the objectives are independent: plain chips, no order implied */}
                  <ul className={`${detailClass(3)} ahs-chips is-tight is-text`}>
                    {objectives.map((o) => (
                      <li key={o.id}>{o.title}</li>
                    ))}
                  </ul>
                  {/* the vision itself is shown once, in the Mission & Vision section */}
                  <div className={`${detailClass(4)} ui-hero-actions`}>
                    <Button href="#mission">Our mission and vision</Button>
                  </div>
                  <div className={`${detailClass(5)} ui-hero-actions`}>
                    <Button href="#mission">Explore the story</Button>
                    <Button href="/contact" variant="ghost">Partner with us</Button>
                  </div>
                </div>
              </div>
            </div>

            {/* progress: one bar per part, plus a scroll cue */}
            <div className="ahs-progress" aria-hidden={!pinned}>
              {JUMPS.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  className={`ahs-dot${i === part && current < 5 ? " is-on" : i < part || current === 5 ? " is-done" : ""}`}
                  aria-label={`Go to part ${i + 1} of ${JUMPS.length}`}
                  tabIndex={pinned ? 0 : -1}
                  onClick={() => goTo(i)}
                />
              ))}
              <span className="ahs-cue">
                {current === 0 ? "Scroll to read our story" : current < 5 ? "Keep scrolling to build APRF" : "Scroll on to explore each part"}
                <ChevronDown size={16} aria-hidden="true" />
              </span>
            </div>
          </div>

          <div className="ui-hero-aside">
            <AprfBuilding shown={shown} focus={focus} caption={!pinned} />
          </div>
        </div>
      </div>
    </section>
  );
}
