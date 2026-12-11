import { Fragment } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ResearchDomains from "@/components/home/ResearchDomains";
import Reveal from "@/components/home/Reveal";
import HeroParallax from "@/components/home/HeroParallax";
import TiltVisual from "@/components/home/TiltVisual";
import PillarsScroll from "@/components/home/PillarsScroll";
import HeroFlow from "@/components/home/HeroFlow";
import HeroLocation from "@/components/home/HeroLocation";
import HeroScrollFade from "@/components/home/HeroScrollFade";
import HeroHeading from "@/components/home/HeroHeading";
import CtaStory from "@/components/home/CtaStory";
import TextReveal from "@/components/motion/TextReveal";
import VisionMission from "@/components/home/VisionMission";
import ScrollProgress from "@/components/motion/ScrollProgress";
import ChapterNav from "@/components/home/ChapterNav";
import HowWeWork from "@/components/home/HowWeWork";
import AboutGlance from "@/components/home/AboutGlance";
import "./home.css";

export default function HomePage() {
  // The hero photo is a CSS background, which browsers find late; start
  // downloading it right away (it is the largest thing in the first view).
  preload("/images/hero/hero.webp", { as: "image", fetchPriority: "high" });

  return (
    <>
      <ScrollProgress />
      {/* Chapter indicator on the right edge. Edit chapters in ChapterNav.tsx */}
      <ChapterNav />
      <Navbar />

      {/* "home-page" scopes the homepage colour overrides in home.css */}
      <main className="home-page">
        <section className="hero-section" id="overview">
          <HeroParallax />
          <div className="hero-overlay" />

          <HeroScrollFade className="container hero-content">
            <div className="hero-eyebrow">
              <span />
              APEX POLICY RESEARCH FOUNDATION
            </div>

            {/* Line-by-line heading. Each array item is one line. */}
            <HeroHeading
              lines={[
                "Building Evidence for a",
                <Fragment key="line-2"><em>Sustainable</em> Nepal.</Fragment>,
              ]}
            />

            {/* Fully readable at once; words fade in after the heading */}
            <TextReveal
              variant="fade"
              delay={0.6}
              className="hero-description"
              text="Advancing informed policy, meaningful innovation and sustainable development through independent research and evidence-based insights."
            />

            <div className="hero-actions">
              <Link href="/policy-research" className="primary-button">
                Explore Our Research <ArrowRight size={16} />
              </Link>

              <Link href="/about" className="outline-button">
                Discover APRF <ArrowUpRight size={15} />
              </Link>
            </div>

            {/* Visual summary: Research → Policy → Impact. Edit in HeroFlow.tsx */}
            <HeroFlow />

            <div className="hero-bottom">
              {/* Nepal outline with a pin at Kathmandu. Edit in HeroLocation.tsx */}
              <HeroLocation />
              {/* Scroll cue: a dot keeps sliding down a short track */}
              <Link href="#research-domains" className="hero-scroll-link">
                Scroll to explore
                <span className="hero-scroll-track" aria-hidden="true">
                  <span className="hero-scroll-dot" />
                </span>
              </Link>
            </div>
          </HeroScrollFade>
        </section>

        {/* 02 About: who APRF is, how it works, what guides it */}
        <section className="section about-section" id="about">
          {/* Centred section heading (same pattern on every section) */}
          <header className="container home-head">
            <Reveal y={16}>
              <span className="section-label">ABOUT APRF</span>
            </Reveal>

            <TextReveal
              as="h2"
              className="section-heading"
              accentClass="green-text"
              text={"Research that connects\n*knowledge with action.*"}
            />
          </header>

          <div className="container about-grid">
            <TiltVisual className="about-visual">
              <Image
                src="/images/hero/about/intro.jpg"
                alt="APRF research and policy dialogue"
                width={1000}
                height={700}
              />

              <div className="about-image-caption">
                <span>NEPAL</span>
                <strong>Research for a better tomorrow.</strong>
              </div>

              <div className="about-image-index">APRF / 01</div>
            </TiltVisual>

            <div className="about-content">
              {/* The About text as a picture (bridge, challenges, who we
                  empower); full official text under "Read the full
                  statement". Edit in AboutGlance.tsx */}
              <AboutGlance />

              <Reveal y={16} delay={0.3}>
                <Link href="/about" className="text-link">
                  Learn more about APRF <ArrowRight size={16} />
                </Link>
              </Reveal>
            </div>
          </div>

          {/* Research → consulting → dialogue → policy. Edit in HowWeWork.tsx */}
          <div className="container">
            <HowWeWork />
          </div>
        </section>

        {/* The values behind the work, as a growing tree. Edit in PillarsScroll.tsx */}
        <PillarsScroll />

        {/* 03 Research: the three domains and their policy areas */}
        <ResearchDomains />

        {/* Publications, projects, events or a Nepal map section can be added
            here once APRF has real items to show (not placeholder content). */}

        {/* 04 Direction */}
        {/* Vision & Mission as pictures: "the climb" on desktop, icon
            equations on phones. Official wording lives in VisionMission.tsx */}
        <VisionMission />

        {/* 05 Collaborate */}
        {/* Partner network that plays once in view. Edit text in CtaStory.tsx */}
        <CtaStory />
      </main>

      <Footer />
    </>
  );
}
