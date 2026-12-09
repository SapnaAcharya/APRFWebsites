
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Users } from "lucide-react";

export default function SocialPolicyClosing() {
  return (
    <section className="social-closing">
      <div className="social-closing-background" />

      <div className="social-closing-overlay" />

      <div className="container social-closing-container">
        <motion.div
          className="social-closing-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.7 }}
        >
          <div className="social-closing-label">
            <span className="social-closing-label-icon">
              <Users size={17} />
            </span>
            <span>SOCIAL DEVELOPMENT & POLICY</span>
          </div>

          <h2>
            Stronger Communities.
            <span> A More Inclusive Future.</span>
          </h2>

          <p>
            Understanding social challenges is an important step toward
            building stronger systems and expanding opportunities. Explore
            how evidence-informed policy perspectives can contribute to
            inclusive and sustainable development.
          </p>

          <div className="social-closing-actions">
            <Link href="/contact" className="social-closing-primary">
              Connect With APRF
              <ArrowUpRight size={19} />
            </Link>

            <Link href="/research" className="social-closing-secondary">
              Explore Research Domains
              <ArrowRight size={18} />
            </Link>
          </div>
        </motion.div>

        <div className="social-closing-bottom">
          <span>EDUCATION</span>
          <span className="social-closing-dot" />
          <span>HEALTHCARE</span>
          <span className="social-closing-dot" />
          <span>WATER & SANITATION</span>
        </div>
      </div>
    </section>
  );
}
