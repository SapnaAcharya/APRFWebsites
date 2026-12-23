import Image from "next/image";
import { animAttr } from "@/lib/media/slots";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import { DEFAULT_LINKS, heroStyle, type HeroSettings } from "@/lib/hero-settings";
import HeroLink from "@/components/policy-research/HeroLink";

/*
 * Economic Policy hero: a compact page header with the breadcrumb, the
 * official label and title, a one-line intro, and two actions. The five focus areas are introduced further
 * down the page, so the header stays short. Static by design.
 * Styles: .economic-hero.is-compact in
 * src/app/policy-research/economic/economic-story.css.
 */
/**
 * photo: the banner chosen in Admin → Policy Research → Hero management (image slot "research.economic.hero"), or the default.
 * settings: its focal point, overlay and button links (Admin → Policy Research → Hero management); none at the defaults.
 */
export default function EconomicPolicyHero({
  text,
  photo,
  animation,
  parent,
  settings,
}: {
  text: PolicyResearchText["economic"]["hero"];
  photo: string;
  animation?: string;
  parent: string;
  settings?: HeroSettings;
}) {
  return (
    <section className="economic-hero is-compact" aria-labelledby="economic-hero-title" style={settings && heroStyle("economic", settings)}>
      {/* Decorative backdrop: Kathmandu with the Himalaya (same photo as the
          homepage Economic Policy card). A green overlay keeps text readable. */}
      <div className="economic-hero-photo" aria-hidden="true" data-img-anim={animAttr(animation)}>
        <Image
          src={photo}
          alt=""
          fill
          preload
          sizes="100vw"
          quality={85} /* resized per device by the image optimiser; 85 keeps the sharpness */
        />
      </div>
      <div className="container economic-hero-container">
        <div className="economic-hero-content">
          <nav className="economic-hero-breadcrumb" aria-label="Breadcrumb">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/policy-research">{parent}</Link></li>
              <li><span className="current" aria-current="page">{text.breadcrumb}</span></li>
            </ol>
          </nav>

          {/* Label and title: APRF's official wording (Policy Research Domains document) */}
          <p className="economic-hero-label">
            <span className="economic-hero-label-line" aria-hidden="true" />
            {text.label}
          </p>

          {/* Title and intro read in line by line on page load (see ReadAlong) */}
          <ReadAlong
            as="h1"
            id="economic-hero-title"
            text={text.title}
            trigger="load"
            delay={250}
          />

          {/* Intro line: website wording drawn from APRF's mission; pending APRF approval */}
          <ReadAlong
            className="economic-hero-subtitle"
            text={text.subtitle}
            trigger="load"
            delay={700}
          />

          <div className="economic-hero-actions">
            {/* destinations: Admin → Policy Research → Hero management */}
            <HeroLink href={settings?.links.primary ?? DEFAULT_LINKS.economic.primary} className="economic-hero-primary">
              {text.primaryAction}
              <ArrowDown size={17} aria-hidden="true" />
            </HeroLink>
            <HeroLink href={settings?.links.secondary ?? DEFAULT_LINKS.economic.secondary} className="economic-hero-secondary">
              {text.secondaryAction}
              <ArrowUpRight size={17} aria-hidden="true" />
            </HeroLink>
          </div>
        </div>
      </div>
    </section>
  );
}
