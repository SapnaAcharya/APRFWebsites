
"use client";

import { motion } from "framer-motion";
import {
  Eye,
  Landmark,
  Users,
  Leaf,
  Globe2,
  ArrowUpRight,
} from "lucide-react";

export const visionImpacts = [
  {
    icon: Landmark,
    title: "Informed Policies",
    description: "Better decisions for a more prosperous Nepal.",
  },
  {
    icon: Users,
    title: "Empowered Communities",
    description: "Inclusive growth and improved social well-being.",
  },
  {
    icon: Leaf,
    title: "Sustainable Planet",
    description: "A greener and more resilient future.",
  },
];

export default function VisionSection() {
  return (
    <section className="vision-section" id="vision">
      <div className="vision-background" />

      <div className="vision-overlay" />

      <div className="container vision-container">
        <motion.div
          className="vision-heading"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65 }}
        >
          <span className="vision-eyebrow">
            <span />
            OUR PURPOSE
            <span />
          </span>

          <h2>
            Our <em>Vision</em>
          </h2>

          <p>
            A clear direction for research, policy innovation
            and sustainable development.
          </p>
        </motion.div>

        <motion.div
          className="vision-main"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75 }}
        >
          <div className="vision-statement">
            <div className="vision-icon">
              <Eye size={34} strokeWidth={1.5} />
            </div>

            <span className="vision-card-label">
              THE VISION OF APRF
            </span>

            <h3>
              To be the premier center for
              <span> evidence-based policy innovation</span>,
              driving sustainable impact both in Nepal and globally.
            </h3>

            <div className="vision-accent-line" />

            <p>
              Research, knowledge and innovative policy thinking
              can help shape a more informed and sustainable future.
            </p>
          </div>

          <div className="vision-visual">
            <div className="vision-globe">
              <Globe2 size={46} strokeWidth={1} />
            </div>

            <div className="vision-orbit vision-orbit-one" />
            <div className="vision-orbit vision-orbit-two" />

            <div className="vision-visual-caption">
              <span>NEPAL & BEYOND</span>
              <strong>Local insight. Global perspective.</strong>
            </div>

            <div className="vision-visual-tag">
              <ArrowUpRight size={15} />
              Sustainable impact
            </div>
          </div>
        </motion.div>

        <motion.div
          className="vision-impact"
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, delay: 0.1 }}
        >
          <div className="vision-impact-heading">
            <span>OUR ASPIRATION</span>
            <h3>A vision for lasting impact</h3>
          </div>

          <div className="vision-impact-items">
            {visionImpacts.map((item) => {
              const Icon = item.icon;

              return (
                <div className="vision-impact-item" key={item.title}>
                  <div className="vision-impact-icon">
                    <Icon size={24} strokeWidth={1.6} />
                  </div>

                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
