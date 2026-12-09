
"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CloudSun,
  Leaf,
  Recycle,
  Sprout,
} from "lucide-react";

interface EnvironmentalTheme {
  id: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  focus: string[];
  icon: React.ElementType;
}

const environmentalThemes: EnvironmentalTheme[] = [
  {
    id: "climate",
    number: "01",
    title: "Climate Action",
    shortTitle: "Climate Action",
    description:
      "Explore policy perspectives on climate resilience, adaptation, mitigation, and the challenges communities face in responding to a changing climate.",
    focus: [
      "Climate adaptation and resilience",
      "Climate mitigation policies",
      "Community and institutional preparedness",
    ],
    icon: CloudSun,
  },
  {
    id: "green-economy",
    number: "02",
    title: "Green Economy",
    shortTitle: "Green Economy",
    description:
      "Examine policy approaches that connect economic development with environmental responsibility, sustainable resource use, and opportunities for greener growth.",
    focus: [
      "Sustainable economic development",
      "Green investment and innovation",
      "Efficient use of natural resources",
    ],
    icon: Leaf,
  },
  {
    id: "pollution",
    number: "03",
    title: "Pollution Control and Waste Management",
    shortTitle: "Pollution & Waste",
    description:
      "Consider policy responses to pollution and waste-management challenges, with attention to environmental quality, public responsibility, and sustainable practices.",
    focus: [
      "Pollution prevention and control",
      "Solid waste management",
      "Sustainable waste practices",
    ],
    icon: Recycle,
  },
];

export default function EnvironmentalLandscape() {
  const [activeTheme, setActiveTheme] = useState(environmentalThemes[0]);

  return (
    <section className="environmental-landscape" id="environmental-landscape">
      <div className="container">
        <motion.div
          className="environmental-landscape-heading"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <Sprout size={16} />
            ENVIRONMENTAL POLICY LANDSCAPE
          </span>

          <h2>
            Connecting Environmental Challenges
            <span> with Policy Perspectives.</span>
          </h2>

          <p>
            Explore three connected areas of environmental policy research.
            Select an area to discover the themes and policy questions it
            represents.
          </p>
        </motion.div>

        <div className="environmental-landscape-layout">
          <motion.div
            className="environmental-landscape-visual"
            initial={{ opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="environmental-landscape-orbit environmental-landscape-orbit-outer" />
            <div className="environmental-landscape-orbit environmental-landscape-orbit-inner" />

            <div className="environmental-landscape-center">
              <div className="environmental-landscape-center-icon">
                <Leaf size={30} />
              </div>
              <span>ENVIRONMENTAL</span>
              <strong>Policy Research</strong>
              <small>People · Planet · Progress</small>
            </div>

            {environmentalThemes.map((theme, index) => {
              const Icon = theme.icon;
              const isActive = activeTheme.id === theme.id;

              return (
                <button
                  key={theme.id}
                  type="button"
                  className={`environmental-landscape-node environmental-landscape-node-${index + 1} ${
                    isActive ? "active" : ""
                  }`}
                  onClick={() => setActiveTheme(theme)}
                  aria-pressed={isActive}
                  aria-label={`Explore ${theme.title}`}
                >
                  <span className="environmental-landscape-node-icon">
                    <Icon size={23} />
                  </span>
                  <span className="environmental-landscape-node-number">
                    {theme.number}
                  </span>
                  <strong>{theme.shortTitle}</strong>
                </button>
              );
            })}

            <div className="environmental-landscape-bottom-note">
              <span />
              SELECT A RESEARCH AREA
            </div>
          </motion.div>

          <div className="environmental-landscape-details">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTheme.id}
                className="environmental-landscape-detail-content"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3 }}
              >
                <div className="environmental-landscape-detail-top">
                  <span className="environmental-landscape-detail-number">
                    {activeTheme.number}
                  </span>
                  <span className="environmental-landscape-detail-label">
                    SELECTED RESEARCH AREA
                  </span>
                </div>

                <div className="environmental-landscape-detail-icon">
                  {(() => {
                    const Icon = activeTheme.icon;
                    return <Icon size={27} />;
                  })()}
                </div>

                <h3>{activeTheme.title}</h3>
                <p>{activeTheme.description}</p>

                <div className="environmental-landscape-focus">
                  <h4>Key areas of focus</h4>

                  {activeTheme.focus.map((item) => (
                    <div
                      className="environmental-landscape-focus-item"
                      key={item}
                    >
                      <span>
                        <ArrowUpRight size={15} />
                      </span>
                      {item}
                    </div>
                  ))}
                </div>

                <a
                  href="#environmental-research-areas"
                  className="environmental-landscape-link"
                >
                  Explore research areas
                  <ArrowDown size={16} />
                </a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        <p className="environmental-landscape-disclaimer">
          Conceptual illustration of the three environmental policy research
          areas listed by APRF. The visual does not represent measured
          relationships, research findings, or a formally approved methodology.
        </p>
      </div>
    </section>
  );
}
