import { Fragment } from "react";
import { preload } from "react-dom";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ResearchDomains from "@/components/home/ResearchDomains";
import Reveal from "@/components/home/Reveal";
import HeroParallax from "@/components/home/HeroParallax";
import AnimatedImage from "@/components/home/AnimatedImage";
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
import {
  contentList,
  contentText,
  getCorePillars,
  getHomeResearchDomains,
  getHomeSteps,
  getImageSlots,
  getSiteContent,
} from "@/lib/db/queries";
import { renderAccent, splitLines, splitParagraphs } from "@/lib/content/accent";
import { getPageText } from "@/lib/db/page-text";
import { HOME_TEXT_PREFIX, homeText } from "@/content/pages/home";
import type { ImageSlotId } from "@/lib/media/slots";
import { pageMetadata } from "@/lib/db/seo";
import { getHomeHeroFlow } from "@/lib/db/home-hero-flow";
import { getHomeResearchVisuals } from "@/lib/db/home-research-visuals";
import { getHomeHowWeWorkVisuals } from "@/lib/db/home-how-we-work";
import { getHomeCollaborationSettings } from "@/lib/db/home-collaboration";
import { getHomeAboutGlance } from "@/lib/db/home-about-glance";
import { getHomeVisionMissionVisuals } from "@/lib/db/home-vision-mission";
import {
  HOME_HIDDEN_KEY,
  HOME_ORDER_KEY,
  parseBlockOrder,
  parseHiddenSections,
  type HomeBlockId,
} from "@/lib/content/home-sections";

/*
 * Homepage text, steps, pillars, research domains and areas come from
 * Prisma. The hero, About and research card photos use selected Media items,
 * with the built-in photos as defaults. Button links, the order of the
 * sections and which are shown: Admin → Homepage. Illustration templates
 * keep their designed layouts while their content and approved options are editable.
 */

/** The chapter (right-edge menu) of each block that has one. */
const BLOCK_CHAPTER: Partial<Record<HomeBlockId, string>> = {
  about: "about",
  research: "research-domains",
  visionMission: "vision-mission",
  collaborate: "collaborate",
};
export function generateMetadata() {
  return pageMetadata("/");
}

