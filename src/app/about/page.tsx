import AboutHeroStory from "@/components/about-story/AboutHeroStory";
import AboutIntro from "@/components/about-story/AboutIntro";
import AboutMessage from "@/components/about-story/AboutMessage";
import MissionRoad from "@/components/about-story/MissionRoad";
import PillarsTemple from "@/components/about-story/PillarsTemple";
import ValuesCompass from "@/components/about-story/ValuesCompass";
import ObjectivesFlow from "@/components/about-story/ObjectivesFlow";
import AboutPeople from "@/components/about-story/AboutPeople";
import StoryProgress from "@/components/about-story/StoryProgress";
import VisionFinale from "@/components/about-story/VisionFinale";
import SectionPhoto from "@/components/about-story/SectionPhoto";
import { getAboutPillars, getImageSlots, getAboutText, getInstitutionalValues, getObjectives } from "@/lib/db/queries";
import { missionPrinciples } from "@/lib/content/mission";
import { textGetter } from "@/lib/content/text";
import { getPageText } from "@/lib/db/page-text";
import { ABOUT_TEXT_PREFIX, aboutText } from "@/content/pages/about";
import { StoryTextProvider } from "@/components/about-story/StoryText";
import "./about-story.css";
import { pageMetadata } from "@/lib/db/seo";
import { getAboutIntroVisuals } from "@/lib/db/about-intro-visuals";
import { getAboutChallenges } from "@/lib/db/about-challenges";
import { getAboutPillarsVisuals } from "@/lib/db/about-pillars-visuals";
import { getAboutObjectivesVisuals } from "@/lib/db/about-objectives-visuals";
import { getAboutValuesVisuals } from "@/lib/db/about-values-visuals";
import { getAboutStoryVisuals } from "@/lib/db/about-story-visuals";
import { getAboutMessageSettings } from "@/lib/db/about-message-settings";

export function generateMetadata() {
  return pageMetadata("/about");
}

/*
 * About page, in the order of APRF's official profile (introduction, vision &
 * mission, core pillars, values, objectives, advisory board, team), told as one story:
 *   banner (scrollytelling: the APRF building builds itself) → who we are (the bridge) →
 *   [ mission → vision → pillars → values → objectives ] → people →
 *   finale (the road arrives and forks into the next steps).
 * The bracketed chain has a sticky progress map (StoryProgress); its steps
 * are defined once in src/components/about-story/story.tsx.
 * Pillars, values and objectives come from the database (CorePillar,
 * InstitutionalValue and Objective tables); the same data also feeds the
 * older /about/* sub-pages. All headings and text come from SiteContent
 * "about.*" (Admin → About content); the vision and mission statements
 * are home.vision and home.mission (Admin → Homepage). Buttons, cues and
 * captions are page text "page.about.*" (Admin → Page wording → About).
 */
export default async function AboutPage() {
  const [pillars, values, objectives, text, labels, images, introVisuals, challengeVisuals, pillarsVisuals, objectivesVisuals, valuesVisuals, storyVisuals, messageSettings] = await Promise.all([
    getAboutPillars(),
    getInstitutionalValues(),
    getObjectives(),
    getAboutText(),
    getPageText(ABOUT_TEXT_PREFIX, aboutText),
    getImageSlots(),
    getAboutIntroVisuals(),
    getAboutChallenges(),
    getAboutPillarsVisuals(),
    getAboutObjectivesVisuals(),
    getAboutValuesVisuals(),
    getAboutStoryVisuals(),
    getAboutMessageSettings(),
  ]);
  const t = textGetter(text);
  const photo = (slot: keyof typeof images) => images[slot].src || undefined;

  return (
    <>
      <SectionPhoto src={photo("about.hero")}>
        <AboutHeroStory text={text} pillars={pillars} values={values} objectives={objectives} labels={labels.hero} />
      </SectionPhoto>
      <SectionPhoto src={photo("about.intro")}>
        <AboutIntro text={text} labels={labels.intro} challengesImage={photo("about.challenges")} visuals={introVisuals} challengeVisuals={challengeVisuals} />
      </SectionPhoto>
      <AboutMessage labels={labels.message} settings={messageSettings} />
      <StoryTextProvider text={labels.story}>
      <div className="about-story">
        <StoryProgress />
        <SectionPhoto src={photo("about.missionVision")}>
          <MissionRoad text={text} principles={missionPrinciples(text)} labels={labels.mission} visuals={storyVisuals.mission} />
        </SectionPhoto>
        <SectionPhoto src={photo("about.pillars")}>
          <PillarsTemple
            pillars={pillars}
            heading={t("about.pillars.heading")}
            intro={t("about.pillars.introduction")}
            visuals={pillarsVisuals}
          />
        </SectionPhoto>
        <SectionPhoto src={photo("about.values")}>
        <ValuesCompass
            values={values}
            heading={t("about.values.heading")}
            intro={t("about.values.introduction")}
            hint={labels.values.hint}
            visuals={valuesVisuals}
          />
        </SectionPhoto>
        <SectionPhoto src={photo("about.objectives")}>
          <ObjectivesFlow
            objectives={objectives}
            heading={t("about.objectives.heading")}
            intro={t("about.objectives.introduction")}
            hubTitle={t("about.objectives.hubTitle")}
            labels={labels.objectives}
            visuals={objectivesVisuals}
          />
        </SectionPhoto>
      </div>
      </StoryTextProvider>
      <SectionPhoto src={photo("about.people")}>
        <AboutPeople text={text} labels={labels.people} visuals={storyVisuals.people} />
      </SectionPhoto>
      <SectionPhoto src={photo("about.finale")}>
        <VisionFinale text={text} visuals={storyVisuals.finale} />
      </SectionPhoto>
    </>
  );
}
