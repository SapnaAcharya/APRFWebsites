import Link from "next/link";
import TypeCover from "@/components/publications/graphics/TypeCover";
import {
  ArrowUpRight,
  FileText,
  Newspaper,
  CheckCircle2,
} from "lucide-react";
import type { PublicationsText } from "@/content/pages/publications";

/* Drawing and style of each format card, in order (wording: text.cards) */
const CARD_STYLE = [
  { icon: FileText, cover: "report" as const, className: "report", href: "#study-reports-library" },
  { icon: Newspaper, cover: "article" as const, className: "blog", href: "#study-reports-library" },
];

export default function StudyReportsContentTypes({ text }: { text: PublicationsText["studyReports"]["formats"] }) {
  return (
    <section className="study-content-types section">
      <div className="container">
        <div className="study-content-heading">
          <span className="section-label">{text.label}</span>

          <h2 className="section-heading">{text.heading}</h2>

          <p className="section-description">{text.description}</p>
        </div>

        <div className="study-content-grid">
          {text.cards.map((card, index) => {
            const item = { ...CARD_STYLE[index % CARD_STYLE.length], ...card };
            const number = String(index + 1).padStart(2, "0");

            return (
              <article
                className={`study-content-card fam-updates ${item.className}`}
                key={index}
              >
                <div className="study-content-card-top">
                  <div className="study-content-cover">
                    <TypeCover shape={item.cover} />
                  </div>

                  <span>{number}</span>
                </div>

                <span className="study-content-label">
                  {item.label}
                </span>

                <h3>{item.title}</h3>

                <p className="study-content-description">
                  {item.description}
                </p>

                <div className="study-content-features">
                  {item.features.map((feature, i) => (
                    <div key={i}>
                      <CheckCircle2 size={16} />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <Link href={item.href} className="study-content-link">
                  {text.cardAction}
                  <ArrowUpRight size={18} />
                </Link>
              </article>
            );
          })}
        </div>

        <p className="study-reports-editorial-note">{text.note}</p>
      </div>
    </section>
  );
}