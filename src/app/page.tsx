import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  ArrowUpRight,
  Leaf,
  Lightbulb,
  Microscope,
} from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ResearchDomains from "@/components/home/ResearchDomains";

const pillars = [
  {
    icon: Microscope,
    title: "Evidence",
    description:
      "Conducting rigorous, applied research to inform public policy and drive actionable solutions.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Cultivating forward-thinking approaches to solve traditional and emerging policy bottlenecks.",
  },
  {
    icon: Leaf,
    title: "Sustainability",
    description:
      "Advancing long-term impact by prioritizing policies that balance economic growth with environmental resilience and social well-being.",
  },
];

export default function HomePage() {
  return (
    <>
      <Navbar />

      <main>
        <section className="hero-section">
          <div className="hero-image" />
          <div className="hero-overlay" />

          <div className="container hero-content">
            <div className="hero-eyebrow">
              <span />
              APEX POLICY RESEARCH FOUNDATION
            </div>

            <h1>
              Building Evidence
              <br />
              for a <em>Sustainable</em>
              <br />
              Nepal.
            </h1>

            <p>
              Advancing informed policy, meaningful innovation and
              sustainable development through independent research
              and evidence-based insights.
            </p>

            <div className="hero-actions">
              <Link href="/policy-research" className="primary-button">
                Explore Our Research <ArrowRight size={16} />
              </Link>

              <Link href="/about" className="outline-button">
                Discover APRF <ArrowUpRight size={15} />
              </Link>
            </div>

            <div className="hero-bottom">
              <span>INDEPENDENT THINKING. INFORMED POLICY.</span>
              <span>NEPAL &nbsp; &middot; &nbsp; SOUTH ASIA</span>
            </div>
          </div>

          <div className="hero-side-label">
            EVIDENCE &middot; INNOVATION &middot; SUSTAINABILITY
          </div>
        </section>

        <ResearchDomains />

        <section className="section publications-section">
          <div className="container">
            <div className="section-topline">
              <div>
                <span className="section-label">PUBLICATIONS</span>
                <h2 className="section-heading">
                  Explore APRF&apos;s research and
                  <span className="green-text"> publications.</span>
                </h2>
                <p className="section-description">
                  Browse APRF&apos;s research reports, policy briefs and
                  other published work.
                </p>
              </div>

              <Link href="/publications" className="text-link">
                View all publications <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="section about-section">
          <div className="container about-grid">
            <div className="about-visual">
              <Image
                src="https://images.unsplash.com/photo-1544735716-392fe2489ffa?w=1000&q=85"
                alt="Mountain landscape in Nepal"
                width={1000}
                height={700}
                unoptimized
              />

              <div className="about-image-caption">
                <span>NEPAL</span>
                <strong>Research for a better tomorrow.</strong>
              </div>

              <div className="about-image-index">APRF / 01</div>
            </div>

            <div className="about-content">
              <span className="section-label">ABOUT APRF</span>

              <h2 className="section-heading">
                Research that connects
                <span className="green-text"> knowledge</span> with action.
              </h2>

              <p className="section-description">
                APRF&apos;s policy research is organized around Economic,
                Social and Environmental domains. The foundation examines
                policy questions connected to Nepal&apos;s development and
                shares research to inform policy discussions.
              </p>

              <Link href="/about" className="text-link">
                Learn more about APRF <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </section>

        <section className="pillars-section">
          <div className="container pillars-grid">
            <div className="pillars-intro">
              <span className="section-label">OUR FOUNDATION</span>
              <h2>
                What guides
                <br />
                our work?
              </h2>
            </div>

            {pillars.map((pillar) => {
              const Icon = pillar.icon;

              return (
                <div className="pillar-card" key={pillar.title}>
                  <div className="pillar-icon">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3>{pillar.title}</h3>
                  <p>{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </section>

        <section className="cta-section">
          <div className="container cta-content">
            <div>
              <span className="section-label">COLLABORATE WITH APRF</span>

              <h2>
                Better evidence.
                <br />
                Better policies.
                <br />
                <em>A better future.</em>
              </h2>

              <p>
                Join the conversation and contribute to research
                and ideas shaping sustainable development.
              </p>
            </div>

            <Link href="/contact" className="primary-button">
              Connect with us <ArrowUpRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
