
"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Landmark,
  Users,
  Leaf,
  Globe2,
  ArrowUpRight,
} from "lucide-react";
import { highlightPhrase, withEm } from "@/lib/content/accent";
import { textGetter, type ContentMap } from "@/lib/content/text";

/* Wording: Admin → About content → Vision page; the vision statement itself
   is home.vision (Admin → Homepage). Icons stay here, one per aspiration. */
const IMPACT_ICONS = [Landmark, Users, Leaf];

/* Words of the vision shown in the accent colour (if still in the text). */
const VISION_HIGHLIGHT = "evidence-based policy innovation";

export default function VisionSection({ text }: { text: ContentMap }) {
  const t = textGetter(text);
  const visionImpacts = IMPACT_ICONS.map((icon, i) => ({
    icon,
    title: t(`about.visionPage.impact${i + 1}Title`),
    description: t(`about.visionPage.impact${i + 1}Text`),
  }));

  return (
    <section className="vision-section" id="vision">
      <div className="vision-background" />

      <div className="vision-overlay" />

      <div className="container vision-container">
        <motion.div
          className="vision-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="vision-eyebrow">
            <span />
            {t("about.visionPage.eyebrow")}
            <span />
          </span>

          <h2>{withEm(t("about.visionPage.heading"))}</h2>

          <p>{t("about.visionPage.introduction")}</p>
        </motion.div>

        <motion.div
          className="vision-main"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <div className="vision-statement">
            <div className="vision-icon">
              <Eye size={34} strokeWidth={1.5} />
            </div>

            <span className="vision-card-label">
              {t("about.visionPage.cardLabel")}
            </span>

            <h3>
              {highlightPhrase(t("home.vision"), VISION_HIGHLIGHT, (s) => <span>{s}</span>)}
            </h3>

            <div className="vision-accent-line" />

            <p>{t("about.visionPage.supporting")}</p>
          </div>

          <div className="vision-visual">
            <div className="vision-globe">
              <Globe2 size={46} strokeWidth={1} />
            </div>

            <div className="vision-orbit vision-orbit-one" />
            <div className="vision-orbit vision-orbit-two" />

            <div className="vision-visual-caption">
              <span>{t("about.visionPage.visualLabel")}</span>
              <strong>{t("about.visionPage.visualCaption")}</strong>
            </div>

            <div className="vision-visual-tag">
              <ArrowUpRight size={15} />
              {t("about.visionPage.visualTag")}
            </div>
          </div>
        </motion.div>

        <motion.div
          className="vision-impact"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="vision-impact-heading">
            <span>{t("about.visionPage.impactLabel")}</span>
            <h3>{t("about.visionPage.impactHeading")}</h3>
          </div>

          <div className="vision-impact-items">
            {visionImpacts.map((item, i) => {
              const Icon = item.icon;

              return (
                <div className="vision-impact-item" key={i}>
                  <div className="vision-impact-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
