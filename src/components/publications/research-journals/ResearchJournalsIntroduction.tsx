import {
  BookMarked,
  GraduationCap,
  Lightbulb,
} from "lucide-react";

const journalThemes = [
  {
    number: "01",
    icon: BookMarked,
    title: "Research Contributions",
    description:
      "A space for presenting scholarly work, research discussions, and contributions to knowledge across relevant disciplines.",
  },
  {
    number: "02",
    icon: GraduationCap,
    title: "Academic Perspectives",
    description:
      "Connecting academic thinking with important economic, social, environmental, and development-related questions.",
  },
  {
    number: "03",
    icon: Lightbulb,
    title: "Knowledge and Innovation",
    description:
      "Encouraging the exchange of ideas and research perspectives that can inform wider policy and development discussions.",
  },
];

export default function ResearchJournalsIntroduction() {
  return (
    <section className="research-journals-intro section">
      <div className="container">
        <div className="research-journals-intro-heading">
          <div>
            <span className="section-label">
              ABOUT RESEARCH JOURNALS
            </span>

            <h2 className="section-heading">
              Advancing Scholarship.
              <span className="green-text">
                {" "}Connecting Knowledge.
              </span>
            </h2>
          </div>

          <p className="section-description">
            Research journals provide a platform for sharing scholarly
            contributions, examining emerging ideas, and engaging with
            research across different fields. They help make academic
            knowledge accessible to researchers, institutions, and
            interested readers.
          </p>
        </div>

        <div className="research-journals-themes">
          {journalThemes.map((theme) => {
            const Icon = theme.icon;

            return (
              <article
                className="research-journal-theme"
                key={theme.number}
              >
                <div className="research-journal-theme-top">
                  <span>{theme.number}</span>
                  <Icon size={26} strokeWidth={1.6} />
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