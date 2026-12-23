"use client";

import { useEffect, useRef, type ReactNode } from "react";
import {
  motion,
  animate,
  useInView,
  useMotionValue,
  useReducedMotion,
  useTransform,
  type MotionValue,
} from "framer-motion";
import RidgeLines from "./RidgeLines";
import CollabPicker from "./CollabPicker";
import type { HomeText } from "@/content/pages/home";
import { renderAccent } from "@/lib/content/accent";
import type { HomeCollaborationSettings } from "@/lib/content/home-collaboration";

/*
 * The label, closing statements (they light up one by one) and introduction
 * come from the database (SiteContent keys home.collaborate.*).
 * In a statement, *starred* words are emphasised.
 */
export type CtaStoryText = {
  label: string;
  statements: string[];
  introduction: string;
};

/* Timing (0–1 across the PLAY_SECONDS sequence) */
const PLAY_SECONDS = 3;
const INTRO_IN = [0.7, 0.9] as const;

function uniqueStatements(items: string[]): string[] {
  const seen = new Set<string>();
  return items.flatMap((item) => {
    const statement = item.trim();
    const key = statement.toLocaleLowerCase().replace(/[.!?,;:]+$/g, "").replace(/\s+/g, " ");
    if (!statement || seen.has(key)) return [];
    seen.add(key);
    return [statement];
  });
}

function Statement({
  children,
  index,
  progress,
  full,
}: {
  children: ReactNode;
  index: number;
  progress: MotionValue<number>;
  full: boolean;
}) {
  const s = index * 0.25;
  const opacity = useTransform(progress, [s, s + 0.15], [0.25, 1]);
  return (
    <motion.span className="cn-statement" style={{ opacity: full ? 1 : opacity }}>
      {children}
    </motion.span>
  );
}

/**
 * Closing call to action. The three statements light up one by one when the
 * section comes into view (about 3 seconds, once); beside them visitors pick
 * how they would like to work with APRF (CollabPicker.tsx).
 * Reduced motion: shown complete at once.
 */
export default function CtaStory({
  label,
  statements,
  introduction,
  text,
  backgroundImage,
  settings,
}: CtaStoryText & { text: HomeText["collaborate"]; backgroundImage?: string; settings: HomeCollaborationSettings }) {
  const closingStatements = uniqueStatements(statements);
  // The same Media item can be selected as the section background and as
  // option artwork. Keep it in the wide background and use the icon in the
  // option so the same picture is not repeated in two visual roles.
  const pickerSettings = backgroundImage
    ? {
        ...settings,
        ways: settings.ways.map((way) =>
          way.image === backgroundImage ? { ...way, image: null, mediaId: null } : way,
        ),
      }
    : settings;
  const ref = useRef<HTMLElement>(null);
  const reduce = !!useReducedMotion();
  const progress = useMotionValue(0);
  const inView = useInView(ref, { once: true, amount: 0.4 });
  useEffect(() => {
    if (!inView) return;
    const controls = animate(progress, 1, { duration: PLAY_SECONDS, ease: "linear" });
    return () => controls.stop();
  }, [inView, progress]);

  const introOpacity = useTransform(progress, [...INTRO_IN], [0, 1]);
  const introY = useTransform(introOpacity, [0, 1], [16, 0]);

  return (
    <section
      className={backgroundImage ? "cs cn is-static has-bg" : "cs cn is-static"}
      id="collaborate"
      data-collab-palette={settings.palette}
      ref={ref}
    >
      <div className="cs-sticky">
        {backgroundImage && (
          <div
            className="cn-background"
            aria-hidden="true"
            style={{ backgroundImage: `url(${JSON.stringify(backgroundImage)})` }}
          />
        )}
        {/* Keep the backdrop still; the collaboration picker carries the motion. */}
        {settings.showRidges && <RidgeLines still />}

        <div className="container cn-grid">
          {/* Centred section heading (same pattern on every section) */}
          <header className="cn-text home-head">
            <span className="section-label">{label}</span>

            <h2 className="section-heading cn-statements">
              {closingStatements.map((s, i) => (
                <Statement key={i} index={i} progress={progress} full={reduce || settings.motion === "still"}>
                  {renderAccent(s, (text, k) => <em key={k}>{text}</em>)}
                </Statement>
              ))}
            </h2>

            <motion.p
              className="cn-intro"
              style={reduce || settings.motion === "still" ? undefined : { opacity: introOpacity, y: introY }}
            >
              {introduction}
            </motion.p>
          </header>

          <div className="cn-visual" id="collaboration-art">
            <CollabPicker text={text} settings={pickerSettings} />
          </div>
        </div>
      </div>
    </section>
  );
}
