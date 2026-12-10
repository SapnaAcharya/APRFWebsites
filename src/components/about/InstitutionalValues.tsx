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
} from "lucide-react";

export const values = [
  {
    id: "integrity",
    number: "01",
    title: "Integrity",
    subtitle: "Trust and Transparency",
    description:
      "We champion institutional trust through transparent methodologies, verified sources, and completely independent analysis.",
    commitments: [
      "Transparent research processes",
      "Evidence-based recommendations",
      "Independent and unbiased analysis",
    ],
    Icon: ShieldCheck,
    color: "blue",
  },
  {
    id: "excellence",
    number: "02",
    title: "Excellence",
    subtitle: "High-quality research and analysis",
    description:
      "We persistently pursue the highest quality in our research, analysis, and outputs, setting a benchmark for policy transformation and institutional impact.",
    Icon: Award,
    color: "purple",
  },
  {
    id: "collaboration",
    number: "03",
    title: "Collaboration",
    subtitle: "Working together for greater impact",
    description:
      "We believe the best policies are co-created, actively uniting diverse experts, policymakers, and communities to build shared solutions.",
    Icon: Handshake,
    color: "rose",
  },
  {
    id: "non-partisanship",
    number: "04",
    title: "Non-Partisanship",
    subtitle: "Evidence over politics",
    description:
      "We maintain absolute independence. Our work relies entirely on rigorous evidence and objective analysis to deliver trusted insights.",
    Icon: Scale,
    color: "teal",
  },
  {
    id: "global-perspective",
    number: "05",
    title: "Global Perspective",
    subtitle: "Local solutions, global insights",
    description:
      "We ground our research deeply in Nepal's unique realities while drawing on international benchmarks to adapt the world's best policy practices.",
    Icon: Globe2,
    color: "green",
  },
];

export default function InstitutionalValues() {
  const [activeValue, setActiveValue] = useState("integrity");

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
          <span className="section-label">Our Institutional Values</span>

          <h2 className="section-heading">
            The principles that <span>guide us</span>
          </h2>

          <p className="section-description">
            Five core values shape our institutional identity, guide our work,
            and strengthen our commitment to meaningful impact.
          </p>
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
              <span>Research · Policy · Impact</span>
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
                    VALUE {selectedValue.number}
                  </span>
                </div>

                <span className="values-detail-eyebrow">Our Value</span>
                <h3>{selectedValue.title}</h3>
                <h4>{selectedValue.subtitle}</h4>

                <p className="values-detail-description">
                  {selectedValue.description}
                </p>

                {selectedValue.commitments && (
                  <div className="values-commitments">
                    <h5>Our Commitments</h5>

                    {selectedValue.commitments.map((commitment) => (
                      <div className="values-commitment" key={commitment}>
                        <CheckCircle2 size={16} />
                        <span>{commitment}</span>
                      </div>
                    ))}
                  </div>
                )}

                <div className="values-detail-footer">
                  <span>Explore our five institutional values</span>
                  <ArrowUpRight size={19} />
                </div>
              </motion.article>
            </AnimatePresence>

            <div className="values-selection-hint">
              <span className="values-hint-dot" />
              Select any value to explore its guiding principle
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
          <span>Five values. One shared commitment.</span>
          <p>
            Guiding our research with responsibility, independence, and a
            commitment to lasting impact.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
