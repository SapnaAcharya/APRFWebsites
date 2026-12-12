import UpcomingEventsHero from "@/components/events/upcoming/UpcomingEventsHero";
import UpcomingEventsIntroduction from "@/components/events/upcoming/UpcomingEventsIntroduction";
import UpcomingEventsLibrary from "@/components/events/upcoming/UpcomingEventsLibrary";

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
    </>
  );
}