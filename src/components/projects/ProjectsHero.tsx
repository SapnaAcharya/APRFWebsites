
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowUpRight,
  FolderKanban,
} from "lucide-react";

export default function ProjectsHero() {
  const scrollToProjects = () => {
    document.getElementById("project-categories")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="projects-hero">
      <div className="projects-hero-background" />
      <div className="projects-hero-overlay" />

      <div className="container projects-hero-container">
        <motion.div
          className="projects-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <div className="projects-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <span>Projects</span>
          </div>

          <div className="projects-hero-label">
            <span />
            RESEARCH. COLLABORATION. DEVELOPMENT.
          </div>

          <h1>
            Turning Research
            <span> Into Real-World Impact.</span>
          </h1>

          <p>
            Explore the projects and initiatives of Apex Policy Research
            Foundation, bringing research, policy perspectives and
            development priorities into focus.
          </p>

          <div className="projects-hero-actions">
            <button
              type="button"
              onClick={scrollToProjects}
              className="projects-hero-primary"
            >
              Explore Our Projects
              <ArrowDown size={18} />
            </button>

            <Link
              href="/contact"
              className="projects-hero-secondary"
            >
              Connect With APRF
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="projects-hero-caption"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
        >
          <FolderKanban size={19} />
          <span>PROJECTS & INITIATIVES</span>
        </motion.div>

        <button
          type="button"
          className="projects-hero-scroll"
          onClick={scrollToProjects}
          aria-label="Scroll to project categories"
        >
          <span>DISCOVER OUR WORK</span>
          <ArrowDown size={17} />
        </button>
      </div>
    </section>
  );
}
