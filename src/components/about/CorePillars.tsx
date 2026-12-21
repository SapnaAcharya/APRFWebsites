"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Microscope,
  Lightbulb,
  Leaf,
  ArrowRight,
  ArrowUpRight,
  X,
  type LucideIcon,
} from "lucide-react";
import type { AboutPillar } from "@/lib/content/about";
import { renderAccent } from "@/lib/content/accent";
import { textGetter, type ContentMap } from "@/lib/content/text";
import type { AboutText } from "@/content/pages/about";

/* Pillar text comes from the database (CorePillar table) and is passed in
   by the page. Each pillar's key picks its icon here. */
const PILLAR_ICONS: Record<string, LucideIcon> = {
  evidence: Microscope,
  innovation: Lightbulb,
  sustainability: Leaf,
};

type Pillar = AboutPillar & { icon: LucideIcon };

export default function CorePillars({ items, text, labels }: { items: AboutPillar[]; text: ContentMap; labels: AboutText["pillarsPage"] }) {
  const t = textGetter(text);
  const pillars: Pillar[] = items.map((p) => ({ ...p, icon: PILLAR_ICONS[p.id] ?? Microscope }));
  const [activePillar, setActivePillar] = useState<Pillar | null>(null);

  return (
    <section className="core-pillars-section" id="core-pillars">
      <div className="core-pillars-background" />
      <div className="core-pillars-overlay" />

      <div className="container core-pillars-container">
        <motion.div
          className="core-pillars-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="core-pillars-eyebrow">
            <span />
            {t("about.pillarsPage.eyebrow")}
            <span />
          </span>

          <h2>{renderAccent(t("about.pillarsPage.heading"), (s, k) => <em key={k}>{s}</em>)}</h2>

          <p>{t("about.pillarsPage.introduction")}</p>
        </motion.div>

        {/* Central interconnected pillar visual */}

        <motion.div
          className="pillars-showcase"
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="pillars-connection pillars-connection-one" />
          <div className="pillars-connection pillars-connection-two" />
          <div className="pillars-connection pillars-connection-three" />

          <div className="pillars-center">
            <div className="pillars-center-mark">APRF</div>
            <span>{labels.tagline}</span>
            <div className="pillars-center-line" />
            <strong>{labels.sloganLine1}<br />{labels.sloganLine2}</strong>
          </div>

          {pillars.map((pillar) => {
            const Icon = pillar.icon;

            return (
              <motion.button
                type="button"
                key={pillar.id}
                className={`pillar-orbit pillar-orbit-${pillar.color}`}
                onClick={() => setActivePillar(pillar)}
                whileHover={{ y: -7 }}
                whileTap={{ scale: 0.97 }}
                aria-label={`Learn more about ${pillar.title}`}
              >
                <span className="pillar-orbit-icon">
                  <Icon size={31} strokeWidth={1.6} />
                </span>

                <strong>{pillar.title}</strong>
                <small>{pillar.subtitle}</small>
                <span className="pillar-orbit-number">{pillar.number}</span>
              </motion.button>
            );
          })}
        </motion.div>

        {/* Three pillar information cards */}

        <div className="core-pillars-grid">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;

            return (
              <motion.article
                key={pillar.id}
                className={`core-pillar-card core-pillar-${pillar.color}`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.12 }}
              >
                <div className="core-pillar-card-top">
                  <div className="core-pillar-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                  <span>{pillar.number}</span>
                </div>

                <h3>{pillar.title}</h3>
                <p className="core-pillar-subtitle">
                  {pillar.subtitle}
                </p>
                <p className="core-pillar-description">
                  {pillar.description}
                </p>

                <button
                  type="button"
                  className="core-pillar-link"
                  onClick={() => setActivePillar(pillar)}
                >
                  {labels.learnMore} <ArrowRight size={15} />
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Closing statement */}

        <div className="core-pillars-closing">
          <span />
          <p>{t("about.pillarsPage.closing")}</p>
          <span />
        </div>
      </div>

      {/* Pillar detail dialog */}

      <AnimatePresence>
        {activePillar && (
          <motion.div
            className="pillar-detail-backdrop"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePillar(null)}
          >
            <motion.div
              className={`pillar-detail-dialog pillar-detail-${activePillar.color}`}
              role="dialog"
              aria-modal="true"
              aria-labelledby="pillar-detail-title"
              initial={{ opacity: 0, y: 25, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 15, scale: 0.97 }}
              transition={{ duration: 0.25 }}
              onClick={(event) => event.stopPropagation()}
            >
              <button
                type="button"
                className="pillar-detail-close"
                onClick={() => setActivePillar(null)}
                aria-label="Close pillar details"
              >
                <X size={20} />
              </button>

              <div className="pillar-detail-icon">
                <activePillar.icon size={31} />
              </div>

              <span className="pillar-detail-label">
                {labels.numberLabel} {activePillar.number}
              </span>

              <h3 id="pillar-detail-title">
                {activePillar.title}
              </h3>

              <p className="pillar-detail-subtitle">
                {activePillar.subtitle}
              </p>

              <p className="pillar-detail-description">
                {activePillar.detail}
              </p>

              <h4>{t("about.pillarsPage.focusLabel")}</h4>

              <ul>
                {activePillar.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>

              <button
                type="button"
                className="pillar-detail-done"
                onClick={() => setActivePillar(null)}
              >
                {labels.close} <ArrowUpRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}