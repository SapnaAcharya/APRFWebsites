
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MessageCircle } from "lucide-react";

export default function OngoingProjectsClosing() {
  return (
    <section className="ongoing-closing">
      <div className="container">
        <motion.div
          className="ongoing-closing-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="ongoing-closing-label">
            COLLABORATE WITH APRF
          </span>

          <h2>
            Interested in Research
            <span> and Collaboration?</span>
          </h2>

          <p>
            Connect with the Apex Policy Research Foundation to discuss
            research interests, policy engagement, and potential
            collaborations.
          </p>

          <div className="ongoing-closing-actions">
            <Link href="/contact" className="ongoing-closing-button">
              <MessageCircle size={17} />
              Get in Touch
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/projects/completed"
              className="ongoing-closing-secondary"
            >
              Explore Completed Projects
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
