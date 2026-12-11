import Image from "next/image";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";

/*
 * Environmental Policy hero: a compact page header in the same pattern as
 * the Economic and Social pages: breadcrumb, label, title that reads in word
 * by word, one intro line and two actions, over a photo.
 * Styles: .eh-* in src/app/policy-research/environmental/environmental-story.css.
 */
export default function EnvironmentalPolicyHero() {
  return (
    <section className="eh" aria-labelledby="environmental-hero-title">
      {/* Decorative backdrop: a forested Himalayan river valley. A green
          overlay keeps the text readable. */}
      <div className="eh-photo" aria-hidden="true">
        <Image
          src="/images/policy-research/environmental/environmental-hero.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          unoptimized /* served as prepared (2562px, upscaled and sharpened); re-encoding would soften it */
        />
      </div>

      <div className="container eh-container">
        <nav className="eh-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/policy-research">Policy Research</Link></li>
            <li><span aria-current="page">Environmental Policy</span></li>
          </ol>
        </nav>

        {/* Label and title: APRF's official wording (Policy Research Domains document) */}
        <p className="eh-label">
          <span aria-hidden="true" />
          Policy Research Domains
        </p>

        <ReadAlong as="h1" id="environmental-hero-title" text="Environmental Policy Research" trigger="load" delay={250} />

        {/* Intro line: condensed from the page's earlier hero paragraph;
            pending APRF approval */}
        <ReadAlong
          className="eh-subtitle"
          text="Building a sustainable future through climate action, a green economy, and cleaner environments."
          trigger="load"
          delay={700}
        />

        <div className="eh-actions">
          <a href="#environmental-overview" className="eh-primary">
            Explore Environmental Research
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <Link href="/contact" className="eh-secondary">
            Connect With APRF
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
