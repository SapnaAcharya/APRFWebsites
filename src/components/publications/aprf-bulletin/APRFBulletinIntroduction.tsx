
import {
  BookOpen,
  Lightbulb,
  Network,
} from "lucide-react";

const themes = [
  {
    icon: BookOpen,
    title: "Research Highlights",
    description:
      "Share accessible updates about research activities and emerging policy discussions.",
  },
  {
    icon: Lightbulb,
    title: "Ideas and Perspectives",
    description:
      "Present perspectives and insights on economic, social, and environmental development.",
  },
  {
    icon: Network,
    title: "Institutional Activities",
    description:
      "Keep readers informed about organizational developments, events, and collaborations.",
  },
];

export default function APRFBulletinIntroduction() {
  return (
    <section className="section aprf-bulletin-intro">
      <div className="container">
        <div className="aprf-bulletin-intro-grid">
          <div className="aprf-bulletin-intro-heading">
            <span className="section-label">
              ABOUT THE BULLETIN
            </span>

            <h2 className="section-heading">
              Keeping Knowledge Moving.{" "}
              <span className="green-text">
                Sharing What Matters.
              </span>
            </h2>
          </div>

          <div className="aprf-bulletin-intro-content">
            <p>
              The APRF Bulletin is envisioned as a platform for
              sharing institutional updates, research highlights,
              policy perspectives, and activities connected with
              the Foundation&apos;s work.
            </p>

            <p>
              Through accessible and periodic updates, the
              bulletin can help readers follow developments in
              research, policy discussions, and sustainable
              development.
            </p>
          </div>
        </div>

        <div className="aprf-bulletin-theme-grid">
          {themes.map((theme, index) => {
            const Icon = theme.icon;

            return (
              <article
                className="aprf-bulletin-theme-card"
                key={theme.title}
              >
                <span className="aprf-bulletin-theme-number">
                  0{index + 1}
                </span>

                <div className="aprf-bulletin-theme-icon">
                  <Icon size={23} />
                </div>

                <h3>{theme.title}</h3>
                <p>{theme.description}</p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
