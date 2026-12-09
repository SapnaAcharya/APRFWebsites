
"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  CloudSun,
  Leaf,
  Recycle,
} from "lucide-react";

interface EnvironmentalPolicyArea {
  number: string;
  title: string;
  shortDescription: string;
  expandedDescription: string;
  focusPoints: string[];
  icon: typeof CloudSun;
}

const environmentalAreas: EnvironmentalPolicyArea[] = [
  {
    number: "01",
    title: "Climate Action",
    shortDescription:
      "Exploring policy perspectives on climate challenges, environmental resilience, and sustainable development.",
    expandedDescription:
      "Climate Action focuses on understanding the policy dimensions of climate-related challenges and the approaches that can support preparedness, adaptation, and environmental resilience.",
    focusPoints: [
      "Climate policy and governance",
      "Climate adaptation and resilience",
      "Environmental sustainability",
    ],
    icon: CloudSun,
  },
  {
    number: "02",
    title: "Green Economy",
    shortDescription:
      "Examining the relationship between economic development, environmental sustainability, and responsible resource use.",
    expandedDescription:
      "Green Economy explores policy perspectives that connect economic activities with environmental responsibility, sustainable resource use, and long-term development.",
    focusPoints: [
      "Sustainable economic development",
      "Green growth and resource efficiency",
      "Environmentally responsible development",
    ],
    icon: Leaf,
  },
  {
    number: "03",
    title: "Pollution Control and Waste Management",
    shortDescription:
      "Exploring policy approaches to pollution prevention, effective waste management, and healthier environments.",
    expandedDescription:
      "Pollution Control and Waste Management examines policy issues related to environmental pollution, waste management systems, and approaches that support cleaner and healthier communities.",
    focusPoints: [
      "Pollution prevention and control",
      "Waste management systems",
      "Environmental quality and public well-being",
    ],
    icon: Recycle,
  },
];

export default function EnvironmentalPolicyAreas() {
  const [expandedArea, setExpandedArea] = useState<string | null>(null);

  const toggleArea = (number: string) => {
    setExpandedArea((current) =>
      current === number ? null : number
    );
  };

  return (
    <section
      className="environmental-areas section"
      id="environmental-research-areas"
    >
      <div className="container">

        {/* SECTION HEADER */}

        <motion.div
          className="environmental-areas-header"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <span className="section-label">
            OUR ENVIRONMENTAL RESEARCH DOMAINS
          </span>

          <h2 className="section-heading">
            Exploring the Policies That Shape
            <span className="green-text"> Our Environment.</span>
          </h2>

          <p className="section-description">
            Explore APRF&apos;s three environmental policy
            research areas and discover the policy themes
            connected to each domain.
          </p>
        </motion.div>

        {/* RESEARCH AREA CARDS */}

        <div className="environmental-areas-grid">
          {environmentalAreas.map((area, index) => {
            const Icon = area.icon;
            const isExpanded = expandedArea === area.number;

            return (
              <motion.article
                key={area.number}
                className={`environmental-area-card ${
                  isExpanded ? "is-expanded" : ""
                }`}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                }}
              >
                <div className="environmental-area-card-top">
                  <span className="environmental-area-number">
                    {area.number}
                  </span>

                  <div className="environmental-area-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{area.title}</h3>

                <p className="environmental-area-description">
                  {area.shortDescription}
                </p>

                <div
                  id={`environmental-area-details-${area.number}`}
                  className="environmental-area-expanded-content"
                  hidden={!isExpanded}
                >
                  <span className="environmental-area-focus-label">
                    RESEARCH THEMES
                  </span>

                  <p>{area.expandedDescription}</p>

                  <ul>
                    {area.focusPoints.map((point) => (
                      <li key={point}>{point}</li>
                    ))}
                  </ul>
                </div>

                <button
                  type="button"
                  className="environmental-area-toggle"
                  onClick={() => toggleArea(area.number)}
                  aria-expanded={isExpanded}
                  aria-controls={`environmental-area-details-${area.number}`}
                >
                  {isExpanded ? "Show Less" : "Explore Research"}

                  <span className="environmental-area-toggle-icon">
                    {isExpanded ? (
                      <ArrowDown
                        size={17}
                        className="environmental-area-arrow-up"
                      />
                    ) : (
                      <ArrowUpRight size={17} />
                    )}
                  </span>
                </button>
              </motion.article>
            );
          })}
        </div>

        {/* BOTTOM NOTE */}

        <motion.div
          className="environmental-areas-note"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <div className="environmental-areas-note-line" />

          <p>
            Exploring environmental policy through connected
            perspectives on climate, the economy, and
            environmental management.
          </p>
        </motion.div>

      </div>
    </section>
  );
}
