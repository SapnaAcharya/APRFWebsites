
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight, BookOpen, HeartPulse, Droplets } from "lucide-react";

const socialThemes = [
  {
    number: "01",
    title: "Education",
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Healthcare",
    icon: HeartPulse,
  },
  {
    number: "03",
    title: "Water & Sanitation",
    icon: Droplets,
  },
];

export default function SocialPolicyHero() {
  const scrollToOverview = () => {
    document.getElementById("social-policy-overview")?.scrollIntoView({
      behavior: "smooth",
    });
  };

  return (
    <section className="social-hero">
      <div className="social-hero-background" />
      <div className="social-hero-overlay" />

      <div className="container social-hero-container">
        <motion.div
          className="social-hero-content"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="social-hero-breadcrumb">
            <Link href="/">Home</Link>
            <span>/</span>
            <Link href="/research">Research</Link>
            <span>/</span>
            <span>Social Policy</span>
          </div>

          <span className="social-hero-eyebrow">
            SOCIAL POLICY RESEARCH
          </span>

          <h1>
            Building Stronger
            <span> Social Foundations.</span>
          </h1>

          <p className="social-hero-description">
            Exploring the policies and systems that shape education,
            healthcare, water and sanitation, and the well-being of
            communities.
          </p>

          <div className="social-hero-actions">
            <button
              type="button"
              className="primary-button social-hero-button"
              onClick={scrollToOverview}
            >
              Explore Social Policy
              <ArrowDown size={18} />
            </button>

            <Link href="/contact" className="social-hero-secondary">
              Connect With APRF
              <ArrowUpRight size={18} />
            </Link>
          </div>
        </motion.div>

        <motion.div
          className="social-hero-themes"
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          {socialThemes.map((theme) => {
            const Icon = theme.icon;

            return (
              <div className="social-hero-theme" key={theme.number}>
                <span className="social-hero-theme-number">
                  {theme.number}
                </span>

                <Icon size={19} strokeWidth={1.7} />

                <span>{theme.title}</span>
              </div>
            );
          })}
        </motion.div>

        <div className="social-hero-bottom">
          <span>PEOPLE · POLICY · DEVELOPMENT</span>
          <span>APRF / SOCIAL POLICY RESEARCH</span>
        </div>
      </div>
    </section>
  );
}
