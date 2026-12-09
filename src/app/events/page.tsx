import PastEventsHero from "@/components/events/past/PastEventsHero";
import PastEventsIntroduction from "@/components/events/past/PastEventsIntroduction";
import PastEventsArchive from "@/components/events/past/PastEventsArchive";
import PastEventsClosing from "@/components/events/past/PastEventsClosing";

export const metadata = {
  title: "Past Events | APRF",
  description:
    "Explore the archive of completed APRF events, activities, and event documentation.",
};

export default function PastEventsPage() {
  return (
    <>
      <PastEventsHero />
      <PastEventsIntroduction />
      <PastEventsArchive />
      <PastEventsClosing />
    </>
  );
}