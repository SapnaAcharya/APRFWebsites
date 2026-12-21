"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { renderAccent } from "@/lib/content/accent";
import type { PolicyResearchText } from "@/content/pages/policy-research";

/* photo: the same banner as the top of the page (Admin → Policy Research → Hero management), faded behind the closing section. */
export default function EconomicPolicyClosing({ text, photo }: { text: PolicyResearchText["economic"]["closing"]; photo?: string }) {
  return (
    <section className="economic-closing">
      <div
        className="economic-closing-background"
        style={photo ? ({ "--economic-closing-photo": `url(${JSON.stringify(photo)})` } as React.CSSProperties) : undefined}
        aria-hidden="true"
      />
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
          <div className="economic-closing-label">{text.label}</div>

          <h2>{renderAccent(text.heading, (s, k) => <span key={k}>{s}</span>)}</h2>

          <p>{text.description}</p>

          <div className="economic-closing-actions">
            <Link href="/contact" className="economic-closing-primary">
              {text.primaryAction}
              <ArrowUpRight size={18} />
            </Link>
            <Link
              href="/policy-research"
              className="economic-closing-secondary"
            >
              {text.secondaryAction}
              <ArrowUpRight size={17} />
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
