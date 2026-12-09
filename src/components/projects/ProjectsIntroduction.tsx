
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Handshake,
  Lightbulb,
  MoveRight,
} from "lucide-react";

const projectThemes = [
  {
    icon: BookOpen,
    number: "01",
    title: "Research & Evidence",
    description:
      "Connect research and evidence with relevant development questions and policy priorities.",
  },
  {
    icon: Handshake,
    number: "02",
    title: "Collaboration",
    description:
      "Recognize the importance of engagement among institutions, experts and communities.",
  },
  {
    icon: Lightbulb,
    number: "03",
    title: "Practical Perspectives",
    description:
      "Explore ideas and perspectives that can inform policy discussions and development initiatives.",
  },
];

export default function ProjectsIntroduction() {
  return (
    <section className="projects-intro">
      <div className="container">
        <div className="projects-intro-main">
          <motion.div
            className="projects-intro-content"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">
              ABOUT OUR PROJECTS
            </span>

            <h2>
              Connecting Research
              <span> With Development Priorities.</span>
            </h2>

            <p className="projects-intro-lead">
              Research becomes more meaningful when it contributes to
              understanding real-world challenges and informing
              development priorities.
            </p>

            <p className="projects-intro-description">
              The Projects section presents APRF&apos;s ongoing and completed
              initiatives. It provides a space to explore project
              objectives, areas of focus, activities and documented
              outcomes as verified project information becomes available.
            </p>

            <Link
              href="/projects/ongoing"
              className="projects-intro-link"
            >
              Explore Project Initiatives
              <ArrowUpRight size={18} />
            </Link>
          </motion.div>

          <motion.div
            className="projects-intro-visual"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <div className="projects-intro-image">
              <div className="projects-intro-image-overlay" />

              <div className="projects-intro-image-caption">
                <span>RESEARCH & DEVELOPMENT</span>
                <h3>Ideas. Engagement. Progress.</h3>
              </div>
            </div>

            <div className="projects-intro-side-note">
              <span className="projects-intro-side-number">APRF</span>
              <p>
                Exploring initiatives through research,
                collaboration and informed perspectives.
              </p>
              <MoveRight size={22} />
            </div>
          </motion.div>
        </div>

        <motion.div
          className="projects-intro-themes"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          {projectThemes.map((theme) => {
            const Icon = theme.icon;

            return (
              <div
                className="projects-intro-theme"
                key={theme.number}
              >
                <div className="projects-intro-theme-top">
                  <span>{theme.number}</span>
                  <Icon size={23} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </div>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}
