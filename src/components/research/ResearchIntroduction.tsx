
"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Lightbulb,
  Sprout,
  ArrowUpRight,
} from "lucide-react";

const researchThemes = [
  {
    number: "01",
    title: "Evidence-Based Research",
    description:
      "Exploring complex development challenges through research, analysis, and reliable evidence.",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Policy Innovation",
    description:
      "Examining ideas and approaches that can contribute to informed policy decisions and practical solutions.",
    icon: Lightbulb,
  },
  {
    number: "03",
    title: "Sustainable Development",
    description:
      "Understanding the long-term economic, social, and environmental dimensions of development.",
    icon: Sprout,
  },
];

export default function ResearchIntroduction() {
  return (
    <section className="research-intro">
      <div className="research-intro-container">

        {/* Section Heading */}
        <motion.div
          className="research-intro-heading"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <div className="research-intro-label">
            <span />
            OUR RESEARCH PERSPECTIVE
          </div>

          <h2>
            Understanding Challenges.
            <br />
            <span>Informing Better Policies.</span>
          </h2>
        </motion.div>

        {/* Introduction Content */}
        <motion.div
          className="research-intro-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.15 }}
        >
          <div className="research-intro-side-label">
            RESEARCH & DEVELOPMENT
          </div>

          <div className="research-intro-description">
            <p className="research-intro-lead">
              Meaningful development begins with understanding
              the issues that shape society.
            </p>

            <p>
              APRF&apos;s research areas bring together different
              perspectives to explore economic, social, and
              environmental challenges. Through research and
              policy-oriented analysis, these domains provide
              a framework for examining development priorities
              and identifying opportunities for positive change.
            </p>
          </div>
        </motion.div>

        {/* Research Themes */}
        <div className="research-intro-themes">
          {researchThemes.map((theme, index) => {
            const Icon = theme.icon;

            return (
              <motion.article
                key={theme.number}
                className="research-theme-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="research-theme-top">
                  <span>{theme.number}</span>
                  <Icon size={25} strokeWidth={1.5} />
                </div>

                <div className="research-theme-content">
                  <h3>{theme.title}</h3>
                  <p>{theme.description}</p>
                </div>

                <div className="research-theme-bottom">
                  <span>APRF RESEARCH APPROACH</span>
                  <ArrowUpRight size={17} />
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
}
