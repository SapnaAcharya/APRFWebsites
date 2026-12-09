
"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Building2,
  ArrowRight,
  Users,
} from "lucide-react";
import Link from "next/link";

const collaborationOptions = [
  {
    number: "01",
    icon: BookOpen,
    title: "Research Collaboration",
    description:
      "Explore opportunities to exchange research ideas, contribute expertise, and engage in discussions around economic, social, and environmental policy issues.",
    linkText: "Discuss Research",
  },
  {
    number: "02",
    icon: Building2,
    title: "Institutional Engagement",
    description:
      "Connect with APRF to explore potential engagement with academic institutions, research organizations, development partners, and other stakeholders.",
    linkText: "Explore Engagement",
  },
  {
    number: "03",
    icon: Users,
    title: "Knowledge Exchange",
    description:
      "Share perspectives, exchange knowledge, and contribute to conversations that encourage evidence-informed thinking and policy dialogue.",
    linkText: "Start a Conversation",
  },
];

export default function ContactCollaboration() {
  return (
    <section
      className="contact-collaboration-section"
      id="contact-collaboration"
    >
      <div className="container">
        <motion.div
          className="contact-collaboration-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-label">
            CONNECT WITH APRF
          </span>

          <h2>
            Building Connections for
            <span className="green-text"> Meaningful Impact.</span>
          </h2>

          <p>
            Meaningful policy progress often begins with shared ideas,
            research collaboration, and constructive dialogue. Connect
            with APRF to explore opportunities for engagement and
            knowledge exchange.
          </p>
        </motion.div>

        <div className="contact-collaboration-grid">
          {collaborationOptions.map((option, index) => {
            const Icon = option.icon;

            return (
              <motion.article
                className="contact-collaboration-card"
                key={option.number}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.12,
                }}
              >
                <div className="contact-collaboration-card-top">
                  <span className="contact-collaboration-number">
                    {option.number}
                  </span>

                  <div className="contact-collaboration-icon">
                    <Icon size={25} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{option.title}</h3>

                <p>{option.description}</p>

                <Link
                  href="/contact#contact-form"
                  className="contact-collaboration-link"
                >
                  {option.linkText}
                  <ArrowRight size={17} />
                </Link>
              </motion.article>
            );
          })}
        </div>

        <motion.div
          className="contact-collaboration-banner"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <div>
            <span className="contact-collaboration-banner-label">
              HAVE AN IDEA TO SHARE?
            </span>

            <h3>
              Let&apos;s begin with a conversation.
            </h3>

            <p>
              Reach out to share your ideas, discuss an area of interest,
              or explore a possible opportunity for collaboration.
            </p>
          </div>

          <Link
            href="/contact#contact-form"
            className="contact-collaboration-button"
          >
            Get in Touch
            <ArrowRight size={18} />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
