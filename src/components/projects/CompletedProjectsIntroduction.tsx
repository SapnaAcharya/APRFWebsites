
"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  FileCheck2,
  Lightbulb,
} from "lucide-react";

const themes = [
  {
    icon: FileCheck2,
    title: "Documented Work",
    description:
      "Present completed projects through verified descriptions, records, and relevant project documentation.",
  },
  {
    icon: BookOpenCheck,
    title: "Research Outputs",
    description:
      "Showcase available reports, publications, and other documented research outputs.",
  },
  {
    icon: Lightbulb,
    title: "Policy Perspectives",
    description:
      "Share relevant insights and perspectives supported by the completed research.",
  },
];

export default function CompletedProjectsIntroduction() {
  return (
    <section className="completed-intro">
      <div className="container">
        <div className="completed-intro-grid">
          <motion.div
            className="completed-intro-heading"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              OUR COMPLETED WORK
            </span>

            <h2>
              Research Contributions.
              <span> Documented and Shared.</span>
            </h2>
          </motion.div>

          <motion.div
            className="completed-intro-description"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>
              The completed projects portfolio provides an overview of
              research initiatives that have reached completion. It is
              designed to present project information, objectives, and
              documented outputs in an accessible format.
            </p>

            <p>
              Where available, visitors will be able to explore related
              publications, reports, and other project materials.
            </p>
          </motion.div>
        </div>

        <div className="completed-intro-themes">
          {themes.map((theme, index) => {
            const Icon = theme.icon;

            return (
              <motion.div
                className="completed-intro-theme"
                key={theme.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="completed-intro-theme-icon">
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
