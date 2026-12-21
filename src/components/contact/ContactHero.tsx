
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Fragment } from "react";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";
import { renderRich } from "@/lib/content/accent";
import type { ContactText } from "@/content/pages/contact";
import { animAttr } from "@/lib/media/slots";

/* Wording: Admin → Page wording → Contact (src/content/pages/contact.ts). */
export default function ContactHero({ text, image, animation }: { text: ContactText["hero"]; image: string; animation?: string }) {
  return (
    <section className="contact-hero">
      <div
        className="pub-hero-photo"
        data-img-anim={animAttr(animation)}
        style={{ backgroundImage: `url(${JSON.stringify(image)})` }}
        aria-hidden="true"
      />

      <nav className="container pub-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">{text.breadcrumbHome}</Link>
          </li>
          <li>
            <span aria-current="page">{text.breadcrumb}</span>
          </li>
        </ol>
      </nav>

      <div className="container contact-hero-container">
        <motion.div
          className="contact-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="contact-hero-label">{text.label}</span>

          <h1>{renderRich(text.heading, (s, k) => <span key={k}>{s}</span>)}</h1>

          <p className="contact-hero-description">{text.description}</p>

          <div className="contact-hero-actions">
            <Link href="#contact-form" className="contact-primary-button">
              <Mail size={18} />
              {text.primaryAction}
              <ArrowRight size={17} />
            </Link>

            <Link
              href="#contact-information"
              className="contact-secondary-button"
            >
              {text.secondaryAction}
            </Link>
          </div>

          <div className="contact-hero-bottom">
            {text.keywords.map((word, i) => (
              <Fragment key={i}>
                {i > 0 && <span className="contact-hero-dot" />}
                <span>{word}</span>
              </Fragment>
            ))}
          </div>
        </motion.div>

        <motion.a
          href="#contact-introduction"
          className="contact-hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          aria-label={text.scrollCueLabel}
        >
          <span>{text.scrollCue}</span>
          <ArrowDown size={17} />
        </motion.a>
      </div>
    </section>
  );
}
