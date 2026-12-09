
"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Lightbulb,
  Users,
} from "lucide-react";

const themes = [
  {
    icon: BookOpen,
    title: "Research and Evidence",
    description:
      "Research activities that examine development challenges and policy questions.",
  },
  {
    icon: Lightbulb,
    title: "Policy Insights",
    description:
      "Research intended to contribute evidence and perspectives to policy discussions.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Engagement and knowledge exchange among relevant institutions and stakeholders.",
  },
];

export default function OngoingProjectsIntroduction() {
  return (
    <section className="ongoing-intro">
      <div className="container">
        <div className="ongoing-intro-grid">
          <motion.div
            className="ongoing-intro-heading"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              ABOUT OUR ONGOING WORK
            </span>

            <h2>
              Research That Responds to
              <span> Emerging Challenges.</span>
            </h2>
          </motion.div>

          <motion.div
            className="ongoing-intro-description"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <p>
              Ongoing projects represent the research initiatives currently
              being undertaken by APRF. This section provides a place to
              present their objectives, research focus, progress, and relevant
              project information as verified details become available.
            </p>

            <p>
              Through research, policy engagement, and collaboration, these
              initiatives can help connect evidence with important
              development questions.
            </p>
          </motion.div>
        </div>

        <div className="ongoing-intro-themes">
          {themes.map((theme, index) => {
            const Icon = theme.icon;

            return (
              <motion.div
                className="ongoing-intro-theme"
                key={theme.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="ongoing-intro-theme-icon">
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
