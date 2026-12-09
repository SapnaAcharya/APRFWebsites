import {
  BookOpenText,
  FileSearch,
  MessagesSquare,
} from "lucide-react";

const contentAreas = [
  {
    number: "01",
    icon: FileSearch,
    title: "Research and Analysis",
    description:
      "Study reports can present detailed investigations, assessments, and analysis of specific development and policy issues.",
  },
  {
    number: "02",
    icon: BookOpenText,
    title: "Knowledge and Evidence",
    description:
      "Research-based publications can organize relevant information and communicate findings in a structured format.",
  },
  {
    number: "03",
    icon: MessagesSquare,
    title: "Ideas and Discussions",
    description:
      "Blogs can make complex policy topics easier to understand through accessible explanations and informed discussion.",
  },
];

export default function StudyReportsIntroduction() {
  return (
    <section
      id="study-reports-introduction"
      className="study-reports-intro section"
    >
      <div className="container">
        <div className="study-reports-intro-heading">
          <span className="section-label">ABOUT THIS COLLECTION</span>

          <h2 className="section-heading">
            Making Research Accessible. Connecting Ideas to Understanding.
          </h2>

          <p className="section-description">
            Study reports and blogs provide different ways to communicate
            research and policy-related knowledge. While reports offer
            structured and detailed analysis, blogs provide a more accessible
            space for explaining issues, sharing ideas, and encouraging
            discussion.
          </p>
        </div>

        <div className="study-reports-intro-grid">
          {contentAreas.map((item) => {
            const Icon = item.icon;

            return (
              <article
                className="study-reports-intro-card"
                key={item.number}
              >
                <div className="study-reports-intro-card-top">
                  <span>{item.number}</span>
                  <Icon size={26} />
                </div>

                <h3>{item.title}</h3>
                <p>{item.description}</p>
              </article>
            );
          })}
        </div>

        <p className="study-reports-editorial-note">
          This section describes the general purpose of study reports and
          blogs. It does not represent a claim about currently available
          APRF publications.
        </p>
      </div>
    </section>
  );
}