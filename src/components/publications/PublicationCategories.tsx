
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  BookText,
  FileCheck2,
  FileText,
  Lightbulb,
  MessageSquareText,
  Newspaper,
  ScrollText,
  BookMarked,
  ClipboardList,
} from "lucide-react";

const publicationCategories = [
  {
    number: "01",
    title: "Policy Briefs",
    description:
      "Concise research-based documents presenting policy issues and relevant insights.",
    href: "/publications/policy-briefs",
    icon: FileText,
  },
  {
    number: "02",
    title: "Research Articles",
    description:
      "Articles presenting research, analysis, and perspectives on policy and development.",
    href: "/publications/research-articles",
    icon: BookOpen,
  },
  {
    number: "03",
    title: "Research Journals",
    description:
      "A category for research journal publications and scholarly contributions.",
    href: "/publications/research-journals",
    icon: BookMarked,
  },
  {
    number: "04",
    title: "Research Reports",
    description:
      "Detailed research documents presenting analysis, evidence, and findings.",
    href: "/publications/research-reports",
    icon: ClipboardList,
  },
  {
    number: "05",
    title: "APRF Bulletin",
    description:
      "A dedicated space for APRF bulletin publications and institutional updates.",
    href: "/publications/aprf-bulletin",
    icon: Newspaper,
  },
  {
    number: "06",
    title: "Policy Recommendations",
    description:
      "Research-informed recommendations addressing policy questions and priorities.",
    href: "/publications/policy-recommendations",
    icon: FileCheck2,
  },
  {
    number: "07",
    title: "Opinions and Views",
    description:
      "Commentary and viewpoints on relevant policy and development issues.",
    href: "/publications/opinions-and-views",
    icon: MessageSquareText,
  },
  {
    number: "08",
    title: "Perspective Papers",
    description:
      "Analytical perspectives exploring policy themes and emerging questions.",
    href: "/publications/perspective-papers",
    icon: Lightbulb,
  },
  {
    number: "09",
    title: "Review Papers",
    description:
      "A category for review-based research and examination of existing knowledge.",
    href: "/publications/review-papers",
    icon: ScrollText,
  },
  {
    number: "10",
    title: "Study Reports and Blogs",
    description:
      "A space for study reports and blog content covering research and policy topics.",
    href: "/publications/study-reports-and-blogs",
    icon: BookText,
  },
];

export default function PublicationCategories() {
  return (
    <section
      className="publication-categories"
      id="publication-categories"
    >
      <div className="container">
        <motion.div
          className="publication-categories-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            EXPLORE THE LIBRARY
          </span>

          <h2>
            Our Publication <span>Categories</span>
          </h2>

          <p>
            Explore different forms of research and knowledge
            through the publication categories of APRF.
          </p>
        </motion.div>

        <div className="publication-categories-grid">
          {publicationCategories.map((category, index) => {
            const Icon = category.icon;

            return (
              <motion.article
                className="publication-category-card"
                key={category.number}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.1 }}
                transition={{
                  duration: 0.5,
                  delay: (index % 3) * 0.1,
                }}
              >
                <div className="publication-category-top">
                  <span className="publication-category-number">
                    {category.number}
                  </span>

                  <div className="publication-category-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <div className="publication-category-content">
                  <h3>{category.title}</h3>

                  <p>{category.description}</p>

                  <Link
                    href={category.href}
                    className="publication-category-link"
                  >
                    Explore Category
                    <ArrowUpRight size={17} />
                  </Link>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
