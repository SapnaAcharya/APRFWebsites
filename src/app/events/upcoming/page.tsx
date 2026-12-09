import UpcomingEventsHero from "@/components/events/upcoming/UpcomingEventsHero";
import UpcomingEventsIntroduction from "@/components/events/upcoming/UpcomingEventsIntroduction";
import UpcomingEventsLibrary from "@/components/events/upcoming/UpcomingEventsLibrary";
import UpcomingEventsClosing from "@/components/events/upcoming/UpcomingEventsClosing";

export const metadata = {
  title: "Upcoming Events | APRF",
  description:
    "Discover upcoming events, activities, and participation opportunities at APRF.",
};

export default function UpcomingEventsPage() {
  return (
    <>
      <UpcomingEventsHero />
      <UpcomingEventsIntroduction />
      <UpcomingEventsLibrary />
      <UpcomingEventsClosing />
    </>
  );
}