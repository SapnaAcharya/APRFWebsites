import Link from "next/link";
import TypeCover from "@/components/publications/graphics/TypeCover";
import {
  ArrowUpRight,
  FileText,
  Newspaper,
  CheckCircle2,
} from "lucide-react";

const contentTypes = [
  {
    number: "01",
    label: "DETAILED RESEARCH",
    title: "Study Reports",
    description:
      "A structured format for presenting research studies, assessments, and detailed examinations of development and policy-related subjects.",
    features: [
      "Research background and context",
      "Study objectives and scope",
      "Analysis and discussion",
      "Findings and conclusions",
    ],
    icon: FileText,
    cover: "report" as const,
    className: "report",
    href: "#study-reports-library",
  },
  {
    number: "02",
    label: "ACCESSIBLE DISCUSSION",
    title: "Blogs",
    description:
      "A more accessible format for communicating ideas, explaining policy developments, and discussing issues relevant to research and society.",
    features: [
      "Explanations of policy issues",
      "Research-related insights",
      "Commentary and discussion",
      "Accessible knowledge sharing",
    ],
    icon: Newspaper,
    cover: "article" as const,
    className: "blog",
    href: "#study-reports-library",
  },
];

export default function StudyReportsContentTypes() {
  return (
    <section className="study-content-types section">
      <div className="container">
        <div className="study-content-heading">
          <span className="section-label">PUBLICATION FORMATS</span>

          <h2 className="section-heading">
            Two Formats. One Shared Purpose.
          </h2>

          <p className="section-description">
            Different ways of communicating research, evidence, and ideas
            to readers, researchers, and policy stakeholders.
          </p>
        </div>

        <div className="study-content-grid">
          {contentTypes.map((item) => {

            return (
              <article
                className={`study-content-card fam-updates ${item.className}`}
                key={item.number}
              >
                <div className="study-content-card-top">
                  <div className="study-content-cover">
                    <TypeCover shape={item.cover} />
                  </div>

                  <span>{item.number}</span>
                </div>

                <span className="study-content-label">
                  {item.label}
                </span>

                <h3>{item.title}</h3>

                <p className="study-content-description">
                  {item.description}
                </p>

                <div className="study-content-features">
                  {item.features.map((feature) => (
                    <div key={feature}>
                      <CheckCircle2 size={16} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link href={item.href} className="study-content-link">
                  Explore Collection
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="study-reports-editorial-note">
          The listed elements are illustrative examples of possible content
          formats, not confirmed templates or existing APRF publication
          requirements.
        </p>
      </div>
    </section>
  );
}