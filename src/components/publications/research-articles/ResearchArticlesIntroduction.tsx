import {
  Search,
  Microscope,
  BookOpenCheck,
} from "lucide-react";

const researchThemes = [
  {
    number: "01",
    icon: Search,
    title: "Exploring Research Questions",
    description:
      "Examining relevant questions and issues connected to economic, social, and environmental development.",
  },
  {
    number: "02",
    icon: Microscope,
    title: "Evidence and Analysis",
    description:
      "Presenting research-based analysis and perspectives to support a deeper understanding of complex issues.",
  },
  {
    number: "03",
    icon: BookOpenCheck,
    title: "Sharing Knowledge",
    description:
      "Making research discussions and scholarly contributions accessible to readers, researchers, and institutions.",
  },
];

export default function ResearchArticlesIntroduction() {
  return (
    <section className="research-articles-intro section">
      <div className="container">
        <div className="research-articles-intro-heading">
          <div>
            <span className="section-label">
              ABOUT RESEARCH ARTICLES
            </span>

            <h2 className="section-heading">
              Exploring Ideas.
              <span className="green-text">
                {" "}Advancing Knowledge.
              </span>
            </h2>
          </div>

          <p className="section-description">
            Research articles provide an opportunity to examine issues
            through structured inquiry, analysis, and evidence. They
            contribute to knowledge sharing and encourage informed
            discussion around policy and development challenges.
          </p>
        </div>

        <div className="research-articles-themes">
          {researchThemes.map((theme) => {
            const Icon = theme.icon;

            return (
              <article
                className="research-article-theme"
                key={theme.number}
              >
                <div className="research-article-theme-top">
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