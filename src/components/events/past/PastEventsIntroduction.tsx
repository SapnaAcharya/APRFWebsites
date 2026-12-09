import {
  Images,
  FileText,
  Presentation,
} from "lucide-react";

const archiveItems = [
  {
    icon: FileText,
    title: "Event Documentation",
    description:
      "Access event descriptions, summaries, and relevant information about completed activities.",
  },
  {
    icon: Images,
    title: "Event Highlights",
    description:
      "Explore photographs and visual documentation from events when available.",
  },
  {
    icon: Presentation,
    title: "Resources and Materials",
    description:
      "Find presentations, supporting documents, and other event-related resources when published.",
  },
];

export default function PastEventsIntroduction() {
  return (
    <section id="past-introduction" className="past-intro section">
      <div className="container">
        <div className="past-intro-heading">
          <span className="section-label">EVENT DOCUMENTATION</span>

          <h2 className="section-heading">
            Preserving Experiences. Sharing Knowledge.
          </h2>

          <p className="section-description">
            An event archive provides a record of completed activities
            and makes their documentation accessible beyond the event
            itself. It can help visitors revisit discussions, explore
            shared resources, and understand previous engagements.
          </p>
        </div>

        <div className="past-archive-grid">
          {archiveItems.map((item) => {
            const Icon = item.icon;

            return (
              <article className="past-archive-card" key={item.title}>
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