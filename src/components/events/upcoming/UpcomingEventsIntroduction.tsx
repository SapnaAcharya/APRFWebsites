import {
  CalendarDays,
  MapPin,
  UserRoundCheck,
} from "lucide-react";

const eventDetails = [
  {
    icon: CalendarDays,
    title: "Event Schedule",
    description:
      "Find event dates, timings, and schedules to plan your participation.",
  },
  {
    icon: MapPin,
    title: "Venue and Access",
    description:
      "Check venue details or online participation information when provided.",
  },
  {
    icon: UserRoundCheck,
    title: "Participation",
    description:
      "Access registration and participation instructions for events that offer them.",
  },
];

export default function UpcomingEventsIntroduction() {
  return (
    <section
      id="upcoming-introduction"
      className="upcoming-intro section"
    >
      <div className="container">
        <div className="upcoming-intro-heading">
          <span className="section-label">UPCOMING ACTIVITIES</span>

          <h2 className="section-heading">
            Discover What&apos;s Happening Next.
          </h2>

          <p className="section-description">
            This section will bring together information about scheduled
            APRF events, helping visitors understand what is planned,
            when it takes place, and how they can participate.
          </p>
        </div>

        <div className="upcoming-info-grid">
          {eventDetails.map((item) => {
            const Icon = item.icon;

            return (
              <article className="upcoming-info-card" key={item.title}>
                <div className="upcoming-info-icon">
                  <Icon size={25} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}