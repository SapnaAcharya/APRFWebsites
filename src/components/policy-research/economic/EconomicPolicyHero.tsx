import Image from "next/image";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";

/*
 * Economic Policy hero: a compact page header with the breadcrumb, the
 * official label and title, a one-line intro, and two actions. The five focus areas are introduced further
 * down the page, so the header stays short. Static by design.
 * Styles: .economic-hero.is-compact in
 * src/app/policy-research/economic/economic-story.css.
 */
export default function EconomicPolicyHero() {
  return (
    <section className="economic-hero is-compact" aria-labelledby="economic-hero-title">
      {/* Decorative backdrop: Kathmandu with the Himalaya (same photo as the
          homepage Economic Policy card). A green overlay keeps text readable. */}
      <div className="economic-hero-photo" aria-hidden="true">
        <Image
          src="/images/policy-research/economic/economic-hero.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          unoptimized /* served as prepared: re-encoding softens this 1296px photo */
        />
      </div>
      <div className="container economic-hero-container">
        <div className="economic-hero-content">
          <nav className="economic-hero-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/policy-research">Policy Research</Link></li>
              <li><span className="current" aria-current="page">Economic Policy</span></li>
            </ol>
          </nav>

          {/* Label and title: APRF's official wording (Policy Research Domains document) */}
          <p className="economic-hero-label">
            <span className="economic-hero-label-line" aria-hidden="true" />
            Policy Research Domains
          </p>

          {/* Title and intro read in line by line on page load (see ReadAlong) */}
          <ReadAlong
            as="h1"
            id="economic-hero-title"
            text="Economic Policy Research"
            trigger="load"
            delay={250}
          />

          {/* Intro line: website wording drawn from APRF's mission; pending APRF approval */}
          <ReadAlong
            className="economic-hero-subtitle"
            text="Building the economic foundations for sustainable development in Nepal."
            trigger="load"
            delay={700}
          />

          <div className="economic-hero-actions">
            <a href="#economic-overview" className="economic-hero-primary">
              Explore Economic Research
              <ArrowDown size={17} aria-hidden="true" />
            </a>
            <Link href="/contact" className="economic-hero-secondary">
              Connect With APRF
              <ArrowUpRight size={17} aria-hidden="true" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
