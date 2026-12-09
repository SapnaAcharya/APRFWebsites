
"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  Droplets,
  HeartPulse,
} from "lucide-react";

interface SocialPolicyArea {
  id: string;
  number: string;
  title: string;
  description: string;
  focus: string[];
  icon: typeof BookOpen;
}

const socialPolicyAreas: SocialPolicyArea[] = [
  {
    id: "education",
    number: "01",
    title: "Education Policy",
    description:
      "Explore policy perspectives on education systems, access to learning, educational quality, and the role of education in creating inclusive opportunities.",
    focus: [
      "Access to inclusive and equitable education",
      "Education quality and learning outcomes",
      "Education systems and policy development",
    ],
    icon: BookOpen,
  },
  {
    id: "healthcare",
    number: "02",
    title: "Healthcare Policy",
    description:
      "Examine policy approaches to healthcare access, health system development, service delivery, and the factors that influence population health and wellbeing.",
    focus: [
      "Access to quality healthcare services",
      "Healthcare systems and service delivery",
      "Public health policy and wellbeing",
    ],
    icon: HeartPulse,
  },
  {
    id: "water-sanitation",
    number: "03",
    title: "Water and Sanitation Policy",
    description:
      "Consider policy perspectives on safe water access, sanitation services, sustainable resource management, and the importance of public health and environmental wellbeing.",
    focus: [
      "Safe and reliable water access",
      "Sanitation services and infrastructure",
      "Sustainable water resource management",
    ],
    icon: Droplets,
  },
];

export default function SocialPolicyAreas() {
  const [expandedArea, setExpandedArea] = useState<string | null>("education");

  return (
    <section
      className="social-areas"
      id="social-research-areas"
    >
      <div className="container">
        <motion.div
          className="social-areas-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <HeartPulse size={16} />
            OUR SOCIAL POLICY FOCUS
          </span>

          <h2>
            Investing in People.
            <span> Strengthening Social Systems.</span>
          </h2>

          <p>
            Explore the three key areas of social policy research that
            address essential foundations of human development and
            inclusive opportunities.
          </p>
        </motion.div>

        <div className="social-areas-list">
          {socialPolicyAreas.map((area, index) => {
            const Icon = area.icon;
            const isExpanded = expandedArea === area.id;

            return (
              <motion.article
                key={area.id}
                className={`social-area-card ${
                  isExpanded ? "expanded" : ""
                }`}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <button
                  type="button"
                  className="social-area-card-trigger"
                  onClick={() =>
                    setExpandedArea(isExpanded ? null : area.id)
                  }
                  aria-expanded={isExpanded}
                  aria-controls={`social-area-content-${area.id}`}
                >
                  <span className="social-area-number">
                    {area.number}
                  </span>

                  <span className="social-area-icon">
                    <Icon size={25} />
                  </span>

                  <span className="social-area-title">
                    {area.title}
                  </span>

                  <span className="social-area-toggle">
                    <ArrowDown
                      size={19}
                      className={isExpanded ? "rotated" : ""}
                    />
                  </span>
                </button>

                <AnimatePresence initial={false}>
                  {isExpanded && (
                    <motion.div
                      id={`social-area-content-${area.id}`}
                      className="social-area-card-content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      <div className="social-area-card-inner">
                        <p>{area.description}</p>

                        <div className="social-area-focus">
                          <h4>Key areas of focus</h4>

                          <div className="social-area-focus-list">
                            {area.focus.map((item) => (
                              <div
                                key={item}
                                className="social-area-focus-item"
                              >
                                <span>
                                  <ArrowUpRight size={15} />
                                </span>
                                {item}
                              </div>
                            ))}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
