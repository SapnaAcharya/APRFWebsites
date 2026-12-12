
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowRight, Mail } from "lucide-react";

export default function ContactHero() {
  return (
    <section className="contact-hero">
      <div
        className="pub-hero-photo"
        style={{ backgroundImage: "url(/images/contact/contact-hero.jpg)" }}
        aria-hidden="true"
      />

      <nav className="container pub-breadcrumb" aria-label="Breadcrumb">
        <ol>
          <li>
            <Link href="/">Home</Link>
          </li>
          <li>
            <span aria-current="page">Contact</span>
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
          <span className="contact-hero-label">
            CONNECT WITH APRF
          </span>

          <h1>
            Let’s Connect.
            <br />
            <span>Let’s Create Impact.</span>
          </h1>

          <p className="contact-hero-description">
            Whether you are interested in research collaboration,
            policy dialogue, institutional partnerships, or learning
            more about our work, we welcome the opportunity to connect.
          </p>

          <div className="contact-hero-actions">
            <Link href="#contact-form" className="contact-primary-button">
              <Mail size={18} />
              Send an Inquiry
              <ArrowRight size={17} />
            </Link>

            <Link
              href="#contact-information"
              className="contact-secondary-button"
            >
              Explore Contact Details
            </Link>
          </div>

          <div className="contact-hero-bottom">
            <span>Research</span>
            <span className="contact-hero-dot" />
            <span>Dialogue</span>
            <span className="contact-hero-dot" />
            <span>Collaboration</span>
          </div>
        </motion.div>

        <motion.a
          href="#contact-introduction"
          className="contact-hero-scroll"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
          aria-label="Scroll to contact introduction"
        >
          <span>SCROLL TO EXPLORE</span>
          <ArrowDown size={17} />
        </motion.a>
      </div>
    </section>
  );
}
