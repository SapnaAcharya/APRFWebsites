import PastEventsHero from "@/components/events/past/PastEventsHero";
import PastEventsIntroduction from "@/components/events/past/PastEventsIntroduction";
import PastEventsArchive from "@/components/events/past/PastEventsArchive";
import { EVENTS_TEXT_PREFIX, eventsText } from "@/content/pages/events";
import { getPageText } from "@/lib/db/page-text";
import { getEventProgramme } from "@/lib/db/events";
import { getImageSlots } from "@/lib/db/queries";
import { pageMetadata } from "@/lib/db/seo";

export function generateMetadata() {
  return pageMetadata("/events/past");
}

export default async function PastEventsPage() {
  const [text, { past }, slots] = await Promise.all([getPageText(EVENTS_TEXT_PREFIX, eventsText), getEventProgramme(), getImageSlots()]);
  const banner = slots["events.past.hero"];

  return (
    <>
      <PastEventsHero text={text.pastHero} image={banner.customised ? banner.src : undefined} animation={banner.animation} />
      <PastEventsIntroduction text={text.pastIntro} />
      <PastEventsArchive text={text.pastList} events={past} />
    </>
  );
}
