
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export default function CompletedProjectsClosing() {
  return (
    <section className="completed-closing">
      <div className="container">
        <motion.div
          className="completed-closing-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="completed-closing-label">
            CONNECT WITH APRF
          </span>

          <h2>
            Knowledge Creates
            <span> Opportunities for Progress.</span>
          </h2>

          <p>
            Connect with APRF to learn more about its research activities,
            documented work, and opportunities for future collaboration.
          </p>

          <div className="completed-closing-actions">
            <Link
              href="/contact"
              className="completed-closing-button"
            >
              <MessageCircle size={17} />
              Get in Touch
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/projects/ongoing"
              className="completed-closing-secondary"
            >
              Explore Ongoing Projects
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
