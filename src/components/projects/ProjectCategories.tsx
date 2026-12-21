
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FolderKanban,
} from "lucide-react";

import { renderAccent } from "@/lib/content/accent";
import type { ProjectsLandingText } from "@/content/pages/projects";

/* Wording: Admin → Page wording → Projects (src/content/pages/projects.ts).
   Links, icons and colours stay here, one per card, in order. */
const CARD_STYLE = [
  { href: "/projects/ongoing", icon: Clock3, className: "ongoing" },
  { href: "/projects/completed", icon: CheckCircle2, className: "completed" },
];

export default function ProjectCategories({ text }: { text: ProjectsLandingText["categories"] }) {
  const projectCategories = CARD_STYLE.map((style, i) => ({
    ...style,
    number: String(i + 1).padStart(2, "0"),
    title: text.cards[i]?.title ?? "",
    description: text.cards[i]?.description ?? "",
    label: text.cards[i]?.link ?? "",
  }));

  return (
    <section className="project-categories" id="project-categories">
      <div className="container">
        <motion.div
          className="project-categories-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            <FolderKanban size={16} />
            {text.label}
          </span>

          <h2>{renderAccent(text.heading, (s, k) => <span key={k}>{s}</span>)}</h2>

          <p>{text.description}</p>
        </motion.div>

        <div className="project-categories-grid">
          {projectCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                key={category.number}
                className={`project-category-card ${category.className}`}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="project-category-top">
                  <span className="project-category-number">
                    {category.number}
                  </span>

                  <div className="project-category-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                </div>

                <div className="project-category-content">
                  <span className="project-category-eyebrow">
                    {text.cardLabel}
                  </span>

                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <Link
                    href={category.href}
                    className="project-category-link"
                  >
                    {category.label}
                    <ArrowUpRight size={18} />
                  </Link>
                </div>

                <div className="project-category-decoration" />
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
