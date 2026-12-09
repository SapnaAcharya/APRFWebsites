
"use client";

import { motion } from "framer-motion";
import { ArrowDown, ArrowUpRight } from "lucide-react";

export default function ResearchHero() {
  return (
    <section className="research-hero">
      <div className="research-hero-container">

        {/* Left Content */}
        <motion.div
          className="research-hero-content"
          initial={{ opacity: 0, y: 35 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <div className="research-hero-label">
            <span className="research-hero-label-line" />
            <span>APEX POLICY RESEARCH FOUNDATION</span>
          </div>

          <h1>
            Research That
            <br />
            <span>Shapes Tomorrow.</span>
          </h1>

          <p className="research-hero-description">
            Exploring the challenges and opportunities shaping
            Nepal through research, policy insights, and a
            commitment to sustainable development.
          </p>

          <div className="research-hero-actions">
            <a href="#research-domains" className="research-hero-button">
              Explore Research Areas
              <ArrowUpRight size={19} />
            </a>

            <a href="/about" className="research-hero-secondary">
              Discover APRF
            </a>
          </div>

          <div className="research-hero-bottom">
            <span>Evidence</span>
            <span className="research-hero-dot" />
            <span>Policy</span>
            <span className="research-hero-dot" />
            <span>Development</span>
          </div>
        </motion.div>

        {/* Right Visual */}
        <motion.div
          className="research-hero-visual"
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
        >
          <div className="research-hero-image-wrapper">
            <Image
              src="/images/research/research-hero.jpg"
              alt="Nepal landscape representing research and development"
              className="research-hero-image"
              width={1200}
              height={800}
            />

            <div className="research-hero-image-overlay" />
          </div>

          <div className="research-hero-image-caption">
            <span className="research-caption-line" />
            <div>
              <span className="research-caption-label">
                RESEARCH FOR NEPAL
              </span>
              <p>Understanding today. Informing tomorrow.</p>
            </div>
          </div>

          <div className="research-hero-scroll">
            <span>SCROLL TO EXPLORE</span>
            <ArrowDown size={16} />
          </div>
        </motion.div>

      </div>
    </section>
  );
}
import Image from "next/image";
