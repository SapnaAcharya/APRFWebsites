
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  MessageCircle,
} from "lucide-react";

export default function PublicationsClosing() {
  return (
    <section className="publications-closing">
      <div className="container">
        <motion.div
          className="publications-closing-content"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <span className="publications-closing-label">
            CONNECT THROUGH KNOWLEDGE
          </span>

          <h2>
            Research Begins Conversations.
            <span> Knowledge Moves Us Forward.</span>
          </h2>

          <p>
            Connect with APRF to learn more about its research interests,
            publications, and opportunities for knowledge exchange.
          </p>

          <div className="publications-closing-actions">
            <Link
              href="/contact"
              className="publications-closing-button"
            >
              <MessageCircle size={17} />
              Get in Touch
              <ArrowRight size={17} />
            </Link>

            <Link
              href="/research"
              className="publications-closing-secondary"
            >
              Explore Research Areas
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
