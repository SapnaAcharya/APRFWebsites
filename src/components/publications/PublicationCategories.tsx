"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { EASE } from "@/components/motion/tokens";
import TypeCover from "./graphics/TypeCover";
import { families, typesInFamily } from "./graphics/publicationTypes";
import { renderAccent } from "@/lib/content/accent";
import type { PublicationsText } from "@/content/pages/publications";

/*
 * Publication categories, grouped by family. Each card shows a drawing of
 * the type (TypeCover) in its family colour. Titles and descriptions are the
 * site's existing wording; family names are pending APRF approval.
 * Styles: .pc-* in src/styles/pages/publications/graphics.css.
 */
export default function PublicationCategories({ text }: { text: PublicationsText["overview"]["categories"] }) {
  const reduce = useReducedMotion();

  return (
    <section className="publication-categories" id="publication-categories">
      <div className="container">
        <motion.div
          className="publication-categories-heading"
          initial={reduce ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">{text.label}</span>

          <h2>{renderAccent(text.heading, (s, k) => <span key={k}>{s}</span>)}</h2>

          <p>{text.description}</p>
        </motion.div>

        <div className="pc-families">
          {families.map((family) => (
            <div key={family.id} className={`pc-family fam-${family.id}`}>
              <h3 className="pc-family-name">
                <span aria-hidden="true" />
                {text.families[family.id] ?? family.name}
              </h3>

              <div className="pc-grid">
                {typesInFamily(family.id).map((type, index) => (
                  <motion.article
                    key={type.slug}
                    className="pc-card"
                    initial={reduce ? false : { opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.5, delay: index * 0.08, ease: EASE }}
                  >
                    <div className="pc-card-cover">
                      <TypeCover shape={type.cover} />
                    </div>

                    <div className="pc-card-body">
                      <h4>
                        <Link href={type.href} className="pc-card-link">
                          {text.types[type.slug]?.title ?? type.title}
                        </Link>
                      </h4>
                      <p>{text.types[type.slug]?.description ?? type.description}</p>
                      <span className="pc-card-more" aria-hidden="true">
                        {text.cardAction}
                        <ArrowUpRight size={16} />
                      </span>
                    </div>
                  </motion.article>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
