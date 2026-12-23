"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShieldCheck,
  Award,
  Handshake,
  Scale,
  Globe2,
  ArrowUpRight,
  CheckCircle2,
  type LucideIcon,
} from "lucide-react";
import type { AboutValue } from "@/lib/content/about";
import { renderAccent } from "@/lib/content/accent";
import { textGetter, type ContentMap } from "@/lib/content/text";
import type { AboutText } from "@/content/pages/about";

/* Value text comes from the database (InstitutionalValue table) and is
   passed in by the page. Each value's key picks its icon here. */
const VALUE_ICONS: Record<string, LucideIcon> = {
  integrity: ShieldCheck,
  excellence: Award,
  collaboration: Handshake,
  "non-partisanship": Scale,
  "global-perspective": Globe2,
};

export default function InstitutionalValues({ items, text, labels }: { items: AboutValue[]; text: ContentMap; labels: AboutText["valuesPage"] }) {
  const t = textGetter(text);
  const values = items.map((v) => ({ ...v, Icon: VALUE_ICONS[v.id] ?? ShieldCheck }));
  const [activeValue, setActiveValue] = useState(values[0]?.id ?? "");

  if (values.length === 0) return null;

  const selectedValue =
    values.find((value) => value.id === activeValue) || values[0];

  const SelectedIcon = selectedValue.Icon;

  return (
    <section className="institutional-values-section" id="values">
      <div className="container">
        <motion.div
          className="institutional-values-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">{t("about.valuesPage.label")}</span>

          <h2 className="section-heading">
            {renderAccent(t("about.valuesPage.heading"), (s, k) => <span key={k}>{s}</span>)}
          </h2>

          <p className="section-description">{t("about.valuesPage.introduction")}</p>
        </motion.div>

        <div className="values-layout">
          <motion.div
            className="values-visual"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65 }}
          >
            <div className="values-visual-glow" />

            <div className="values-orbit values-orbit-one" />
            <div className="values-orbit values-orbit-two" />

            <div className="values-center">
              <div className="values-center-mark">APRF</div>
              <span>{labels.tagline}</span>
            </div>

            {values.map((value, index) => {
              const Icon = value.Icon;

              return (
                <motion.button
                  key={value.id}
                  type="button"
                  className={`value-orbit-item value-position-${index + 1} ${
                    activeValue === value.id ? "is-active" : ""
                  } value-${value.color}`}
                  onClick={() => setActiveValue(value.id)}
                  whileHover={{ scale: 1.07 }}
                  whileTap={{ scale: 0.96 }}
                  aria-pressed={activeValue === value.id}
                  aria-label={`View ${value.title}`}
                >
                  <span className="value-orbit-icon">
                    <Icon size={23} strokeWidth={1.8} />
                  </span>
                  <span className="value-orbit-label">{value.title}</span>
                </motion.button>
              );
            })}
          </motion.div>

          <div className="values-detail-area">
            <AnimatePresence mode="wait">
              <motion.article
                key={selectedValue.id}
                className={`values-detail-card value-${selectedValue.color}`}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <div className="values-detail-top">
                  <div className="values-detail-icon">
                    <SelectedIcon size={31} strokeWidth={1.7} />
                  </div>
                  <span className="values-detail-number">
                    {labels.numberLabel} {selectedValue.number}
                  </span>
                </div>

                <span className="values-detail-eyebrow">{t("about.valuesPage.detailLabel")}</span>
                <h3>{selectedValue.title}</h3>
                <h4>{selectedValue.subtitle}</h4>

                <p className="values-detail-description">
                  {selectedValue.description}
                </p>

                {selectedValue.commitments && (
                  <div className="values-commitments">
                    <h5>{labels.commitments}</h5>

                    {selectedValue.commitments.map((commitment) => (
                      <div className="values-commitment" key={commitment}>
                        <CheckCircle2 size={16} />
                        <span>{commitment}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="values-detail-footer">
                  <span>{t("about.valuesPage.hint")}</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="values-selection-hint">
              <span className="values-hint-dot" />
              {labels.hint}
            </div>
          </div>
        </div>

        <motion.div
          className="values-bottom-message"
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <span>{t("about.valuesPage.closingTitle")}</span>
          <p>{t("about.valuesPage.closing")}</p>
        </motion.div>
      </div>
    </section>
  );
}
