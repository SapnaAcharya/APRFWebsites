
"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Lightbulb,
  Scale,
} from "lucide-react";

const publicationThemes = [
  {
    icon: BookOpenCheck,
    title: "Research and Evidence",
    description:
      "Present research-based knowledge and documented analysis on relevant policy and development issues.",
  },
  {
    icon: Lightbulb,
    title: "Ideas and Perspectives",
    description:
      "Share perspectives, emerging ideas, and discussions that contribute to policy understanding.",
  },
  {
    icon: Scale,
    title: "Policy Insights",
    description:
      "Make research findings and policy-oriented knowledge accessible to relevant audiences.",
  },
];

export default function PublicationsIntroduction() {
  return (
    <section className="publications-intro">
      <div className="container">
        <div className="publications-intro-grid">
          <motion.div
            className="publications-intro-heading"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              ABOUT OUR PUBLICATIONS
            </span>

            <h2>
              Research Knowledge.
              <span> Shared for Better Decisions.</span>
            </h2>
          </motion.div>

          <motion.div
            className="publications-intro-description"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>
              Publications provide a platform for presenting research,
              analysis, policy perspectives, and knowledge resources
              developed across APRF&apos;s areas of interest.
            </p>

            <p>
              This library brings together different publication formats
              so readers can explore research and policy-related materials
              through clearly organized categories.
            </p>
          </motion.div>
        </div>

        <div className="publications-intro-themes">
          {publicationThemes.map((theme, index) => {
            const Icon = theme.icon;

            return (
              <motion.div
                className="publications-intro-theme"
                key={theme.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="publications-intro-theme-icon">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
