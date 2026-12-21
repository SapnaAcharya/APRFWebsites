
"use client";

import { motion } from "framer-motion";
import { ContactPath, type ContactItem } from "./ContactDiagrams";
import { renderAccent } from "@/lib/content/accent";
import type { ContactText } from "@/content/pages/contact";
import Image from "next/image";

/* Wording: Admin → Page wording → Contact (src/content/pages/contact.ts).
   The three areas keep their icons here, in order. */
const ICONS: ContactItem["icon"][] = ["book-open", "handshake", "messages"];

export default function ContactIntroduction({ text, illustration }: { text: ContactText["intro"]; illustration?: string }) {
  const contactAreas = ICONS.map((icon, i) => ({ icon, ...text.areas[i] })) as [ContactItem, ContactItem, ContactItem];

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
            <span className="section-label">{text.label}</span>

            <h2 className="section-heading">{renderAccent(text.heading, (s, k) => <span key={k} className="green-text">{s}</span>)}</h2>
          </div>

          <p className="contact-intro-description">{text.description}</p>
        </motion.div>

        <ContactPath items={contactAreas} href="/contact#contact-form" linkText={text.linkText} illustration={illustration} />
      </div>
    </section>
  );
}
