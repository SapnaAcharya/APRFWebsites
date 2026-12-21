import {
  CalendarDays,
  MapPin,
  UserRoundCheck,
} from "lucide-react";
import type { EventsText } from "@/content/pages/events";

/* Wording: Admin → Page wording → Events (src/content/pages/events.ts).
   One icon per card, in order. */
const ICONS = [CalendarDays, MapPin, UserRoundCheck];

export default function UpcomingEventsIntroduction({ text }: { text: EventsText["upcomingIntro"] }) {
  return (
    <section
      id="upcoming-introduction"
      className="upcoming-intro section"
    >
      <div className="container">
        <div className="upcoming-intro-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="upcoming-info-grid">
          {text.cards.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];

            return (
              <article className="upcoming-info-card" key={i}>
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
