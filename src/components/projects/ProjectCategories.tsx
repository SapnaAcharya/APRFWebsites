
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  FolderKanban,
} from "lucide-react";

const projectCategories = [
  {
    number: "01",
    title: "Ongoing Projects",
    description:
      "Explore research projects and initiatives currently being undertaken by the Apex Policy Research Foundation.",
    href: "/projects/ongoing",
    label: "Explore ongoing work",
    icon: Clock3,
    className: "ongoing",
  },
  {
    number: "02",
    title: "Completed Projects",
    description:
      "Discover completed research projects and initiatives that contribute to policy understanding and development.",
    href: "/projects/completed",
    label: "Explore completed work",
    icon: CheckCircle2,
    className: "completed",
  },
];

export default function ProjectCategories() {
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
            OUR PROJECTS
          </span>

          <h2>
            Explore Our <span>Project Portfolio</span>
          </h2>

          <p>
            Browse our project portfolio through two categories, bringing
            together ongoing initiatives and completed work.
          </p>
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
                    PROJECT CATEGORY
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
