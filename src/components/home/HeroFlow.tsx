"use client";

import { motion, useReducedMotion } from "framer-motion";
import Image from "next/image";
import type { ReactNode } from "react";
import { EASE } from "@/components/motion/tokens";
import type { HomeHeroFlowSettings, HomeHeroFlowStageId } from "@/lib/content/home-hero-flow";

const STEP = 0.9;

export default function HeroFlow({ settings }: { settings: HomeHeroFlowSettings }) {
  const reduce = !!useReducedMotion();
  const still = reduce || settings.motion === "still";

  const draw = (d: string, at: number) => settings.motion === "draw" ? (
    <motion.path d={d} initial={still ? false : { pathLength: 0, opacity: 0 }} animate={{ pathLength: 1, opacity: 1 }} transition={{ duration: 0.9, delay: at, ease: EASE }} />
  ) : <path d={d} />;

  const icons: Record<HomeHeroFlowStageId, (at: number) => ReactNode> = {
    evidence: (at) => <>
      {draw("M10 52 H46", at)}
      {draw("M16 52 V40 M25 52 V32 M34 52 V37", at + 0.1)}
      {draw("M40 15 a11 11 0 1 1 0 22 a11 11 0 1 1 0 -22", at + 0.25)}
      {draw("M48 34 L56 42", at + 0.45)}
    </>,
    policy: (at) => <>
      {draw("M9 25 L32 12 L55 25 Z", at)}
      {draw("M16 29 V45 M26 29 V45 M38 29 V45 M48 29 V45", at + 0.15)}
      {draw("M12 49 H52 M9 54 H55", at + 0.3)}
    </>,
    impact: (at) => <>
      {draw("M16 54 H48", at)}
      {draw("M32 54 V28", at + 0.1)}
      {draw("M32 40 C 22 40 15 34 15 24 C 25 24 32 30 32 40 Z", at + 0.25)}
      {draw("M32 32 C 32 21 39 13 51 13 C 51 25 43 32 32 32 Z", at + 0.35)}
    </>,
  };

  return (
    <figure className="hero-flow" id="hero-flow" aria-label={`${settings.description} ${settings.stages.map((stage) => `${stage.title}: ${stage.caption}${stage.supportingText ? `; ${stage.supportingText}` : ""}`).join("; ")}`} data-hf-palette={settings.palette}>
      <figcaption className="hf-label">{settings.title}</figcaption>
      <div className="hf-row">
        {settings.stages.map((stage, index) => {
          const at = 0.6 + index * STEP;
          const initial = still ? false : { opacity: 0, y: settings.motion === "rise" ? 14 : 0 };
          const animate = settings.motion === "float" && !still ? { opacity: 1, y: [0, -5, 0] } : { opacity: 1, y: 0 };
          const transition = settings.motion === "float" && !still
            ? { opacity: { duration: 0.6, delay: at - 0.2 }, y: { duration: 5, ease: "easeInOut" as const, repeat: Infinity } }
            : { duration: 0.6, delay: at - 0.2, ease: EASE };
          return (
            <div className="hf-item" key={stage.id}>
              <motion.div className="hf-stage" initial={initial} animate={animate} transition={transition}>
                {settings.showIcons && <div className="hf-icon">
                  {stage.image ? <Image src={stage.image} alt="" width={56} height={56} sizes="56px" /> : <svg viewBox="0 0 64 64" aria-hidden="true">{icons[stage.id](at)}</svg>}
                </div>}
                <strong>{stage.title}</strong>
                <span className="hf-caption">{stage.caption}</span>
                {stage.supportingText && <small className="hf-supporting">{stage.supportingText}</small>}
              </motion.div>
              {settings.showConnectors && index < settings.stages.length - 1 && (
                <div className="hf-link" aria-hidden="true">
                  <motion.i className="hf-link-line" initial={still ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ duration: settings.motion === "draw" ? 0.5 : 0, delay: still ? 0 : at + 0.55, ease: EASE }} />
                  {settings.showTravelingDot && !still && <i className="hf-dot" style={{ animationDelay: `${at + 1.2 + index * 0.6}s` }} />}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </figure>
  );
}
