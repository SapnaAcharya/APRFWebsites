"use client";

import { motion } from "framer-motion";
import { BookOpen, Droplets, HeartPulse, Users } from "lucide-react";
import type { ElementType } from "react";

interface SocialTheme {
  number: string;
  title: string;
  description: string;
  focus: string[];
  icon: ElementType;
}

const socialThemes: SocialTheme[] = [
  {
    number: "01",
    title: "Education Policy",
    description:
      "Education policy shapes access to learning, education quality, and the opportunities people can pursue throughout life.",
    focus: [
      "Inclusive and equitable learning opportunities",
      "Education quality and learning outcomes",
      "Education systems and institutional development",
    ],
    icon: BookOpen,
  },
  {
    number: "02",
    title: "Healthcare Policy",
    description:
      "Healthcare policy influences access to essential services, the development of health systems, and community wellbeing.",
    focus: [
      "Access to quality healthcare services",
      "Healthcare systems and service delivery",
      "Public health and community wellbeing",
    ],
    icon: HeartPulse,
  },
  {
    number: "03",
    title: "Water and Sanitation Policy",
    description:
      "Water and sanitation policy supports public health, environmental wellbeing, and reliable access to essential services.",
    focus: [
      "Safe and reliable water access",
      "Sanitation services and infrastructure",
      "Sustainable water resource management",
    ],
    icon: Droplets,
  },
];

export default function SocialDevelopmentLandscape() {
  return (
    <section className="social-landscape" id="social-development-landscape">
      <div className="container">
        <motion.div
          className="social-landscape-heading"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
        >
          <span className="section-label">
            <Users size={16} />
            THE SOCIAL DEVELOPMENT LANDSCAPE
          </span>
          <h2>Three policy areas shaping social development</h2>
          <p>
            APRF&apos;s social policy research is organized around education,
            healthcare, and water and sanitation. Each area contributes to
            people&apos;s wellbeing and opportunities in a different way.
          </p>
        </motion.div>

        <div className="social-landscape-grid">
          {socialThemes.map((theme, index) => {
            const Icon = theme.icon;

            return (
              <motion.article
                className="social-landscape-card"
                key={theme.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.1 }}
              >
                <div className="social-landscape-card-top">
                  <span className="social-landscape-number">{theme.number}</span>
                  <span className="social-landscape-icon">
                    <Icon size={23} aria-hidden="true" />
                  </span>
                </div>
                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
                <div className="social-landscape-focus">
                  <h4>Key areas of focus</h4>
                  <ul>
                    {theme.focus.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
