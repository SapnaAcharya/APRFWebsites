import Link from "next/link";
import { ArrowRight, BookOpen, Microscope } from "lucide-react";

export default function ReviewPapersClosing() {
  return (
    <section className="review-closing">
      <div className="container review-closing-inner">
        <div className="review-closing-icon">
          <Microscope size={30} />
        </div>

        <span className="section-label">CONTINUE EXPLORING</span>

        <h2>
          Research Becomes More Meaningful
          <span> When Knowledge Connects.</span>
        </h2>

        <p>
          Discover APRF&apos;s broader research areas and publication categories
          to explore different perspectives on policy and development.
        </p>

        <div className="review-closing-actions">
          <Link href="/research" className="primary-button">
            Explore Research
            <ArrowRight size={18} />
          </Link>

          <Link href="/publications" className="review-closing-link">
            <BookOpen size={17} />
            All Publications
          </Link>
        </div>
      </div>
    </section>
  );
}