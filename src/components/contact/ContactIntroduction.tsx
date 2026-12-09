
"use client";

import { motion } from "framer-motion";
import {
  BookOpen,
  Handshake,
  MessagesSquare,
  ArrowUpRight,
} from "lucide-react";

const contactAreas = [
  {
    number: "01",
    icon: BookOpen,
    title: "Research Inquiries",
    description:
      "Connect with us regarding research activities, policy areas, publications, and evidence-based insights.",
  },
  {
    number: "02",
    icon: Handshake,
    title: "Institutional Collaboration",
    description:
      "Explore opportunities for institutional partnerships, joint research initiatives, and knowledge exchange.",
  },
  {
    number: "03",
    icon: MessagesSquare,
    title: "Policy Dialogue",
    description:
      "Engage with us in conversations, discussions, and initiatives focused on policy and sustainable development.",
  },
];

export default function ContactIntroduction() {
  return (
    <section
      className="contact-introduction section"
      id="contact-introduction"
    >
      <div className="container">
        <motion.div
          className="contact-intro-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7 }}
        >
          <div className="contact-intro-main">
            <span className="section-label">
              HOW CAN WE CONNECT?
            </span>

            <h2 className="section-heading">
              Every Meaningful Connection
              <span className="green-text"> Starts with a Conversation.</span>
            </h2>
          </div>

          <p className="contact-intro-description">
            At APRF, we welcome conversations that encourage research,
            strengthen collaboration, and support informed policy
            discussions. Whether you represent an institution, work in
            research, or simply want to learn more about our activities,
            we invite you to get in touch.
          </p>
        </motion.div>

        <div className="contact-intro-grid">
          {contactAreas.map((area, index) => {
            const Icon = area.icon;

            return (
              <motion.article
                key={area.number}
                className="contact-intro-card"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.6,
                  delay: index * 0.15,
                }}
              >
                <div className="contact-intro-card-top">
                  <span className="contact-intro-number">
                    {area.number}
                  </span>

                  <div className="contact-intro-icon">
                    <Icon size={23} strokeWidth={1.7} />
                  </div>
                </div>

                <h3>{area.title}</h3>

                <p>{area.description}</p>

                <div className="contact-intro-card-line">
                  <span />
                  <ArrowUpRight size={18} />
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
