import AboutHeroStory from "@/components/about-story/AboutHeroStory";
import AboutIntro from "@/components/about-story/AboutIntro";
import MissionRoad from "@/components/about-story/MissionRoad";
import PillarsTemple from "@/components/about-story/PillarsTemple";
import ValuesCompass from "@/components/about-story/ValuesCompass";
import ObjectivesFlow from "@/components/about-story/ObjectivesFlow";
import AboutPeople from "@/components/about-story/AboutPeople";
import StoryProgress from "@/components/about-story/StoryProgress";
import VisionFinale from "@/components/about-story/VisionFinale";
import "./about-story.css";

export const metadata = {
  title: "About APRF",
  description:
    "Learn about APRF's mission, vision, core pillars, institutional values, and objectives.",
};

/*
 * About page, in the order of APRF's official profile (introduction, vision &
 * mission, core pillars, values, objectives, advisory board, team), told as one story:
 *   banner (scrollytelling: the APRF building builds itself) → who we are (the bridge) →
 *   [ mission → vision → pillars → values → objectives ] → people →
 *   finale (the road arrives and forks into the next steps).
 * The bracketed chain has a sticky progress map (StoryProgress); its steps
 * are defined once in src/components/about-story/story.tsx.
 * The older section components in src/components/about/ still power the
 * /about/* sub-pages and hold the official text used here.
 */
export default function AboutPage() {
  return (
    <>
      <AboutHeroStory />
      <AboutIntro />
      <div className="about-story">
        <StoryProgress />
        <MissionRoad />
        <PillarsTemple />
        <ValuesCompass />
        <ObjectivesFlow />
      </div>
      <AboutPeople />
      <VisionFinale />
    </>
  );
}
