import {
  FileSearch,
  ChartNoAxesCombined,
  BookOpen,
} from "lucide-react";

const reportThemes = [
  {
    number: "01",
    icon: FileSearch,
    title: "In-Depth Research",
    description:
      "Comprehensive examination of relevant questions and challenges across different areas of policy and development.",
  },
  {
    number: "02",
    icon: ChartNoAxesCombined,
    title: "Analysis and Evidence",
    description:
      "Organized research findings, analysis, and supporting evidence to help readers understand complex issues.",
  },
  {
    number: "03",
    icon: BookOpen,
    title: "Knowledge Resources",
    description:
      "Structured research documents that make information and perspectives accessible to institutions, researchers, and interested readers.",
  },
];

export default function ResearchReportsIntroduction() {
  return (
    <section className="research-reports-intro section">
      <div className="container">
        <div className="research-reports-intro-heading">
          <div>
            <span className="section-label">
              ABOUT RESEARCH REPORTS
            </span>

            <h2 className="section-heading">
              Comprehensive Research.
              <span className="green-text">
                {" "}Meaningful Insights.
              </span>
            </h2>
          </div>

          <p className="section-description">
            Research reports present detailed examinations of topics,
            research questions, and development challenges. They provide
            a structured way to communicate research findings, supporting
            evidence, and analytical perspectives.
          </p>
        </div>

        <div className="research-reports-themes">
          {reportThemes.map((theme) => {
            const Icon = theme.icon;

            return (
              <article
                className="research-report-theme"
                key={theme.number}
              >
                <div className="research-report-theme-top">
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