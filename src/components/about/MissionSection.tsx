
"use client";

import { motion } from "framer-motion";
import {
  Target,
  BarChart3,
  Lightbulb,
  Leaf,
  ArrowUpRight,
} from "lucide-react";

export const missionPrinciples = [
  {
    number: "01",
    icon: BarChart3,
    title: "Evidence-Based Research",
    description:
      "Using research, credible evidence and analysis to understand development challenges.",
    className: "mission-evidence",
  },
  {
    number: "02",
    icon: Lightbulb,
    title: "Innovative Policy Research",
    description:
      "Exploring fresh ideas and practical approaches to address policy challenges.",
    className: "mission-innovation",
  },
  {
    number: "03",
    icon: Leaf,
    title: "Sustainable Development",
    description:
      "Contributing to lasting development in Nepal and beyond.",
    className: "mission-sustainability",
  },
];

export default function MissionSection() {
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
            OUR COMMITMENT
            <span />
          </span>

          <h2>
            Our <em>Mission</em>
          </h2>

          <p>
            Turning research and knowledge into meaningful
            contributions to policy and development.
          </p>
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
              THE MISSION OF APRF
            </span>

            <h3>
              Fostering sustainable development in Nepal and beyond
              through <span>evidence-based, innovative policy research.</span>
            </h3>

            <div className="mission-accent-line" />

            <p>
              Our mission brings together credible research and
              innovative thinking to contribute to sustainable
              development and informed policy.
            </p>

            <a href="#mission-principles" className="mission-scroll-link">
              Explore our approach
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
              <span>APRF · RESEARCH · POLICY · IMPACT</span>
              <h3>Ideas into meaningful action.</h3>
            </div>
          </div>
        </motion.div>

        <div className="mission-principles" id="mission-principles">
          <div className="mission-principles-heading">
            <span>HOW WE PURSUE OUR MISSION</span>
            <h3>Three connected commitments</h3>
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
          <p>RESEARCH TODAY. A BETTER TOMORROW.</p>
          <span />
        </div>
      </div>
    </section>
  );
}
