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
} from "lucide-react";

export const pillars = [
  {
    id: "evidence",
    number: "01",
    title: "Evidence",
    subtitle: "Building policy on credible research.",
    description:
      "Conducting rigorous, applied research to inform public policy and drive actionable solutions.",
    detail:
      "APRF places credible evidence at the foundation of policy development. Through rigorous research, careful analysis and reliable information, we aim to support informed public policy decisions and practical solutions.",
    icon: Microscope,
    color: "blue",
    focus: ["Rigorous research", "Applied analysis", "Informed public policy"],
  },
  {
    id: "innovation",
    number: "02",
    title: "Innovation",
    subtitle: "Turning ideas into impactful solutions.",
    description:
      "Cultivating forward-thinking approaches to solve traditional and emerging policy bottlenecks.",
    detail:
      "APRF encourages forward-thinking ideas and innovative approaches to address complex policy challenges. We seek to connect research insights with practical solutions that respond to emerging development needs.",
    icon: Lightbulb,
    color: "pink",
    focus: ["Forward-thinking ideas", "New approaches", "Practical solutions"],
  },
  {
    id: "sustainability",
    number: "03",
    title: "Sustainability",
    subtitle: "Creating lasting positive change.",
    description:
      "Advancing long-term impact by prioritizing policies that balance economic growth with environmental resilience and social well-being.",
    detail:
      "APRF supports a development approach that considers long-term economic, social and environmental well-being. Our focus is on ideas and policies that can contribute to lasting positive change.",
    icon: Leaf,
    color: "green",
    focus: ["Long-term development", "Social well-being", "Environmental balance"],
  },
];

type Pillar = (typeof pillars)[number];

export default function CorePillars() {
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
            OUR CORE PILLARS
            <span />
          </span>

          <h2>
            Research for a <em>Better Tomorrow</em>
          </h2>

          <p>
            Guided by three interconnected pillars that drive
            our mission.
          </p>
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
            <span>RESEARCH · POLICY · IMPACT</span>
            <div className="pillars-center-line" />
            <strong>Better Policy.<br />Better Future.</strong>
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
                  Learn More <ArrowRight size={15} />
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* Closing statement */}

        <div className="core-pillars-closing">
          <span />
          <p>
            Together, for Evidence-Based Policies and a Sustainable Future
          </p>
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
                CORE PILLAR {activePillar.number}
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

              <h4>Our focus</h4>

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
                Close <ArrowUpRight size={16} />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}