export default async function HomePage() {
  const [content, steps, pillars, images, researchDomains, more, layout, heroFlow, researchVisuals, howWeWorkVisuals, visionMissionVisuals, collaborationSettings, aboutGlanceSettings] = await Promise.all([
    getSiteContent("home."),
    getHomeSteps(),
    getCorePillars(),
    getImageSlots(),
    getHomeResearchDomains(),
    // labels in the graphics and button links (Admin → Homepage, each section's labels)
    getPageText(HOME_TEXT_PREFIX, homeText),
    // order and shown sections (Admin → Homepage)
    getSiteContent("layout.home."),
    getHomeHeroFlow(),
    getHomeResearchVisuals(),
    getHomeHowWeWorkVisuals(),
    getHomeVisionMissionVisuals(),
    getHomeCollaborationSettings(),
    getHomeAboutGlance(),
  ]);
  const hidden = parseHiddenSections(layout[HOME_HIDDEN_KEY]);
  const show = {
    about: !hidden.has("about"),
    howWeWork: !hidden.has("howWeWork"),
    foundation: !hidden.has("foundation"),
    research: !hidden.has("research"),
    visionMission: !hidden.has("visionMission"),
    collaborate: !hidden.has("collaborate"),
  };
  const aboutSection = show.about || show.howWeWork;

  // the blocks after the hero, in the saved order, without those not shown
  const isShown: Record<HomeBlockId, boolean> = {
    about: aboutSection,
    foundation: show.foundation,
    research: show.research,
    visionMission: show.visionMission,
    collaborate: show.collaborate,
  };
  const blocks = parseBlockOrder(layout[HOME_ORDER_KEY]).filter((block) => isShown[block]);
  // chapters (right-edge menu) in page order
  const chapters = ["overview", ...blocks.map((b) => BLOCK_CHAPTER[b]).filter((c): c is string => !!c)];
  // the hero's scroll cue goes to the research cards, or else the first section
  const firstId: Record<HomeBlockId, string> = {
    about: "about",
    foundation: "foundation",
    research: "research-domains",
    visionMission: "vision-mission",
    collaborate: "collaborate",
  };
  const scrollTarget = show.research ? "research-domains" : blocks.length ? firstId[blocks[0]] : null;
  const t = (key: string) => contentText(content, key);
  const hero = images["home.hero"];
  const aboutImage = images["home.about"];
  const topicsFor = (slug: string, fallback: string[]) => {
    const written = splitLines(content[`home.research.topics.${slug}`] ?? "");
    return written.length > 0 ? written : fallback;
  };
  const howImage = images["home.howWeWork"];
  const foundationImage = images["home.foundation"];
  const researchCards = researchDomains.map((domain) => {
    const slot = images[`home.research.${domain.slug}` as ImageSlotId];
    return {
      slug: domain.slug,
      title: domain.title,
      description: domain.description,
      topics: topicsFor(domain.slug, domain.areaTitles),
      image: slot?.customised ? slot.src : domain.image ?? slot?.src ?? "",
      imageAlt: slot?.alt ?? undefined,
    };
  });

  // each block's content, placed below in the saved order
  const render: Record<HomeBlockId, React.ReactNode> = {
    about: (
      <Fragment key="about">
            {/* 02 About: who APRF is, how it works, what guides it */}
            <section className="section about-section" id="about">
              {show.about && (<>
              {/* Centred section heading (same pattern on every section) */}
              <header className="container home-head">
                <Reveal y={16}>
                  <span className="section-label">{t("home.about.label")}</span>
                </Reveal>

                <TextReveal
                  as="h2"
                  className="section-heading"
                  accentClass="green-text"
                  text={t("home.about.heading")}
                />
              </header>

              <div className="container about-grid">
                <TiltVisual className="about-visual">
                  {/* Chosen in the admin (Homepage → Images), or the default photo.
                      An uploaded image brings its own description. */}
                  <AnimatedImage
                    animation={aboutImage.animation}
                    src={aboutImage.src}
                    alt={aboutImage.alt ?? t("home.about.imageAlt")}
                    width={aboutImage.width ?? 1000}
                    height={aboutImage.height ?? 700}
                    sizes="(max-width: 900px) 100vw, 50vw"
                  />

                  <div className="about-image-caption">
                    <span>{t("home.about.imageCaptionLabel")}</span>
                    <strong>{t("home.about.imageCaption")}</strong>
                  </div>

                  <div className="about-image-index">{more.about.imageIndex}</div>
                </TiltVisual>

                <div className="about-content">
                  {/* The About text as a picture (bridge, challenges, who we
                      empower); full official text under "Read the full
                      statement" (drawing: AboutGlance.tsx) */}
                  <AboutGlance paragraphs={splitParagraphs(t("home.about.body"))} text={more.about} settings={aboutGlanceSettings} />

                  <Reveal y={16} delay={0.3}>
                    <Link href={more.about.readMoreGoesTo} className="text-link">
                      {t("home.about.link")} <ArrowRight size={16} />
                    </Link>
                  </Reveal>
                </div>
              </div>
              </>)}

              {/* Research → consulting → dialogue → policy. Steps: Admin → Homepage → How APRF works */}
              {show.howWeWork && (
              <div className="container">
                <HowWeWork
                  heading={t("home.howWeWork.heading")}
                  caption={t("home.howWeWork.caption")}
                  steps={steps}
                  image={howImage.src || undefined}
                  visuals={howWeWorkVisuals}
                />
              </div>
              )}
            </section>
      </Fragment>
    ),
    foundation: (
      <Fragment key="foundation">
            {/* The values behind the work, as a growing tree. Pillars: Admin → About Us */}
            <PillarsScroll
              label={t("home.foundation.label")}
              heading={t("home.foundation.heading")}
              backgroundImage={foundationImage.src || undefined}
              pillars={pillars.map((p) => ({
                title: p.title,
                part: p.homeTagline ?? "",
                description: p.description,
              }))}
            />
      </Fragment>
    ),
    research: (
      <Fragment key="research">
            {/* 03 Research: the three domains and their policy areas */}
            <ResearchDomains
              label={t("home.research.label")}
              heading={t("home.research.heading")}
              introduction={t("home.research.introduction")}
              domains={researchCards}
              text={more.research}
              visuals={researchVisuals}
            />
      </Fragment>
    ),
    visionMission: (
      <Fragment key="visionMission">
            {/* 04 Direction */}
            {/* Vision & Mission as pictures: "the climb" on desktop, icon
                equations on phones. Wording: Admin → Homepage → Vision & mission */}
            <VisionMission
              label={t("home.visionMission.label")}
              heading={t("home.visionMission.heading")}
              vision={t("home.vision")}
              mission={t("home.mission")}
              missionSteps={contentList(content, "home.visionMission.missionSteps")}
              visionTags={contentList(content, "home.visionMission.visionTags")}
              text={more.visionMission}
              visuals={visionMissionVisuals}
            />
      </Fragment>
    ),
    collaborate: (
      <Fragment key="collaborate">
            {/* 05 Collaborate */}
            {/* Partner network that plays once in view. Wording: Admin → Homepage → Collaborate */}
            <CtaStory
              label={t("home.collaborate.label")}
              statements={contentList(content, "home.collaborate.statements")}
              introduction={t("home.collaborate.introduction")}
              /* No background photo here: the saved "home.collaborate" image was a
                 screenshot of this very section and showed up as ghost shapes
                 behind the text. To bring a photo back, pass
                 backgroundImage={images["home.collaborate"].src || undefined}. */
              text={more.collaborate}
              settings={collaborationSettings}
            />
      </Fragment>
    ),
  };

  // The hero photo is a CSS background, which browsers find late; start
  // downloading it right away (it is the largest thing in the first view).
  preload(hero.src, { as: "image", fetchPriority: "high" });

  return (
    <>
      <ScrollProgress />
      {/* Chapter indicator on the right edge. Names: Admin → Homepage → Section menu */}
      <ChapterNav text={more.chapters} order={chapters} />
      <Navbar />

      {/* "home-page" scopes the homepage colour overrides in home.css */}
      <main className="home-page">
        <section className="hero-section" id="overview">
          <HeroParallax image={hero.src} animated={hero.animation !== "none"} />
          <div className="hero-overlay" />

          <HeroScrollFade className="container hero-content">
            <div className="hero-eyebrow">
              <span />
              {t("home.hero.eyebrow")}
            </div>

            {/* Line-by-line heading: one line per "\n", *starred* words in italics */}
            <HeroHeading
              lines={splitLines(t("home.hero.heading")).map((line, i) => (
                <Fragment key={i}>
                  {renderAccent(line, (s, k) => <em key={k}>{s}</em>)}
                </Fragment>
              ))}
            />

            {/* Fully readable at once; words fade in after the heading */}
            <TextReveal
              variant="fade"
              delay={0.6}
              className="hero-description"
              text={t("home.hero.description")}
            />

            <div className="hero-actions">
              <Link href={more.hero.primaryButtonGoesTo} className="primary-button">
                {t("home.hero.primaryAction")} <ArrowRight size={16} />
              </Link>

              <Link href={more.hero.secondaryButtonGoesTo} className="outline-button">
                {t("home.hero.secondaryAction")} <ArrowUpRight size={15} />
              </Link>
            </div>

            {/* Visual summary: Research → Policy → Impact (drawing: HeroFlow.tsx) */}
            <HeroFlow settings={heroFlow} />

            <div className="hero-bottom">
              {/* Nepal outline with a pin at Kathmandu (drawing: HeroLocation.tsx) */}
              <HeroLocation lead={more.hero.locationLead} place={more.hero.location} settings={heroFlow.location} />
              {/* Scroll cue: a dot keeps sliding down a short track */}
              {scrollTarget && (
                <Link href={`#${scrollTarget}`} className="hero-scroll-link">
                  {more.hero.scrollCue}
                  <span className="hero-scroll-track" aria-hidden="true">
                    <span className="hero-scroll-dot" />
                  </span>
                </Link>
              )}
            </div>
          </HeroScrollFade>
        </section>

        {blocks.map((block) => render[block])}
      </main>

      <Footer />
    </>
  );
}
