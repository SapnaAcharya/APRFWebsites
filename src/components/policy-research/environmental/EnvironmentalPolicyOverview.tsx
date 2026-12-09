
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  ArrowUpRight,
  CloudSun,
  Leaf,
  Recycle,
} from "lucide-react";
import Link from "next/link";

const environmentalThemes = [
  {
    number: "01",
    title: "Climate Action",
    description:
      "Exploring policy approaches that address climate-related challenges and support environmental resilience.",
    icon: CloudSun,
    href: "#environmental-research-areas",
  },
  {
    number: "02",
    title: "Green Economy",
    description:
      "Examining policy perspectives on sustainable economic activities and the responsible use of natural resources.",
    icon: Leaf,
    href: "#environmental-research-areas",
  },
  {
    number: "03",
    title: "Pollution Control and Waste Management",
    description:
      "Exploring approaches to pollution prevention, waste management, and healthier environments.",
    icon: Recycle,
    href: "#environmental-research-areas",
  },
];

export default function EnvironmentalPolicyOverview() {
  return (
    <section
      className="environmental-overview section"
      id="environmental-overview"
    >
      <div className="container">

        {/* SECTION INTRODUCTION */}

        <div className="environmental-overview-header">
          <motion.div
            className="environmental-overview-intro"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">
              UNDERSTANDING ENVIRONMENTAL SUSTAINABILITY
            </span>

            <h2 className="section-heading">
              Shaping a Sustainable Future Through
              <span className="green-text"> Better Policies.</span>
            </h2>

            <p className="section-description">
              Environmental policies play an important role
              in addressing environmental challenges,
              managing natural resources, and supporting
              sustainable development.
            </p>

            <p className="environmental-overview-secondary-text">
              Through its Environmental Policy Research
              domain, APRF focuses on three interconnected
              areas: climate action, green economy, and
              pollution control and waste management.
            </p>

            <Link
              href="#environmental-research-areas"
              className="environmental-overview-link"
            >
              Explore Research Areas
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          {/* ENVIRONMENTAL VISUAL */}

          <motion.div
            className="environmental-overview-visual"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="environmental-overview-image">
              <div className="environmental-overview-image-overlay" />

              <div className="environmental-overview-image-caption">
                <span>ENVIRONMENT AND SUSTAINABILITY</span>

                <p>
                  Understanding the relationship between
                  people, natural resources, and development.
                </p>
              </div>
            </div>

            <div className="environmental-overview-visual-note">
              <span className="environmental-overview-note-icon">
                <ArrowDownRight size={22} />
              </span>

              <div>
                <strong>Three Research Areas</strong>
                <p>
                  Exploring interconnected environmental
                  policy priorities.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* THREE ENVIRONMENTAL RESEARCH THEMES */}

        <div className="environmental-overview-themes">
          <div className="environmental-overview-themes-heading">
            <div>
              <span className="section-label">
                OUR RESEARCH FOCUS
              </span>

              <h3>
                Three Areas. A Sustainable Direction.
              </h3>
            </div>

            <p>
              Explore the three research areas that form
              APRF&apos;s Environmental Policy Research domain.
            </p>
          </div>

          <div className="environmental-overview-theme-grid">
            {environmentalThemes.map((theme, index) => {
              const Icon = theme.icon;

              return (
                <motion.div
                  key={theme.number}
                  className="environmental-overview-theme-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="environmental-overview-card-top">
                    <span>{theme.number}</span>

                    <div className="environmental-overview-theme-icon">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h4>{theme.title}</h4>

                  <p>{theme.description}</p>

                  <Link href={theme.href}>
                    Explore area
                    <ArrowUpRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
