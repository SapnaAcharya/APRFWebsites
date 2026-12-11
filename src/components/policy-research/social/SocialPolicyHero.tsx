import Image from "next/image";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";

/*
 * Social Policy hero: a compact page header in the same pattern as the
 * Economic page: breadcrumb, label, title that reads in line by line, one
 * intro line and two actions.
 * Styles: .ph-* in src/app/policy-research/social/social-story.css.
 */
export default function SocialPolicyHero() {
  return (
    <section className="ph" aria-labelledby="social-hero-title">
      {/* Decorative backdrop: students in a Nepali classroom. A green overlay
          keeps the text readable. */}
      <div className="ph-photo" aria-hidden="true">
        <Image
          src="/images/policy-research/social/social-hero.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          unoptimized /* served as prepared (2470px, upscaled and sharpened); re-encoding would soften it */
        />
      </div>

      <div className="container ph-container">
        <nav className="ph-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/policy-research">Policy Research</Link></li>
            <li><span aria-current="page">Social Policy</span></li>
          </ol>
        </nav>

        {/* Label and title: APRF's official wording (Policy Research Domains document) */}
        <p className="ph-label">
          <span aria-hidden="true" />
          Policy Research Domains
        </p>

        <ReadAlong as="h1" id="social-hero-title" text="Social Policy Research" trigger="load" delay={250} />

        {/* Intro line: the page's earlier tagline with its three areas;
            pending APRF approval */}
        <ReadAlong
          className="ph-subtitle"
          text="Building stronger social foundations across education, healthcare, and water and sanitation."
          trigger="load"
          delay={700}
        />

        <div className="ph-actions">
          <a href="#social-overview" className="ph-primary">
            Explore Social Research
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <Link href="/contact" className="ph-secondary">
            Connect With APRF
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
