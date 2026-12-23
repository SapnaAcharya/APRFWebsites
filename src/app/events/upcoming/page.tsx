import UpcomingEventsHero from "@/components/events/upcoming/UpcomingEventsHero";
import UpcomingEventsIntroduction from "@/components/events/upcoming/UpcomingEventsIntroduction";
import UpcomingEventsLibrary from "@/components/events/upcoming/UpcomingEventsLibrary";
import { EVENTS_TEXT_PREFIX, eventsText } from "@/content/pages/events";
import { getPageText } from "@/lib/db/page-text";
import { getEventProgramme } from "@/lib/db/events";
import { getImageSlots } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/events/upcoming");
}

export default async function UpcomingEventsPage() {
  const [text, { upcoming }, slots] = await Promise.all([getPageText(EVENTS_TEXT_PREFIX, eventsText), getEventProgramme(), getImageSlots()]);
  const banner = slots["events.upcoming.hero"];

  return (
    <>
      <UpcomingEventsHero text={text.upcomingHero} image={banner.customised ? banner.src : undefined} animation={banner.animation} />
      <UpcomingEventsIntroduction text={text.upcomingIntro} />
      <UpcomingEventsLibrary text={text.upcomingList} events={upcoming} />
    </>
  );
}
