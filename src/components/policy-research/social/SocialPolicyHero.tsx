import Image from "next/image";
import { animAttr } from "@/lib/media/slots";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import { DEFAULT_LINKS, heroStyle, type HeroSettings } from "@/lib/hero-settings";
import HeroLink from "@/components/policy-research/HeroLink";

/*
 * Social Policy hero: a compact page header in the same pattern as the
 * Economic page: breadcrumb, label, title that reads in line by line, one
 * intro line and two actions.
 * Styles: .ph-* in src/app/policy-research/social/social-story.css.
 */
/**
 * photo: the banner chosen in Admin → Policy Research → Hero management (image slot "research.social.hero"), or the default.
 * settings: its focal point, overlay and button links (Admin → Policy Research → Hero management); none at the defaults.
 */
export default function SocialPolicyHero({
  text,
  photo,
  animation,
  parent,
  settings,
}: {
  text: PolicyResearchText["social"]["hero"];
  photo: string;
  animation?: string;
  parent: string;
  settings?: HeroSettings;
}) {
  return (
    <section className="ph" aria-labelledby="social-hero-title" style={settings && heroStyle("social", settings)}>
      {/* Decorative backdrop: students in a Nepali classroom. A green overlay
          keeps the text readable. */}
      <div className="ph-photo" aria-hidden="true" data-img-anim={animAttr(animation)}>
        <Image
          src={photo}
          alt=""
          fill
          preload
          sizes="100vw"
          quality={85} /* resized per device by the image optimiser; 85 keeps the sharpness */
        />
      </div>

      <div className="container ph-container">
        <nav className="ph-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/policy-research">{parent}</Link></li>
            <li><span aria-current="page">{text.breadcrumb}</span></li>
          </ol>
        </nav>

        {/* Label and title: APRF's official wording (Policy Research Domains document) */}
        <p className="ph-label">
          <span aria-hidden="true" />
          {text.label}
        </p>

        <ReadAlong as="h1" id="social-hero-title" text={text.title} trigger="load" delay={250} />

        {/* Intro line: the page's earlier tagline with its three areas;
            pending APRF approval */}
        <ReadAlong
          className="ph-subtitle"
          text={text.subtitle}
          trigger="load"
          delay={700}
        />

        <div className="ph-actions">
          {/* destinations: Admin → Policy Research → Hero management */}
          <HeroLink href={settings?.links.primary ?? DEFAULT_LINKS.social.primary} className="ph-primary">
            {text.primaryAction}
            <ArrowDown size={17} aria-hidden="true" />
          </HeroLink>
          <HeroLink href={settings?.links.secondary ?? DEFAULT_LINKS.social.secondary} className="ph-secondary">
            {text.secondaryAction}
            <ArrowUpRight size={17} aria-hidden="true" />
          </HeroLink>
        </div>
      </div>
    </section>
  );
}
