
"use client";

import { motion } from "framer-motion";
import {
  BookOpenCheck,
  Lightbulb,
  Scale,
} from "lucide-react";
import { renderAccent } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/* One icon per theme, in order */
const ICONS = [BookOpenCheck, Lightbulb, Scale];

export default function PublicationsIntroduction({ text }: { text: PublicationsText["overview"]["intro"] }) {
  return (
    <section className="publications-intro">
      <div className="container">
        <div className="publications-intro-grid">
          <motion.div
            className="publications-intro-heading"
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <span className="section-label">
              {text.label}
            </span>

            <h2>{renderAccent(text.heading, (s, k) => <span key={k}>{s}</span>)}</h2>
          </motion.div>

          <motion.div
            className="publications-intro-description"
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            {text.paragraphs.map((paragraph, i) => (
              <p key={i}>{paragraph}</p>
            ))}
          </motion.div>
        </div>

        <div className="publications-intro-themes">
          {text.themes.map((theme, index) => {
            const Icon = ICONS[index % ICONS.length];

            return (
              <motion.div
                className="publications-intro-theme"
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="publications-intro-theme-icon">
                  <Icon size={22} strokeWidth={1.7} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
