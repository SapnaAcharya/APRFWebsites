
"use client";

import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  Lightbulb,
  Leaf,
  ArrowUpRight,
} from "lucide-react";
import { highlightPhrase, withEm } from "@/lib/content/accent";
import { missionPrinciples as principlesFrom } from "@/lib/content/mission";
import { textGetter, type ContentMap } from "@/lib/content/text";

/* Wording: Admin → About content → Mission page; the mission statement
   itself is home.mission (Admin → Homepage). Icons and colours stay here,
   one per commitment. */
const PRINCIPLE_STYLE = [
  { icon: BarChart3, className: "mission-evidence" },
  { icon: Lightbulb, className: "mission-innovation" },
  { icon: Leaf, className: "mission-sustainability" },
];

/* Words of the mission shown in the accent colour (if still in the text). */
const MISSION_HIGHLIGHT = "evidence-based, innovative policy research.";

export default function MissionSection({ text }: { text: ContentMap }) {
  const t = textGetter(text);
  const missionPrinciples = principlesFrom(text).map((p, i) => ({ ...p, ...PRINCIPLE_STYLE[i] }));

  return (
    <section className="mission-section" id="mission">
      <div className="mission-background" />
      <div className="mission-overlay" />

      <div className="container mission-container">
        <motion.div
          className="mission-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="mission-eyebrow">
            <span />
            {t("about.missionPage.eyebrow")}
            <span />
          </span>

          <h2>{withEm(t("about.missionPage.heading"))}</h2>

          <p>{t("about.missionPage.introduction")}</p>
        </motion.div>

        <motion.div
          className="mission-feature"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="mission-feature-content">
            <div className="mission-target-icon">
              <Target size={35} strokeWidth={1.5} />
            </div>

            <span className="mission-card-label">
              {t("about.missionPage.cardLabel")}
            </span>

            <h3>
              {highlightPhrase(t("home.mission"), MISSION_HIGHLIGHT, (s) => <span>{s}</span>)}
            </h3>

            <div className="mission-accent-line" />

            <p>{t("about.missionPage.supporting")}</p>

            <a href="#mission-principles" className="mission-scroll-link">
              {t("about.missionPage.link")}
              <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mission-feature-visual">
            <div className="mission-visual-symbol">
              <Target size={54} strokeWidth={1.1} />
            </div>

            <div className="mission-visual-ring mission-ring-one" />
            <div className="mission-visual-ring mission-ring-two" />

            <div className="mission-visual-caption">
              <span>{t("about.missionPage.visualLabel")}</span>
              <h3>{t("about.missionPage.visualCaption")}</h3>
            </div>
          </div>
        </motion.div>

        <div className="mission-principles" id="mission-principles">
          <div className="mission-principles-heading">
            <span>{t("about.missionPage.principlesLabel")}</span>
            <h3>{t("about.missionPage.principlesHeading")}</h3>
          </div>

          <div className="mission-principles-grid">
            {missionPrinciples.map((principle, index) => {
              const Icon = principle.icon;

              return (
                <motion.article
                  className={`mission-principle-card ${principle.className}`}
                  key={principle.number}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="mission-principle-top">
                    <span>{principle.number}</span>
                    <Icon size={26} strokeWidth={1.6} />
                  </div>

                  <h4>{principle.title}</h4>
                  <p>{principle.description}</p>

                  <div className="mission-principle-line" />
                </motion.article>
              );
            })}
          </div>
        </div>

        <div className="mission-bottom-message">
          <span />
          <p>{t("about.missionPage.closing")}</p>
          <span />
        </div>
      </div>
    </section>
  );
}
