
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  FolderOpen,
  Mail,
} from "lucide-react";

export default function OngoingProjectList() {
  return (
    <section
      className="ongoing-project-list"
      id="ongoing-project-list"
    >
      <div className="container">
        <motion.div
          className="ongoing-list-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            PROJECT PORTFOLIO
          </span>

          <h2>
            Current <span>Projects</span>
          </h2>

          <p>
            Explore the research initiatives and projects currently being
            undertaken by APRF.
          </p>
        </motion.div>

        <motion.div
          className="ongoing-empty-state"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="ongoing-empty-icon">
            <FolderOpen size={34} strokeWidth={1.4} />
          </div>

          <span className="ongoing-empty-label">
            PROJECT INFORMATION
          </span>

          <h3>Project Details Coming Soon</h3>

          <p>
            Information about APRF&apos;s ongoing projects will be published
            here as verified project details become available.
            Please check back for future updates.
          </p>

          <Link
            href="/contact"
            className="ongoing-empty-link"
          >
            Contact APRF
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>

        <div className="ongoing-list-note">
          <Mail size={17} />
          <p>
            For enquiries about research initiatives and project
            collaborations, please get in touch with APRF.
          </p>
        </div>
      </div>
    </section>
  );
}
