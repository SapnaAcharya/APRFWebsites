
import OngoingProjectsHero from "@/components/projects/OngoingProjectsHero";
import OngoingProjectsIntroduction from "@/components/projects/OngoingProjectsIntroduction";
import OngoingProjectList from "@/components/projects/OngoingProjectList";
import OngoingProjectsClosing from "@/components/projects/OngoingProjectsClosing";

export const metadata = {
  title: "Ongoing Projects | APRF",
  description:
    "Explore ongoing research projects and initiatives of Apex Policy Research Foundation.",
};

export default function OngoingProjectsPage() {
  return (
    <>
      <OngoingProjectsHero />
      <OngoingProjectsIntroduction />
      <OngoingProjectList />
      <OngoingProjectsClosing />
    </>
  );
}
