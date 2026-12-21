import {
  Images,
  FileText,
  Presentation,
} from "lucide-react";
import type { EventsText } from "@/content/pages/events";

/* Wording: Admin → Page wording → Events (src/content/pages/events.ts).
   One icon per card, in order. */
const ICONS = [FileText, Images, Presentation];

export default function PastEventsIntroduction({ text }: { text: EventsText["pastIntro"] }) {
  return (
    <section id="past-introduction" className="past-intro section">
      <div className="container">
        <div className="past-intro-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="past-archive-grid">
          {text.cards.map((item, i) => {
            const Icon = ICONS[i % ICONS.length];

            return (
              <article className="past-archive-card" key={i}>
                <div className="past-archive-icon">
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
