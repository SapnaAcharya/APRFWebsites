
"use client";

import { motion } from "framer-motion";
import {
  ArrowDownRight,
  BookOpen,
  HeartPulse,
  Droplets,
  ArrowUpRight,
} from "lucide-react";
import Link from "next/link";

const socialThemes = [
  {
    number: "01",
    title: "Education Policy",
    description:
      "Exploring education policies and the systems that shape learning opportunities and educational development.",
    icon: BookOpen,
    href: "#social-research-areas",
  },
  {
    number: "02",
    title: "Healthcare Policy",
    description:
      "Understanding the policies and institutions that influence healthcare services and community well-being.",
    icon: HeartPulse,
    href: "#social-research-areas",
  },
  {
    number: "03",
    title: "Water and Sanitation Policy",
    description:
      "Exploring policy perspectives on access to safe water, sanitation services, and healthier communities.",
    icon: Droplets,
    href: "#social-research-areas",
  },
];

export default function SocialPolicyOverview() {
  return (
    <section
      className="social-overview section"
      id="social-overview"
    >
      <div className="container">

        {/* SECTION INTRODUCTION */}

        <div className="social-overview-header">
          <motion.div
            className="social-overview-intro"
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7 }}
          >
            <span className="section-label">
              UNDERSTANDING SOCIAL DEVELOPMENT
            </span>

            <h2 className="section-heading">
              Building Stronger Foundations
              for <span className="green-text">Society.</span>
            </h2>

            <p className="section-description">
              Social policies influence how people access
              essential services, develop opportunities,
              and participate in society. Understanding
              these policies is important for addressing
              social challenges and supporting inclusive
              development.
            </p>

            <p className="social-overview-secondary-text">
              Through its social policy research domain,
              APRF focuses on three interconnected areas:
              education, healthcare, and water and sanitation.
            </p>

            <Link
              href="#social-research-areas"
              className="social-overview-link"
            >
              Explore Research Areas
              <ArrowUpRight size={17} />
            </Link>
          </motion.div>

          {/* VISUAL SIDE */}

          <motion.div
            className="social-overview-visual"
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.8 }}
          >
            <div className="social-overview-image">
              <div className="social-overview-image-overlay" />

              <div className="social-overview-image-caption">
                <span>PEOPLE AND SOCIAL DEVELOPMENT</span>
                <p>
                  Essential services shape everyday
                  experiences and opportunities.
                </p>
              </div>
            </div>

            <div className="social-overview-visual-note">
              <span className="social-overview-note-icon">
                <ArrowDownRight size={22} />
              </span>

              <div>
                <strong>Three Connected Areas</strong>
                <p>
                  Exploring the foundations of social policy.
                </p>
              </div>
            </div>
          </motion.div>
        </div>

        {/* THREE SOCIAL POLICY THEMES */}

        <div className="social-overview-themes">
          <div className="social-overview-themes-heading">
            <div>
              <span className="section-label">
                OUR RESEARCH FOCUS
              </span>

              <h3>
                Three Areas. One Shared Purpose.
              </h3>
            </div>

            <p>
              Explore the three research areas that form
              APRF&apos;s Social Policy Research domain.
            </p>
          </div>

          <div className="social-overview-theme-grid">
            {socialThemes.map((theme, index) => {
              const Icon = theme.icon;

              return (
                <motion.div
                  key={theme.number}
                  className="social-overview-theme-card"
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.12,
                  }}
                >
                  <div className="social-overview-card-top">
                    <span>{theme.number}</span>

                    <div className="social-overview-theme-icon">
                      <Icon size={23} strokeWidth={1.7} />
                    </div>
                  </div>

                  <h4>{theme.title}</h4>

                  <p>{theme.description}</p>

                  <Link href={theme.href}>
                    Explore area
                    <ArrowUpRight size={16} />
                  </Link>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
