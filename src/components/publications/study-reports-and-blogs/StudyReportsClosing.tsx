import Link from "next/link";
import {
  ArrowRight,
  BookOpen,
  Microscope,
} from "lucide-react";

export default function StudyReportsClosing() {
  return (
    <section className="study-closing">
      <div className="container study-closing-inner">
        <div className="study-closing-icon">
          <Microscope size={30} />
        </div>

        <span className="section-label">CONTINUE EXPLORING</span>

        <h2>
          Turning Research into Knowledge.
          <span> Connecting Knowledge to Development.</span>
        </h2>

        <p>
          Explore APRF&apos;s research domains and other publication categories
          to discover different approaches to understanding policy and
          development challenges.
        </p>

        <div className="study-closing-actions">
          <Link href="/research" className="primary-button">
            Explore Research
            <ArrowRight size={18} />
          </Link>

          <Link href="/publications" className="study-closing-link">
            <BookOpen size={17} />
            All Publications
          </Link>
        </div>
      </div>
    </section>
  );
}