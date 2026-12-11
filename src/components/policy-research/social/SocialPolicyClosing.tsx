"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

/*
 * Closing band: a short next step, with the same layout as the Economic
 * page's closing (.economic-closing* styles from globals.css), recoloured
 * light to match the rest of this page instead of the dark footer.
 * Padding and colours: section.social-closing-short in social-story.css.
 */
export default function SocialPolicyClosing() {
  return (
    <section className="economic-closing social-closing-short">
      <div className="economic-closing-background" aria-hidden="true" />
      <div className="economic-closing-grid" aria-hidden="true" />
      <div className="economic-closing-glow economic-closing-glow-one" />
      <div className="economic-closing-glow economic-closing-glow-two" />

      <div className="container economic-closing-container">
        <motion.div
          className="economic-closing-content"
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="economic-closing-label">CONTINUE THE CONVERSATION</div>

          <h2>
            Research that informs
            <span> social policy.</span>
          </h2>

          <p>Connect with APRF or explore our other policy research areas.</p>

          <div className="economic-closing-actions">
            <Link href="/contact" className="economic-closing-primary">
              Contact APRF
              <ArrowUpRight size={18} />
            </Link>
            <Link href="/policy-research" className="economic-closing-secondary">
              Explore other research areas
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
