
"use client";

import { motion } from "framer-motion";
import { ArrowRight, ArrowUpRight, Leaf, Sprout } from "lucide-react";
import Link from "next/link";

export default function EnvironmentalPolicyClosing() {
  return (
    <section className="environmental-closing">
      <div className="environmental-closing-background" />

      <div className="environmental-closing-overlay" />

      <div className="container environmental-closing-container">
        <motion.div
          className="environmental-closing-content"
          initial={{ opacity: 0, y: 35 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <div className="environmental-closing-label">
            <Leaf size={17} />
            <span>BUILDING A SUSTAINABLE FUTURE</span>
          </div>

          <div className="environmental-closing-decoration">
            <Sprout size={34} strokeWidth={1.3} />
          </div>

          <h2>
            A Sustainable Future
            <span> Begins with Informed Policies.</span>
          </h2>

          <p>
            Environmental challenges require thoughtful research,
            informed policy perspectives, and collective commitment.
            Explore how evidence-based policy thinking can contribute
            to a more sustainable future for Nepal and beyond.
          </p>

          <div className="environmental-closing-actions">
            <Link
              href="/contact"
              className="environmental-closing-primary"
            >
              Connect with APRF
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/research"
              className="environmental-closing-secondary"
            >
              Explore Our Research
              <ArrowUpRight size={17} />
            </Link>
          </div>

          <div className="environmental-closing-bottom">
            <span />
            <p>ENVIRONMENT. POLICY. SUSTAINABILITY.</p>
            <span />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
