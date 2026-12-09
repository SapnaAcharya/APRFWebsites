
"use client";

import { motion } from "framer-motion";
import { ArrowRight, MessageCircle, MoveUpRight } from "lucide-react";
import Link from "next/link";

export default function ContactClosing() {
  return (
    <section className="contact-closing-section">
      <div className="container">
        <motion.div
          className="contact-closing-content"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-closing-icon">
            <MessageCircle size={27} strokeWidth={1.6} />
          </div>

          <span className="contact-closing-label">
            LET&apos;S MOVE FORWARD TOGETHER
          </span>

          <h2>
            Every Conversation Can
            <span> Inspire Change.</span>
          </h2>

          <p>
            Whether you have a research idea, a question, or an interest in
            policy dialogue, we welcome the opportunity to hear from you.
            Let&apos;s start a meaningful conversation.
          </p>

          <div className="contact-closing-actions">
            <Link
              href="/contact#contact-form"
              className="contact-closing-primary"
            >
              Start a Conversation
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/research"
              className="contact-closing-secondary"
            >
              Explore Our Research
              <MoveUpRight size={17} />
            </Link>
          </div>
        </motion.div>

        <div className="contact-closing-bottom">
          <span>Research</span>
          <span className="contact-closing-dot" />
          <span>Dialogue</span>
          <span className="contact-closing-dot" />
          <span>Collaboration</span>
        </div>
      </div>
    </section>
  );
}
