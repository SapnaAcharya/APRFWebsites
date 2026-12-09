
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Archive,
  Mail,
} from "lucide-react";

export default function CompletedProjectList() {
  return (
    <section
      className="completed-project-list"
      id="completed-project-list"
    >
      <div className="container">
        <motion.div
          className="completed-list-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            PROJECT ARCHIVE
          </span>

          <h2>
            Completed <span>Projects</span>
          </h2>

          <p>
            Explore completed research initiatives and their available
            documentation and outputs.
          </p>
        </motion.div>

        <motion.div
          className="completed-empty-state"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="completed-empty-icon">
            <Archive size={34} strokeWidth={1.4} />
          </div>

          <span className="completed-empty-label">
            COMPLETED PROJECT PORTFOLIO
          </span>

          <h3>Project Archive Coming Soon</h3>

          <p>
            Details of completed APRF projects and their documented
            outputs will be published here as verified information
            becomes available.
          </p>

          <Link
            href="/contact"
            className="completed-empty-link"
          >
            Contact APRF
            <ArrowUpRight size={17} />
          </Link>
        </motion.div>

        <div className="completed-list-note">
          <Mail size={17} />
          <p>
            For information about completed research and available
            publications, please contact APRF.
          </p>
        </div>
      </div>
    </section>
  );
}
