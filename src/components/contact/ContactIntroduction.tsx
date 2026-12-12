
"use client";

import { motion } from "framer-motion";
import { ContactPath, type ContactItem } from "./ContactDiagrams";

/* The link text below is new wording, pending APRF approval. */

const contactAreas: [ContactItem, ContactItem, ContactItem] = [
  {
    icon: "book-open",
    title: "Research Inquiries",
    description:
      "Connect with us regarding research activities, policy areas, publications, and evidence-based insights.",
  },
  {
    icon: "handshake",
    title: "Institutional Collaboration",
    description:
      "Explore opportunities for institutional partnerships, joint research initiatives, and knowledge exchange.",
  },
  {
    icon: "messages",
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

        <ContactPath items={contactAreas} href="/contact#contact-form" linkText="Write to us about this" />
      </div>
    </section>
  );
}
