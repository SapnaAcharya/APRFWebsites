import Image from "next/image";
import Link from "next/link";
import ReadAlong from "@/components/motion/ReadAlong";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { projectPages, type ProjectPageKey } from "./projectPages";

/*
 * Projects page hero (Ongoing and Completed): the same compact page header
 * as the policy research pages: breadcrumb, label, title that reads in word
 * by word, one intro line and two actions, over a photo.
 * Content: projectPages.ts. Styles: .oh-* in src/app/projects/projects-story.css.
 */
export default function ProjectsHero({ page }: { page: ProjectPageKey }) {
  const { hero } = projectPages[page];
  const titleId = `${page}-hero-title`;

  return (
    <section className="oh" aria-labelledby={titleId}>
      {/* Decorative backdrop. A green overlay on the text side keeps the
          text readable. */}
      <div className="oh-photo" aria-hidden="true">
        <Image
          src={hero.image}
          alt=""
          fill
          preload
          sizes="100vw"
          style={{ objectPosition: hero.imagePosition }}
          unoptimized /* served as is; re-encoding would soften it */
        />
      </div>

      <div className="container oh-container">
        <nav className="oh-breadcrumb" aria-label="Breadcrumb">
          <ol>
            <li><Link href="/">Home</Link></li>
            <li><Link href="/projects">Projects</Link></li>
            <li><span aria-current="page">{hero.crumb}</span></li>
          </ol>
        </nav>

        <p className="oh-label">
          <span aria-hidden="true" />
          {hero.label}
        </p>

        <ReadAlong as="h1" id={titleId} text={hero.title} trigger="load" delay={250} />

        <ReadAlong className="oh-subtitle" text={hero.subtitle} trigger="load" delay={700} />

        <div className="oh-actions">
          <a href="#project-list" className="oh-primary">
            {hero.primary}
            <ArrowDown size={17} aria-hidden="true" />
          </a>
          <Link href="/contact" className="oh-secondary">
            Connect With APRF
            <ArrowUpRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
