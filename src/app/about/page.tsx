import Link from "next/link";
import { ArrowRight } from "lucide-react";
import AboutHero from "@/components/about/AboutHero";
import VisionSection from "@/components/about/VisionSection";
import MissionSection from "@/components/about/MissionSection";
import CorePillars from "@/components/about/CorePillars";
import InstitutionalValues from "@/components/about/InstitutionalValues";
import KeyObjectives from "@/components/about/KeyObjectives";

export const metadata = {
  title: "About APRF",
  description:
    "Learn about APRF's mission, vision, core pillars, institutional values, and objectives.",
};

export default function AboutPage() {
  return (
    <>
      <AboutHero />
      <VisionSection />
      <MissionSection />
      <CorePillars />
      <InstitutionalValues />
      <KeyObjectives />

      <section className="section about-people-section">
        <div className="container">
          <div className="about-people-heading">
            <span className="section-label">OUR PEOPLE</span>
            <h2 className="section-heading">
              The people behind APRF&apos;s work.
            </h2>
          </div>

          <div className="about-people-grid">
            <article className="about-people-card">
              <span className="section-label">GOVERNANCE</span>
              <h3>Advisory Board</h3>
              <Link href="/about/advisory-board" className="text-link">
                View the Advisory Board <ArrowRight size={16} />
              </Link>
            </article>

            <article className="about-people-card">
              <span className="section-label">RESEARCH TEAM</span>
              <h3>Team of Experts</h3>
              <Link href="/about/team" className="text-link">
                Meet the Team of Experts <ArrowRight size={16} />
              </Link>
            </article>
          </div>
        </div>
      </section>
    </>
  );
}
