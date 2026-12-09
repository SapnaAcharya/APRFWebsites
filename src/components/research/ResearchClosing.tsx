
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, BookOpen, MoveRight } from "lucide-react";

export default function ResearchClosing() {
  return (
    <section className="research-closing">
      <div className="research-closing-pattern" aria-hidden="true" />

      <div className="container research-closing-container">
        <motion.div
          className="research-closing-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.7 }}
        >
          <span className="research-closing-label">
            <BookOpen size={16} />
            RESEARCH WITH PURPOSE
          </span>

          <h2>
            Better Evidence.
            <br />
            <span>Better Policies.</span>
            <br />
            A Better Future.
          </h2>

          <p>
            Meaningful development begins with understanding the challenges
            we face. Through research, knowledge, and informed dialogue, we
            can contribute to policies that create lasting positive change.
          </p>

          <div className="research-closing-actions">
            <Link href="/contact" className="research-closing-primary">
              Connect With Us
              <ArrowUpRight size={18} />
            </Link>

            <Link href="/about" className="research-closing-secondary">
              Discover APRF
              <MoveRight size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="research-closing-visual"
          initial={{ opacity: 0, scale: 0.92 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="research-closing-circle research-closing-circle-one" />
          <div className="research-closing-circle research-closing-circle-two" />

          <div className="research-closing-visual-inner">
            <span className="research-closing-visual-top">
              KNOWLEDGE
            </span>

            <div className="research-closing-visual-center">
              <BookOpen size={46} strokeWidth={1.2} />
              <span>RESEARCH</span>
              <small>INFORMING CHANGE</small>
            </div>

            <span className="research-closing-visual-bottom">
              IMPACT
            </span>
          </div>
        </motion.div>
      </div>

      <div className="research-closing-bottom">
        <div className="container research-closing-bottom-inner">
          <span>Apex Policy Research Foundation</span>
          <span>Research Today. A Better Tomorrow.</span>
        </div>
      </div>
    </section>
  );
}
