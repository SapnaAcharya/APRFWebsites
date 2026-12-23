import Image from "next/image";
import { animAttr } from "@/lib/media/slots";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import type { PolicyResearchText } from "@/content/pages/policy-research";
import { DEFAULT_LINKS, heroStyle, type HeroSettings } from "@/lib/hero-settings";
import HeroLink from "@/components/policy-research/HeroLink";

/*
 * Environmental Policy hero: a compact page header in the same pattern as
 * the Economic and Social pages: breadcrumb, label, title that reads in word
 * by word, one intro line and two actions, over a photo.
 * Styles: .eh-* in src/app/policy-research/environmental/environmental-story.css.
 */
/**
 * photo: the banner chosen in Admin → Policy Research → Hero management (image slot "research.environmental.hero"), or the default.
 * settings: its focal point, overlay and button links (Admin → Policy Research → Hero management); none at the defaults.
 */
export default function EnvironmentalPolicyHero({
  text,
  photo,
  animation,
  parent,
  settings,
}: {
  text: PolicyResearchText["environmental"]["hero"];
  photo: string;
  animation?: string;
  parent: string;
  settings?: HeroSettings;
}) {
  return (
    <section className="eh" aria-labelledby="environmental-hero-title" style={settings && heroStyle("environmental", settings)}>
      {/* Decorative backdrop: a forested Himalayan river valley. A green
          overlay keeps the text readable. */}
      <div className="eh-photo" aria-hidden="true" data-img-anim={animAttr(animation)}>
        <Image
          src={photo}
          alt=""
          fill
          preload
          sizes="100vw"
          quality={85} /* resized per device by the image optimiser; 85 keeps the sharpness */
        />
      </div>

      <div className="container eh-container">
        <nav className="eh-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/policy-research">{parent}</Link></li>
            <li><span aria-current="page">{text.breadcrumb}</span></li>
          </ol>
        </nav>

        {/* Label and title: APRF's official wording (Policy Research Domains document) */}
        <p className="eh-label">
          <span aria-hidden="true" />
          {text.label}
        </p>

        <ReadAlong as="h1" id="environmental-hero-title" text={text.title} trigger="load" delay={250} />

        {/* Intro line: condensed from the page's earlier hero paragraph;
            pending APRF approval */}
        <ReadAlong
          className="eh-subtitle"
          text={text.subtitle}
          trigger="load"
          delay={700}
        />

        <div className="eh-actions">
          {/* destinations: Admin → Policy Research → Hero management */}
          <HeroLink href={settings?.links.primary ?? DEFAULT_LINKS.environmental.primary} className="eh-primary">
            {text.primaryAction}
            <ArrowDown size={17} aria-hidden="true" />
          </HeroLink>
          <HeroLink href={settings?.links.secondary ?? DEFAULT_LINKS.environmental.secondary} className="eh-secondary">
            {text.secondaryAction}
            <ArrowUpRight size={17} aria-hidden="true" />
          </HeroLink>
        </div>
      </div>
    </section>
  );
}
