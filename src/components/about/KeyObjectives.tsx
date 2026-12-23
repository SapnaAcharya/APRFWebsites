
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  FileSearch,
  TrendingUp,
  BriefcaseBusiness,
  GraduationCap,
  MessagesSquare,
  BookOpen,
  Handshake,
  ArrowUpRight,
  type LucideIcon,
} from "lucide-react";
import type { AboutObjective } from "@/lib/content/about";
import { renderAccent } from "@/lib/content/accent";
import { textGetter, type ContentMap } from "@/lib/content/text";
import type { AboutText } from "@/content/pages/about";

/* Objective text comes from the database (Objective table) and is passed
   in by the page. Each objective's key picks its icon here. */
const OBJECTIVE_ICONS: Record<string, LucideIcon> = {
  "policy-research": FileSearch,
  "market-research": TrendingUp,
  "consulting-services": BriefcaseBusiness,
  "capacity-development": GraduationCap,
  "policy-discourse": MessagesSquare,
  "research-publications": BookOpen,
  "collaboration-partnerships": Handshake,
};

export default function KeyObjectives({ items, text, labels }: { items: AboutObjective[]; text: ContentMap; labels: AboutText["objectivesPage"] }) {
  const t = textGetter(text);
  const objectives = items.map((o) => ({ ...o, Icon: OBJECTIVE_ICONS[o.id] ?? FileSearch }));
  const [activeId, setActiveId] = useState(objectives[0]?.id ?? "");

  if (objectives.length === 0) return null;

  const activeObjective =
    objectives.find((item) => item.id === activeId) || objectives[0];

  const ActiveIcon = activeObjective.Icon;

  return (
    <section className="key-objectives-section" id="objectives">
      <div className="container">
        <motion.div
          className="key-objectives-heading"
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
        >
          <span className="section-label">{t("about.objectivesPage.label")}</span>

          <h2 className="section-heading">
            {renderAccent(t("about.objectivesPage.heading"), (s, k) => <span key={k}>{s}</span>)}
          </h2>

          <p className="section-description">{t("about.objectivesPage.introduction")}</p>
        </motion.div>

        <div className="objectives-experience">
          <div className="objectives-list">
            {objectives.map((objective, index) => {
              const Icon = objective.Icon;
              const isActive = activeId === objective.id;

              return (
                <motion.button
                  key={objective.id}
                  type="button"
                  className={`objective-item objective-${objective.color} ${
                    isActive ? "is-active" : ""
                  }`}
                  onClick={() => setActiveId(objective.id)}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -15 : 15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  aria-pressed={isActive}
                >
                  <span className="objective-number">{objective.number}</span>

                  <span className="objective-icon">
                    <Icon size={22} strokeWidth={1.8} />
                  </span>

                  <span className="objective-item-text">
                    <strong>{objective.title}</strong>
                    <small>{objective.description}</small>
                  </span>

                  <ArrowUpRight
                    className="objective-arrow"
                    size={18}
                  />
                </motion.button>
              );
            })}
          </div>

          <div className="objective-detail-area">
            <AnimatePresence mode="wait">
              <motion.article
                key={activeObjective.id}
                className={`objective-detail-card objective-${activeObjective.color}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="objective-detail-top">
                  <span className="objective-detail-number">
                    {labels.numberLabel} {activeObjective.number}
                  </span>
                  <span className="objective-detail-label">
                    {t("about.objectivesPage.detailLabel")}
                  </span>
                </div>

                <div className="objective-detail-icon">
                  <ActiveIcon size={38} strokeWidth={1.6} />
                </div>

                <h3>{activeObjective.title}</h3>

                <p>{activeObjective.detail}</p>

                <div className="objective-detail-bottom">
                  <span>{t("about.objectivesPage.detailFooter")}</span>
                  <span className="objective-detail-count">
                    {activeObjective.number} / {String(objectives.length).padStart(2, "0")}
                  </span>
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="objective-navigation-hint">
              <span className="objective-hint-line" />
              {labels.hint}
            </div>
          </div>
        </div>

        <motion.div
          className="objectives-closing"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="objectives-closing-line" />
          <div className="objectives-closing-content">
            <span>{labels.sloganLine1}</span>
            <strong>{labels.sloganLine2}</strong>
          </div>
          <div className="objectives-closing-line" />
        </motion.div>
      </div>
    </section>
  );
}
