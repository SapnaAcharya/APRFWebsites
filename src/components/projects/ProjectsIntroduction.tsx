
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

import { renderAccent } from "@/lib/content/accent";
import type { ProjectsLandingText } from "@/content/pages/projects";

/* Wording: Admin → Page wording → Projects (src/content/pages/projects.ts).
   One icon per theme, in order. */
const THEME_ICONS = [BookOpen, Handshake, Lightbulb];

export default function ProjectsIntroduction({ text }: { text: ProjectsLandingText["intro"] }) {
  const projectThemes = text.themes.map((theme, i) => ({
    ...theme,
    icon: THEME_ICONS[i % THEME_ICONS.length],
    number: String(i + 1).padStart(2, "0"),
  }));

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
            <span className="section-label">{text.label}</span>

            <h2>{renderAccent(text.heading, (s, k) => <span key={k}>{s}</span>)}</h2>

            <p className="projects-intro-lead">{text.lead}</p>

            <p className="projects-intro-description">{text.description}</p>

            <Link
              href="/projects/ongoing"
              className="projects-intro-link"
            >
              {text.link}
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
                <span>{text.imageLabel}</span>
                <h3>{text.imageCaption}</h3>
              </div>
            </div>

            <div className="projects-intro-side-note">
              <span className="projects-intro-side-number">APRF</span>
              <p>{text.sideNote}</p>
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
