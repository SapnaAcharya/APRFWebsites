import {
  Users,
  MessageSquareText,
  Lightbulb,
} from "lucide-react";

const eventValues = [
  {
    number: "01",
    icon: Users,
    title: "Knowledge Sharing",
    description:
      "Events can provide opportunities for researchers, practitioners, and stakeholders to exchange knowledge and experiences.",
  },
  {
    number: "02",
    icon: MessageSquareText,
    title: "Policy Dialogue",
    description:
      "Discussions and engagements can create space to examine policy challenges and consider different perspectives.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Ideas and Collaboration",
    description:
      "Events can encourage connections, collaborative thinking, and conversations around sustainable development.",
  },
];

export default function EventsIntroduction() {
  return (
    <section id="events-introduction" className="events-intro section">
      <div className="container">
        <div className="events-intro-heading">
          <span className="section-label">ABOUT APRF EVENTS</span>

          <h2 className="section-heading">
            Creating Opportunities for Conversation and Collaboration.
          </h2>

          <p className="section-description">
            Events offer a platform for bringing people together to exchange
            knowledge, discuss policy issues, and engage with ideas that
            contribute to economic, social, and environmental development.
          </p>
        </div>

        <div className="events-value-grid">
          {eventValues.map((item) => {
            const Icon = item.icon;

            return (
              <article className="events-value-card" key={item.number}>
                <div className="events-value-top">
                  <span>{item.number}</span>
                  <Icon size={26} />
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