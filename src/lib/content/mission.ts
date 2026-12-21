import { contentText, type ContentMap } from "./text";
import { displayNumber } from "./about";

/** One of the mission's three commitments (Admin → About content → Mission page). */
export type MissionPrinciple = { number: string; title: string; description: string };

/**
 * The mission's three commitments, shown on /about/mission and as the
 * milestones on the About page's road. Their icons stay in code.
 */
export function missionPrinciples(text: ContentMap): MissionPrinciple[] {
  return [1, 2, 3].map((n, i) => ({
    number: displayNumber(i),
    title: contentText(text, `about.missionPage.principle${n}Title`),
    description: contentText(text, `about.missionPage.principle${n}Text`),
  }));
}
